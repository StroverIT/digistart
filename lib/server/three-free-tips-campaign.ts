import { render } from "@react-email/render";
import {
  getLastThreeFreeTipsStageNumber,
  getThreeFreeTipsStage,
  listThreeFreeTipsStageNumbers,
  THREE_FREE_TIPS_STAGES,
  THREE_FREE_TIPS_PREVIEW_UID,
} from "@/lib/emails/three-free-tips-stages";
import { prisma } from "@/lib/prisma";
import {
  isGmailConfigured,
  sendGmailHtmlEmail,
} from "@/lib/email/gmail";
import { isSesThrottlingError, sendMarketingEmail } from "@/lib/email/ses";
import {
  isNewsletterSubscribed,
  parseTipsVideoCtaClicks,
  THREE_FREE_TIPS_SOURCE,
} from "@/lib/server/newsletter";
import { isTipsWarmupAllowlistEmail } from "@/config/tips-warmup-allowlist";
import {
  getTipsCampaignSendConfig,
  getTipsCampaignWarmupInfo,
  isGmailRateLimitError,
  tipsCampaignSendConfig,
  type TipsCampaignWarmupInfo,
} from "@/config/tips-campaign-send";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function isTipsSubscriber(row: {
  source: string;
  metadata: unknown;
}): boolean {
  if (row.source === THREE_FREE_TIPS_SOURCE) return true;
  if (!row.metadata || typeof row.metadata !== "object" || Array.isArray(row.metadata)) {
    return false;
  }
  return "threeFreeTipsAt" in row.metadata;
}

/** Calendar date YYYY-MM-DD in Europe/Sofia. */
export function sofiaCalendarDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Sofia",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Calendar month YYYY-MM in Europe/Sofia. */
export function sofiaCalendarMonth(date: Date = new Date()): string {
  return sofiaCalendarDate(date).slice(0, 7);
}

function wasSentTodaySofia(sentAt: Date | null | undefined): boolean {
  if (!sentAt) return false;
  return sofiaCalendarDate(sentAt) === sofiaCalendarDate();
}

/** True when the subscriber has finished all registered stages (e.g. stage 8 with 7 stages). */
export function isTipsCampaignCompleted(stage: number, lastStage = getLastThreeFreeTipsStageNumber()): boolean {
  return lastStage > 0 && stage > lastStage;
}

/**
 * Only stages with a registered template are sendable.
 * Beyond the last stage: no email and no further +1.
 */
export function canSendTipsCampaignStage(
  stage: number,
  lastStage = getLastThreeFreeTipsStageNumber(),
): boolean {
  if (isTipsCampaignCompleted(stage, lastStage)) return false;
  return Boolean(getThreeFreeTipsStage(stage));
}

/** After a successful send, advance by 1 but never past lastStage + 1 (completed marker). */
export function nextTipsCampaignStage(
  currentStage: number,
  lastStage = getLastThreeFreeTipsStageNumber(),
): number {
  if (isTipsCampaignCompleted(currentStage, lastStage)) {
    return currentStage;
  }
  return Math.min(currentStage + 1, lastStage + 1);
}

export type ThreeFreeTipsCampaignSummary = {
  stages: Array<{ stage: number; subject: string; count: number }>;
  completedCount: number;
  /** Eligible subscribers still within today's campaign daily quota. */
  eligibleTodayCount: number;
  /** All eligible subscribers not yet emailed today (ignores daily quota). */
  eligibleUncappedCount: number;
  sentTodayCount: number;
  /** Active tips subscribers (status !== unsubscribed). */
  subscribedCount: number;
  /** Tips subscribers who unsubscribed. */
  unsubscribedCount: number;
  /** @deprecated Prefer subscribedCount — kept for older clients. */
  totalTipsSubscribers: number;
  /** Unique tips subscribers who clicked „Гледай видеото“ this calendar month (Sofia). */
  videoClicksThisMonthPeople: number;
  /** Total „Гледай видеото“ click events this calendar month (Sofia). */
  videoClicksThisMonthCount: number;
  /** Stages ranked by click count this month (most → least). */
  videoClicksByStageThisMonth: Array<{
    stage: number;
    subject: string;
    count: number;
  }>;
  warmup: TipsCampaignWarmupInfo;
  sendConfig: ReturnType<typeof getTipsCampaignSendConfig>;
};

export async function getThreeFreeTipsCampaignSummary(): Promise<ThreeFreeTipsCampaignSummary> {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    select: {
      id: true,
      email: true,
      source: true,
      metadata: true,
      status: true,
      tipsEmailStage: true,
      tipsLastEmailSentAt: true,
    },
  });

  const allTips = subscribers.filter((row) => isTipsSubscriber(row));
  const tips = allTips.filter((row) => isNewsletterSubscribed(row));
  const subscribedCount = tips.length;
  const unsubscribedCount = allTips.length - subscribedCount;
  const lastStage = getLastThreeFreeTipsStageNumber();
  const stageNumbers = listThreeFreeTipsStageNumbers();
  const warmup = getTipsCampaignWarmupInfo(sofiaCalendarDate());
  const currentMonth = sofiaCalendarMonth();

  const countsByStage = new Map<number, number>();
  const videoClicksByStage = new Map<number, number>();
  for (const stage of stageNumbers) {
    countsByStage.set(stage, 0);
    videoClicksByStage.set(stage, 0);
  }

  let completedCount = 0;
  let eligibleUncappedCount = 0;
  let sentTodayCount = 0;
  let videoClicksThisMonthCount = 0;
  const videoClickersThisMonth = new Set<string>();

  for (const row of allTips) {
    for (const click of parseTipsVideoCtaClicks(row.metadata)) {
      let clickMonth: string;
      try {
        clickMonth = sofiaCalendarMonth(new Date(click.clickedAt));
      } catch {
        continue;
      }
      if (clickMonth !== currentMonth) continue;

      videoClicksThisMonthCount += 1;
      videoClickersThisMonth.add(row.id);

      if (videoClicksByStage.has(click.stage)) {
        videoClicksByStage.set(
          click.stage,
          (videoClicksByStage.get(click.stage) ?? 0) + 1,
        );
      }
    }
  }

  for (const row of tips) {
    const stage = row.tipsEmailStage ?? 1;
    const sentToday = wasSentTodaySofia(row.tipsLastEmailSentAt);

    if (sentToday && !isTipsWarmupAllowlistEmail(row.email)) {
      sentTodayCount += 1;
    }

    if (isTipsCampaignCompleted(stage, lastStage)) {
      completedCount += 1;
      continue;
    }

    if (countsByStage.has(stage)) {
      countsByStage.set(stage, (countsByStage.get(stage) ?? 0) + 1);
    } else if (getThreeFreeTipsStage(stage)) {
      countsByStage.set(stage, 1);
    }

    if (sentToday) continue;
    if (isTipsWarmupAllowlistEmail(row.email)) continue;

    if (canSendTipsCampaignStage(stage, lastStage)) {
      eligibleUncappedCount += 1;
    }
  }

  const remainingDailyQuota = Math.max(0, warmup.dailyLimit - sentTodayCount);
  const eligibleTodayCount = Math.min(eligibleUncappedCount, remainingDailyQuota);

  const videoClicksByStageThisMonth = stageNumbers
    .map((stage) => {
      const def = getThreeFreeTipsStage(stage)!;
      return {
        stage,
        subject: def.subject,
        count: videoClicksByStage.get(stage) ?? 0,
      };
    })
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.stage - b.stage;
    });

  return {
    stages: stageNumbers.map((stage) => {
      const def = getThreeFreeTipsStage(stage)!;
      return {
        stage,
        subject: def.subject,
        count: countsByStage.get(stage) ?? 0,
      };
    }),
    completedCount,
    eligibleTodayCount,
    eligibleUncappedCount,
    sentTodayCount,
    subscribedCount,
    unsubscribedCount,
    totalTipsSubscribers: subscribedCount,
    videoClicksThisMonthPeople: videoClickersThisMonth.size,
    videoClicksThisMonthCount,
    videoClicksByStageThisMonth,
    warmup,
    sendConfig: getTipsCampaignSendConfig(),
  };
}

export async function previewThreeFreeTipsStageEmail(stage: number): Promise<{
  stage: number;
  subject: string;
  html: string;
} | null> {
  const def = getThreeFreeTipsStage(stage);
  if (!def) return null;

  const html = await render(
    def.render({
      uid: THREE_FREE_TIPS_PREVIEW_UID,
      stage: def.stage,
    }),
  );
  return {
    stage: def.stage,
    subject: def.subject,
    html,
  };
}

export type ThreeFreeTipsDailySendResult = {
  sent: number;
  failed: number;
  skipped: number;
  remainingEligible: number;
  rateLimited: boolean;
  timedOut: boolean;
  byStage: Record<string, { sent: number; failed: number }>;
  errors: Array<{ email: string; stage: number; message: string }>;
};

export type TipsStageEmailTransport = "gmail" | "ses";

export async function sendStageEmailToSubscriber(params: {
  email: string;
  uid: string;
  stage: number;
  /** Admin campaign / test-send: gmail. SES warmup allowlist cron: ses. */
  transport?: TipsStageEmailTransport;
}): Promise<void> {
  const transport = params.transport ?? "gmail";
  const def = getThreeFreeTipsStage(params.stage);
  if (!def) {
    throw new Error(`Няма шаблон за етап ${params.stage}`);
  }

  const html = await render(
    def.render({
      uid: params.uid,
      stage: params.stage,
    }),
  );
  const text = `${def.previewText}\n\nПоздрави,\nDigiStart`;

  if (transport === "ses") {
    await sendMarketingEmail({
      to: params.email,
      subject: def.subject,
      html,
      text,
      uid: params.uid,
      tags: {
        campaign: "three-free-tips",
        stage: params.stage,
      },
    });
    return;
  }

  await sendGmailHtmlEmail({
    to: params.email,
    subject: def.subject,
    html,
    text,
    uid: params.uid,
  });
}

/**
 * Sends one stage email to a chosen address without advancing campaign stage.
 * Used for admin testing of templates / CTA links.
 */
export async function sendTestThreeFreeTipsStageEmail(params: {
  email: string;
  stage: number;
}): Promise<{ email: string; stage: number; subject: string }> {
  const normalizedEmail = params.email.trim().toLowerCase();
  if (!normalizedEmail.includes("@")) {
    throw new Error("Невалиден имейл.");
  }

  const def = getThreeFreeTipsStage(params.stage);
  if (!def) {
    throw new Error(`Няма шаблон за етап ${params.stage}`);
  }

  if (!isGmailConfigured()) {
    throw new Error(
      "Gmail конфигурацията липсва (GOOGLE_* / NEXT_PUBLIC_GOOGLE_EMAIL_USER).",
    );
  }

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalizedEmail },
    select: { id: true },
  });

  await sendStageEmailToSubscriber({
    email: normalizedEmail,
    uid: existing?.id ?? THREE_FREE_TIPS_PREVIEW_UID,
    stage: params.stage,
    transport: "gmail",
  });

  return {
    email: normalizedEmail,
    stage: params.stage,
    subject: def.subject,
  };
}

export async function sendDailyThreeFreeTipsStageEmails(
  options?: { limit?: number },
): Promise<ThreeFreeTipsDailySendResult> {
  if (!isGmailConfigured()) {
    throw new Error(
      "Gmail конфигурацията липсва (GOOGLE_* / NEXT_PUBLIC_GOOGLE_EMAIL_USER).",
    );
  }

  if (THREE_FREE_TIPS_STAGES.length === 0) {
    return {
      sent: 0,
      failed: 0,
      skipped: 0,
      remainingEligible: 0,
      rateLimited: false,
      timedOut: false,
      byStage: {},
      errors: [],
    };
  }

  const lastStage = getLastThreeFreeTipsStageNumber();
  const warmup = getTipsCampaignWarmupInfo(sofiaCalendarDate());
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "asc" },
  });

  let sentTodayCount = 0;
  for (const row of subscribers) {
    if (!isTipsSubscriber(row)) continue;
    if (!isNewsletterSubscribed(row)) continue;
    if (isTipsWarmupAllowlistEmail(row.email)) continue;
    if (wasSentTodaySofia(row.tipsLastEmailSentAt)) {
      sentTodayCount += 1;
    }
  }

  const eligibleUncapped = subscribers
    .filter((row) => {
      // Warmup allowlist is handled only by `/api/cron/tips-warmup-allowlist`.
      if (isTipsWarmupAllowlistEmail(row.email)) return false;
      if (!isTipsSubscriber(row)) return false;
      if (!isNewsletterSubscribed(row)) return false;
      const stage = row.tipsEmailStage ?? 1;
      if (!canSendTipsCampaignStage(stage, lastStage)) return false;
      if (wasSentTodaySofia(row.tipsLastEmailSentAt)) return false;
      return true;
    })
    // Lowest stage first - don't advance later stages until earlier ones are clear.
    .sort((a, b) => (a.tipsEmailStage ?? 1) - (b.tipsEmailStage ?? 1));

  const remainingDailyQuota = Math.max(0, warmup.dailyLimit - sentTodayCount);
  const eligibleWithinQuota = eligibleUncapped.slice(0, remainingDailyQuota);

  const chunkSize = Math.min(
    Math.max(options?.limit ?? tipsCampaignSendConfig.chunkSize, 1),
    tipsCampaignSendConfig.chunkSize,
  );
  const eligible = eligibleWithinQuota.slice(0, chunkSize);
  const delayMs = tipsCampaignSendConfig.delayBetweenEmailsMs;
  const timeBudgetMs = tipsCampaignSendConfig.timeBudgetMs;
  const startedAt = Date.now();
  const sendSafetyMs = 2_500;

  const result: ThreeFreeTipsDailySendResult = {
    sent: 0,
    failed: 0,
    skipped: eligibleWithinQuota.length - eligible.length,
    remainingEligible: eligibleWithinQuota.length,
    rateLimited: false,
    timedOut: false,
    byStage: {},
    errors: [],
  };

  for (let i = 0; i < eligible.length; i++) {
    const elapsed = Date.now() - startedAt;
    const nextDelay = i > 0 ? delayMs : 0;
    // Always attempt the first email; Hobby's 10s budget is too tight to skip it.
    if (i > 0 && elapsed + nextDelay + sendSafetyMs >= timeBudgetMs) {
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
      await sleep(delayMs);
    }

    try {
      if (!canSendTipsCampaignStage(stage, lastStage)) {
        throw new Error(`Етап ${stage} е извън поредицата - пропускане`);
      }
      await sendStageEmailToSubscriber({
        email: row.email,
        uid: row.id,
        stage,
        transport: "gmail",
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

      if (
        isGmailRateLimitError(message) ||
        isSesThrottlingError(error) ||
        isSesThrottlingError(message)
      ) {
        result.rateLimited = true;
        break;
      }
    }
  }

  result.remainingEligible = Math.max(0, eligibleWithinQuota.length - result.sent);
  return result;
}
