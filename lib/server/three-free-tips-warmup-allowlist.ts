import type { Prisma } from "@prisma/client";
import {
  TIPS_WARMUP_ALLOWLIST_EMAILS,
  isTipsWarmupAllowlistEmail,
  normalizeTipsWarmupAllowlistEmail,
} from "@/config/tips-warmup-allowlist";
import { isSesConfigured, isSesThrottlingError } from "@/lib/email/ses";
import { getLastThreeFreeTipsStageNumber } from "@/lib/emails/three-free-tips-stages";
import { NEWSLETTER_STATUS_SUBSCRIBED } from "@/lib/emails/unsubscribe";
import { prisma } from "@/lib/prisma";
import {
  THREE_FREE_TIPS_SOURCE,
  isNewsletterSubscribed,
} from "@/lib/server/newsletter";
import {
  canSendTipsCampaignStage,
  nextTipsCampaignStage,
  sendStageEmailToSubscriber,
  sofiaCalendarDate,
} from "@/lib/server/three-free-tips-campaign";

function wasSentTodaySofia(sentAt: Date | null | undefined): boolean {
  if (!sentAt) return false;
  return sofiaCalendarDate(sentAt) === sofiaCalendarDate();
}

function buildAllowlistMetadata(
  existing: Prisma.JsonValue | null | undefined,
): Prisma.InputJsonValue {
  const base =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? { ...(existing as Record<string, unknown>) }
      : {};

  return {
    ...base,
    tipsWarmupAllowlist: true,
    threeFreeTipsAt:
      typeof base.threeFreeTipsAt === "string"
        ? base.threeFreeTipsAt
        : new Date().toISOString(),
  };
}

function hasAllowlistFlag(metadata: Prisma.JsonValue | null | undefined): boolean {
  return Boolean(
    metadata &&
      typeof metadata === "object" &&
      !Array.isArray(metadata) &&
      (metadata as Record<string, unknown>).tipsWarmupAllowlist === true,
  );
}

/**
 * Ensures every allowlist address exists as a tips subscriber (no welcome email).
 * Does not resubscribe people who already unsubscribed / are suppressed.
 */
export async function ensureTipsWarmupAllowlistSubscribers(): Promise<{
  ensured: number;
  skippedUnsubscribed: number;
}> {
  const allowlistEmails = TIPS_WARMUP_ALLOWLIST_EMAILS.map(
    normalizeTipsWarmupAllowlistEmail,
  );

  const existingRows = await prisma.newsletterSubscriber.findMany({
    where: { email: { in: [...allowlistEmails] } },
    select: {
      id: true,
      email: true,
      status: true,
      source: true,
      metadata: true,
      tipsEmailStage: true,
    },
  });

  const byEmail = new Map(
    existingRows.map((row) => [normalizeTipsWarmupAllowlistEmail(row.email), row]),
  );

  let ensured = 0;
  let skippedUnsubscribed = 0;
  const creates: Prisma.NewsletterSubscriberCreateManyInput[] = [];
  const updates: Array<Promise<unknown>> = [];

  for (const email of allowlistEmails) {
    const existing = byEmail.get(email);
    if (!existing) {
      creates.push({
        email,
        source: THREE_FREE_TIPS_SOURCE,
        status: NEWSLETTER_STATUS_SUBSCRIBED,
        tipsEmailStage: 1,
        metadata: buildAllowlistMetadata(null),
      });
      ensured += 1;
      continue;
    }

    if (!isNewsletterSubscribed(existing)) {
      skippedUnsubscribed += 1;
      continue;
    }

    const needsSource = existing.source !== THREE_FREE_TIPS_SOURCE;
    const needsStage = existing.tipsEmailStage == null;
    const needsFlag = !hasAllowlistFlag(existing.metadata);
    if (needsSource || needsStage || needsFlag) {
      updates.push(
        prisma.newsletterSubscriber.update({
          where: { id: existing.id },
          data: {
            ...(needsSource ? { source: THREE_FREE_TIPS_SOURCE } : {}),
            ...(needsStage ? { tipsEmailStage: 1 } : {}),
            ...(needsFlag ? { metadata: buildAllowlistMetadata(existing.metadata) } : {}),
          },
        }),
      );
    }
    ensured += 1;
  }

  if (creates.length > 0) {
    await prisma.newsletterSubscriber.createMany({
      data: creates,
      skipDuplicates: true,
    });
  }
  if (updates.length > 0) {
    await Promise.all(updates);
  }

  return { ensured, skippedUnsubscribed };
}

export type TipsWarmupAllowlistSendResult = {
  sent: number;
  failed: number;
  skipped: number;
  remainingEligible: number;
  rateLimited: boolean;
  timedOut: boolean;
  byStage: Record<string, { sent: number; failed: number }>;
  errors: Array<{ email: string; stage: number; message: string }>;
  allowlistSize: number;
};

/**
 * Sends at most one tips stage email per allowlist address per Sofia calendar day.
 * Never emails anyone outside the allowlist.
 */
export async function sendDailyTipsWarmupAllowlistEmails(): Promise<TipsWarmupAllowlistSendResult> {
  if (!isSesConfigured()) {
    throw new Error(
      "SES конфигурацията липсва (AWS_SES_ACCESS_KEY_ID / AWS_SES_SECRET_ACCESS_KEY).",
    );
  }

  await ensureTipsWarmupAllowlistSubscribers();

  const lastStage = getLastThreeFreeTipsStageNumber();
  const allowlistEmails = TIPS_WARMUP_ALLOWLIST_EMAILS.map(
    normalizeTipsWarmupAllowlistEmail,
  );

  const subscribers = await prisma.newsletterSubscriber.findMany({
    where: { email: { in: [...allowlistEmails] } },
    orderBy: { createdAt: "asc" },
  });

  const eligible = subscribers
    .filter((row) => {
      if (!isTipsWarmupAllowlistEmail(row.email)) return false;
      if (!isNewsletterSubscribed(row)) return false;
      const stage = row.tipsEmailStage ?? 1;
      if (!canSendTipsCampaignStage(stage, lastStage)) return false;
      if (wasSentTodaySofia(row.tipsLastEmailSentAt)) return false;
      return true;
    })
    .sort((a, b) => (a.tipsEmailStage ?? 1) - (b.tipsEmailStage ?? 1));

  const result: TipsWarmupAllowlistSendResult = {
    sent: 0,
    failed: 0,
    skipped: 0,
    remainingEligible: eligible.length,
    rateLimited: false,
    timedOut: false,
    byStage: {},
    errors: [],
    allowlistSize: allowlistEmails.length,
  };

  // Parallel SES sends (shared quota ~14/s) — needed to finish under Vercel Hobby 10s.
  const outcomes = await Promise.all(
    eligible.map(async (row) => {
      const stage = row.tipsEmailStage ?? 1;
      try {
        await sendStageEmailToSubscriber({
          email: row.email,
          uid: row.id,
          stage,
          transport: "ses",
        });
        await prisma.newsletterSubscriber.update({
          where: { id: row.id },
          data: {
            tipsEmailStage: nextTipsCampaignStage(stage, lastStage),
            tipsLastEmailSentAt: new Date(),
          },
        });
        return { ok: true as const, email: row.email, stage };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Неуспешно изпращане";
        return {
          ok: false as const,
          email: row.email,
          stage,
          message,
          throttled: isSesThrottlingError(error) || isSesThrottlingError(message),
        };
      }
    }),
  );

  for (const outcome of outcomes) {
    const key = String(outcome.stage);
    if (!result.byStage[key]) {
      result.byStage[key] = { sent: 0, failed: 0 };
    }
    if (outcome.ok) {
      result.sent += 1;
      result.byStage[key].sent += 1;
      continue;
    }
    result.failed += 1;
    result.byStage[key].failed += 1;
    result.errors.push({
      email: outcome.email,
      stage: outcome.stage,
      message: outcome.message,
    });
    if (outcome.throttled) {
      result.rateLimited = true;
    }
  }

  result.remainingEligible = Math.max(0, eligible.length - result.sent);
  result.skipped = Math.max(0, eligible.length - result.sent - result.failed);
  return result;
}
