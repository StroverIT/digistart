import type { NewsletterSubscriber, Prisma } from "@prisma/client";
import type { MetaAttribution } from "@/lib/analytics/source";
import {
  sendGoogleNewsletterEmails,
  sendNicheRecommendationEmails,
  sendThreeFreeTipsEmails,
} from "@/lib/emails/newsletter-emails";
import { getThreeFreeTipsStage } from "@/lib/emails/three-free-tips-stages";
import {
  NEWSLETTER_STATUS_BOUNCED,
  NEWSLETTER_STATUS_COMPLAINED,
  NEWSLETTER_STATUS_SUBSCRIBED,
  NEWSLETTER_STATUS_UNSUBSCRIBED,
} from "@/lib/emails/unsubscribe";
import { prisma } from "@/lib/prisma";
import type { NewsletterSubscriberStatus } from "@/lib/types";

export const TEMPLATE_NICHE_SOURCE = "template-niche-recommendation" as const;
export const THREE_FREE_TIPS_SOURCE = "three-free-tips" as const;
export const GOOGLE_NEWSLETTER_SOURCE = "google-newsletter" as const;
export const NICHE_LAUNCH_DISCOUNT_PERCENT = 10;

export {
  NEWSLETTER_STATUS_BOUNCED,
  NEWSLETTER_STATUS_COMPLAINED,
  NEWSLETTER_STATUS_SUBSCRIBED,
  NEWSLETTER_STATUS_UNSUBSCRIBED,
} from "@/lib/emails/unsubscribe";

export function toNewsletterSubscriberStatus(
  status: string,
): NewsletterSubscriberStatus {
  if (status === NEWSLETTER_STATUS_UNSUBSCRIBED) return "unsubscribed";
  if (status === NEWSLETTER_STATUS_BOUNCED) return "bounced";
  if (status === NEWSLETTER_STATUS_COMPLAINED) return "complained";
  return "subscribed";
}

const resubscribeData = {
  status: NEWSLETTER_STATUS_SUBSCRIBED,
  unsubscribedAt: null,
  suppressedReason: null,
} as const;

export type NicheRecommendationEntry = {
  type: "niche_recommendation";
  requestedNiche: string;
  discountPercent: typeof NICHE_LAUNCH_DISCOUNT_PERCENT;
  discountFor: "niche_launch";
  requestedAt: string;
};

export type NicheRecommendationMetadata = {
  nicheRecommendations: NicheRecommendationEntry[];
};

export type NicheRecommendationSubscribeResult =
  | {
      status: "ok";
      subscriber: NewsletterSubscriber;
      alreadySubscribed: boolean;
      emailSent: boolean;
    }
  | { status: "invalid_niche" };

function normalizeNiche(niche: string): string {
  return niche.trim().replace(/\s+/g, " ");
}

function buildNicheRecommendationEntry(niche: string): NicheRecommendationEntry {
  return {
    type: "niche_recommendation",
    requestedNiche: niche,
    discountPercent: NICHE_LAUNCH_DISCOUNT_PERCENT,
    discountFor: "niche_launch",
    requestedAt: new Date().toISOString(),
  };
}

function mergeNicheRecommendationMetadata(
  existing: Prisma.JsonValue | null | undefined,
  niche: string,
): { metadata: NicheRecommendationMetadata; isNewNiche: boolean } {
  const entry = buildNicheRecommendationEntry(niche);
  const normalizedNiche = entry.requestedNiche.toLowerCase();

  if (!existing || typeof existing !== "object" || Array.isArray(existing)) {
    return { metadata: { nicheRecommendations: [entry] }, isNewNiche: true };
  }

  const meta = existing as Record<string, unknown>;
  const existingList = Array.isArray(meta.nicheRecommendations)
    ? (meta.nicheRecommendations as NicheRecommendationEntry[])
    : meta.type === "niche_recommendation"
      ? [meta as unknown as NicheRecommendationEntry]
      : [];

  const hasNiche = existingList.some(
    (item) => item.requestedNiche?.toLowerCase() === normalizedNiche,
  );

  return {
    metadata: {
      nicheRecommendations: hasNiche ? existingList : [...existingList, entry],
    },
    isNewNiche: !hasNiche,
  };
}

export async function subscribeToNicheRecommendation(
  email: string,
  niche: string,
): Promise<NicheRecommendationSubscribeResult> {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedNiche = normalizeNiche(niche);

  if (normalizedNiche.length < 2) {
    return { status: "invalid_niche" };
  }

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalizedEmail },
  });

  const { metadata, isNewNiche } = mergeNicheRecommendationMetadata(
    existing?.metadata,
    normalizedNiche,
  );

  let subscriber: NewsletterSubscriber;

  if (existing) {
    subscriber = await prisma.newsletterSubscriber.update({
      where: { email: normalizedEmail },
      data: { metadata, ...resubscribeData },
    });
  } else {
    subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email: normalizedEmail,
        source: TEMPLATE_NICHE_SOURCE,
        metadata,
        status: NEWSLETTER_STATUS_SUBSCRIBED,
      },
    });
  }

  let emailSent = false;
  if (isNewNiche) {
    try {
      await sendNicheRecommendationEmails({
        email: normalizedEmail,
        uid: subscriber.id,
        niche: normalizedNiche,
        submittedAt: new Date(),
        isNewSubscriber: !existing,
      });
      emailSent = true;
    } catch {
      emailSent = false;
    }
  }

  return {
    status: "ok",
    subscriber,
    alreadySubscribed: Boolean(existing),
    emailSent,
  };
}

export async function getNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  return prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function removeNewsletterSubscriber(
  id: string,
): Promise<NewsletterSubscriber | null> {
  const existing = await prisma.newsletterSubscriber.findUnique({ where: { id } });
  if (!existing) return null;

  return prisma.newsletterSubscriber.delete({ where: { id } });
}

export type UnsubscribeNewsletterResult =
  | { status: "ok"; alreadyUnsubscribed: boolean }
  | { status: "not_found" };

export async function unsubscribeNewsletterByEmail(
  email: string,
): Promise<UnsubscribeNewsletterResult> {
  const normalized = email.trim().toLowerCase();
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalized },
  });

  if (!existing) {
    return { status: "not_found" };
  }

  if (existing.status === NEWSLETTER_STATUS_UNSUBSCRIBED) {
    return { status: "ok", alreadyUnsubscribed: true };
  }

  await prisma.newsletterSubscriber.update({
    where: { email: normalized },
    data: {
      status: NEWSLETTER_STATUS_UNSUBSCRIBED,
      unsubscribedAt: new Date(),
    },
  });

  return { status: "ok", alreadyUnsubscribed: false };
}

export async function unsubscribeNewsletterByUid(
  uid: string,
): Promise<UnsubscribeNewsletterResult> {
  const normalizedUid = uid.trim();
  if (!normalizedUid) {
    return { status: "not_found" };
  }

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { id: normalizedUid },
  });

  if (!existing) {
    return { status: "not_found" };
  }

  if (existing.status === NEWSLETTER_STATUS_UNSUBSCRIBED) {
    return { status: "ok", alreadyUnsubscribed: true };
  }

  await prisma.newsletterSubscriber.update({
    where: { id: normalizedUid },
    data: {
      status: NEWSLETTER_STATUS_UNSUBSCRIBED,
      unsubscribedAt: new Date(),
    },
  });

  return { status: "ok", alreadyUnsubscribed: false };
}

export function isNewsletterSubscribed(
  row: Pick<NewsletterSubscriber, "status">,
): boolean {
  return row.status === NEWSLETTER_STATUS_SUBSCRIBED;
}

export async function suppressNewsletterByEmail(params: {
  email: string;
  status: typeof NEWSLETTER_STATUS_BOUNCED | typeof NEWSLETTER_STATUS_COMPLAINED;
  reason: string;
}): Promise<boolean> {
  const normalized = params.email.trim().toLowerCase();
  if (!normalized.includes("@")) return false;

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalized },
    select: { id: true, status: true },
  });
  if (!existing) return false;

  // Do not overwrite an explicit unsubscribe with bounce/complaint metadata alone.
  if (existing.status === NEWSLETTER_STATUS_UNSUBSCRIBED) {
    await prisma.newsletterSubscriber.update({
      where: { id: existing.id },
      data: { suppressedReason: params.reason },
    });
    return true;
  }

  await prisma.newsletterSubscriber.update({
    where: { id: existing.id },
    data: {
      status: params.status,
      suppressedReason: params.reason,
      unsubscribedAt: existing.status === NEWSLETTER_STATUS_SUBSCRIBED ? new Date() : undefined,
    },
  });
  return true;
}

export type ThreeFreeTipsVideoCtaClick = {
  stage: number;
  clickedAt: string;
};

function isTipsSubscriberRow(row: Pick<NewsletterSubscriber, "source" | "metadata">): boolean {
  if (row.source === THREE_FREE_TIPS_SOURCE) return true;
  if (!row.metadata || typeof row.metadata !== "object" || Array.isArray(row.metadata)) {
    return false;
  }
  return "threeFreeTipsAt" in row.metadata;
}

export function parseTipsVideoCtaClicks(metadata: unknown): ThreeFreeTipsVideoCtaClick[] {
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
    return [];
  }

  const clicks = (metadata as Record<string, unknown>).tipsVideoCtaClicks;
  if (!Array.isArray(clicks)) return [];

  return clicks
    .map((entry) => {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
      const row = entry as Record<string, unknown>;
      const stage = row.stage;
      const clickedAt = row.clickedAt;
      if (typeof stage !== "number" || !Number.isInteger(stage) || stage < 1) return null;
      if (typeof clickedAt !== "string" || clickedAt.length === 0) return null;
      return { stage, clickedAt };
    })
    .filter((entry): entry is ThreeFreeTipsVideoCtaClick => entry !== null)
    .sort((a, b) => b.clickedAt.localeCompare(a.clickedAt));
}

export type RecordThreeFreeTipsVideoCtaClickResult =
  | { status: "ok" }
  | { status: "not_found" }
  | { status: "invalid_stage" };

export async function recordThreeFreeTipsVideoCtaClick(
  uid: string,
  stage: number,
): Promise<RecordThreeFreeTipsVideoCtaClickResult> {
  if (!Number.isInteger(stage) || stage < 1 || !getThreeFreeTipsStage(stage)) {
    return { status: "invalid_stage" };
  }

  const normalizedUid = uid.trim();
  if (!normalizedUid) {
    return { status: "not_found" };
  }

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { id: normalizedUid },
  });

  if (!existing || !isTipsSubscriberRow(existing)) {
    return { status: "not_found" };
  }

  const click: ThreeFreeTipsVideoCtaClick = {
    stage,
    clickedAt: new Date().toISOString(),
  };

  const baseMetadata =
    existing.metadata &&
    typeof existing.metadata === "object" &&
    !Array.isArray(existing.metadata)
      ? (existing.metadata as Record<string, unknown>)
      : {};

  const existingClicks = parseTipsVideoCtaClicks(existing.metadata);

  await prisma.newsletterSubscriber.update({
    where: { id: normalizedUid },
    data: {
      metadata: {
        ...baseMetadata,
        tipsVideoCtaClicks: [click, ...existingClicks],
      },
    },
  });

  return { status: "ok" };
}

export async function listThreeFreeTipsSubscribersNewestFirst() {
  const subscribers = await prisma.newsletterSubscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  const tips = subscribers.filter((row) => {
    if (row.source === THREE_FREE_TIPS_SOURCE) return true;
    if (!row.metadata || typeof row.metadata !== "object" || Array.isArray(row.metadata)) {
      return false;
    }
    return "threeFreeTipsAt" in row.metadata;
  });

  const missingStageIds = tips
    .filter((row) => row.tipsEmailStage == null)
    .map((row) => row.id);

  if (missingStageIds.length > 0) {
    await prisma.newsletterSubscriber.updateMany({
      where: { id: { in: missingStageIds } },
      data: { tipsEmailStage: 1 },
    });

    return tips.map((row) =>
      row.tipsEmailStage == null ? { ...row, tipsEmailStage: 1 } : row,
    );
  }

  return tips;
}

export type ThreeFreeTipsSubscribeResult = {
  status: "ok";
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
  emailSent: boolean;
};

export async function subscribeToThreeFreeTips(
  email: string,
  attribution?: MetaAttribution | null,
): Promise<ThreeFreeTipsSubscribeResult> {
  const normalized = email.trim().toLowerCase();
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalized },
  });

  const tipMeta = {
    threeFreeTipsAt: new Date().toISOString(),
    ...(attribution && Object.keys(attribution).length > 0
      ? { attribution }
      : {}),
  } satisfies Record<string, unknown>;

  const mergedMetadata = (
    existing?.metadata &&
    typeof existing.metadata === "object" &&
    !Array.isArray(existing.metadata)
      ? { ...(existing.metadata as Record<string, unknown>), ...tipMeta }
      : tipMeta
  ) as Prisma.InputJsonValue;

  const alreadyHadTips =
    Boolean(existing) &&
    (existing!.source === THREE_FREE_TIPS_SOURCE ||
      (existing!.metadata &&
        typeof existing!.metadata === "object" &&
        !Array.isArray(existing!.metadata) &&
        "threeFreeTipsAt" in existing!.metadata));

  const tipsStageData =
    existing?.tipsEmailStage == null ? { tipsEmailStage: 1 as const } : {};

  const subscriber = existing
    ? await prisma.newsletterSubscriber.update({
        where: { email: normalized },
        data: { metadata: mergedMetadata, ...tipsStageData, ...resubscribeData },
      })
    : await prisma.newsletterSubscriber.create({
        data: {
          email: normalized,
          source: THREE_FREE_TIPS_SOURCE,
          metadata: tipMeta,
          tipsEmailStage: 1,
          status: NEWSLETTER_STATUS_SUBSCRIBED,
        },
      });

  let emailSent = false;

  try {
    await sendThreeFreeTipsEmails({
      email: normalized,
      uid: subscriber.id,
      source: THREE_FREE_TIPS_SOURCE,
      subscribedAt: subscriber.createdAt,
      notifyAdmin: !alreadyHadTips,
    });
    emailSent = true;
  } catch {
    emailSent = false;
  }

  return {
    status: "ok",
    subscriber,
    alreadySubscribed: Boolean(existing),
    emailSent,
  };
}

export type GoogleNewsletterSubscribeResult = {
  status: "ok";
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
  emailSent: boolean;
};

export async function subscribeToGoogleNewsletter(
  email: string,
  firstName: string,
): Promise<GoogleNewsletterSubscribeResult> {
  const normalized = email.trim().toLowerCase();
  const normalizedName = firstName.trim().replace(/\s+/g, " ");
  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalized },
  });

  const signupMeta = {
    firstName: normalizedName,
    googleNewsletterAt: new Date().toISOString(),
  };
  const mergedMetadata =
    existing?.metadata &&
    typeof existing.metadata === "object" &&
    !Array.isArray(existing.metadata)
      ? { ...(existing.metadata as Record<string, unknown>), ...signupMeta }
      : signupMeta;

  const alreadyHadGoogleNewsletter =
    Boolean(existing) &&
    (existing!.source === GOOGLE_NEWSLETTER_SOURCE ||
      (existing!.metadata &&
        typeof existing!.metadata === "object" &&
        !Array.isArray(existing!.metadata) &&
        "googleNewsletterAt" in existing!.metadata));

  const subscriber = existing
    ? await prisma.newsletterSubscriber.update({
        where: { email: normalized },
        data: { metadata: mergedMetadata, ...resubscribeData },
      })
    : await prisma.newsletterSubscriber.create({
        data: {
          email: normalized,
          source: GOOGLE_NEWSLETTER_SOURCE,
          metadata: signupMeta,
          status: NEWSLETTER_STATUS_SUBSCRIBED,
        },
      });

  let emailSent = false;

  try {
    await sendGoogleNewsletterEmails({
      email: normalized,
      uid: subscriber.id,
      firstName: normalizedName,
      source: GOOGLE_NEWSLETTER_SOURCE,
      subscribedAt: subscriber.createdAt,
      notifyAdmin: !alreadyHadGoogleNewsletter,
    });
    emailSent = true;
  } catch {
    emailSent = false;
  }

  return {
    status: "ok",
    subscriber,
    alreadySubscribed: Boolean(existing),
    emailSent,
  };
}
