import type { Prisma } from "@prisma/client";
import {
  TIPS_WARMUP_ALLOWLIST_EMAILS,
  isTipsWarmupAllowlistEmail,
  normalizeTipsWarmupAllowlistEmail,
  tipsWarmupAllowlistDelayBetweenEmailsMs,
  tipsWarmupAllowlistTimeBudgetMs,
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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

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

/**
 * Ensures every allowlist address exists as a tips subscriber (no welcome email).
 * Does not resubscribe people who already unsubscribed / are suppressed.
 */
export async function ensureTipsWarmupAllowlistSubscribers(): Promise<{
  ensured: number;
  skippedUnsubscribed: number;
}> {
  let ensured = 0;
  let skippedUnsubscribed = 0;

  for (const raw of TIPS_WARMUP_ALLOWLIST_EMAILS) {
    const email = normalizeTipsWarmupAllowlistEmail(raw);
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email },
      select: {
        id: true,
        status: true,
        source: true,
        metadata: true,
        tipsEmailStage: true,
      },
    });

    if (existing) {
      if (!isNewsletterSubscribed(existing)) {
        skippedUnsubscribed += 1;
        continue;
      }

      await prisma.newsletterSubscriber.update({
        where: { id: existing.id },
        data: {
          source:
            existing.source === THREE_FREE_TIPS_SOURCE
              ? existing.source
              : THREE_FREE_TIPS_SOURCE,
          tipsEmailStage: existing.tipsEmailStage ?? 1,
          metadata: buildAllowlistMetadata(existing.metadata),
        },
      });
      ensured += 1;
      continue;
    }

    await prisma.newsletterSubscriber.create({
      data: {
        email,
        source: THREE_FREE_TIPS_SOURCE,
        status: NEWSLETTER_STATUS_SUBSCRIBED,
        tipsEmailStage: 1,
        metadata: buildAllowlistMetadata(null),
      },
    });
    ensured += 1;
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

  const startedAt = Date.now();
  const sendSafetyMs = 2_000;

  for (let i = 0; i < eligible.length; i++) {
    const elapsed = Date.now() - startedAt;
    const nextDelay = i > 0 ? tipsWarmupAllowlistDelayBetweenEmailsMs : 0;
    if (i > 0 && elapsed + nextDelay + sendSafetyMs >= tipsWarmupAllowlistTimeBudgetMs) {
      result.timedOut = true;
      break;
    }

    const row = eligible[i]!;
    const stage = row.tipsEmailStage ?? 1;
    const key = String(stage);
    if (!result.byStage[key]) {
      result.byStage[key] = { sent: 0, failed: 0 };
    }

    if (i > 0) {
      await sleep(tipsWarmupAllowlistDelayBetweenEmailsMs);
    }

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
      result.sent += 1;
      result.byStage[key].sent += 1;
    } catch (error) {
      result.failed += 1;
      result.byStage[key].failed += 1;
      const message =
        error instanceof Error ? error.message : "Неуспешно изпращане";
      result.errors.push({ email: row.email, stage, message });

      if (isSesThrottlingError(error) || isSesThrottlingError(message)) {
        result.rateLimited = true;
        break;
      }
    }
  }

  result.remainingEligible = Math.max(0, eligible.length - result.sent);
  result.skipped = Math.max(0, eligible.length - result.sent - result.failed);
  return result;
}
