/** Shared helpers for marketing email unsubscribe links. */

export const NEWSLETTER_STATUS_SUBSCRIBED = "subscribed" as const;
export const NEWSLETTER_STATUS_UNSUBSCRIBED = "unsubscribed" as const;
export const NEWSLETTER_STATUS_BOUNCED = "bounced" as const;
export const NEWSLETTER_STATUS_COMPLAINED = "complained" as const;

export type NewsletterEmailStatus =
  | typeof NEWSLETTER_STATUS_SUBSCRIBED
  | typeof NEWSLETTER_STATUS_UNSUBSCRIBED
  | typeof NEWSLETTER_STATUS_BOUNCED
  | typeof NEWSLETTER_STATUS_COMPLAINED;

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "https://digistart.bg").replace(/\/$/, "");
}

/** Public page where the recipient confirms unsubscribe (identified by subscriber uid). */
export function getUnsubscribePageUrl(uid?: string): string {
  const base = `${getSiteUrl()}/unsubscribe`;
  if (!uid) return base;
  return `${base}?uid=${encodeURIComponent(uid.trim())}`;
}

/** RFC 8058 one-click endpoint (POST without confirmation). */
export function getOneClickUnsubscribeUrl(uid: string): string {
  const trimmedUid = uid.trim();
  return `${getSiteUrl()}/api/newsletter/unsubscribe/one-click?uid=${encodeURIComponent(trimmedUid)}`;
}

/** Append a lead/subscriber uid query param to a destination URL. */
export function appendTrackingUid(url: string, uid: string): string {
  const trimmedUid = uid.trim();
  if (!trimmedUid) return url;

  try {
    const parsed = new URL(url);
    parsed.searchParams.set("uid", trimmedUid);
    return parsed.toString();
  } catch {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}uid=${encodeURIComponent(trimmedUid)}`;
  }
}
