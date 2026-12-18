import { createVerify, X509Certificate } from "node:crypto";

export type SnsEnvelope = {
  Type: string;
  MessageId: string;
  TopicArn?: string;
  Subject?: string;
  Message: string;
  Timestamp: string;
  SignatureVersion: string;
  Signature: string;
  SigningCertURL: string;
  SubscribeURL?: string;
  Token?: string;
  UnsubscribeURL?: string;
};

export type SesEventNotification = {
  eventType?: string;
  notificationType?: string;
  mail?: {
    messageId?: string;
    destination?: string[];
  };
  bounce?: {
    bounceType?: string;
    bouncedRecipients?: Array<{ emailAddress?: string }>;
  };
  complaint?: {
    complainedRecipients?: Array<{ emailAddress?: string }>;
  };
};

const SNS_CERT_HOST_RE =
  /^sns\.[a-z0-9-]+\.amazonaws\.com$/i;

export function parseSnsEnvelope(body: unknown): SnsEnvelope | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const record = body as Record<string, unknown>;
  if (
    typeof record.Type !== "string" ||
    typeof record.Message !== "string" ||
    typeof record.MessageId !== "string" ||
    typeof record.Timestamp !== "string" ||
    typeof record.Signature !== "string" ||
    typeof record.SignatureVersion !== "string" ||
    typeof record.SigningCertURL !== "string"
  ) {
    return null;
  }

  return {
    Type: record.Type,
    MessageId: record.MessageId,
    TopicArn: typeof record.TopicArn === "string" ? record.TopicArn : undefined,
    Subject: typeof record.Subject === "string" ? record.Subject : undefined,
    Message: record.Message,
    Timestamp: record.Timestamp,
    SignatureVersion: record.SignatureVersion,
    Signature: record.Signature,
    SigningCertURL: record.SigningCertURL,
    SubscribeURL:
      typeof record.SubscribeURL === "string" ? record.SubscribeURL : undefined,
    Token: typeof record.Token === "string" ? record.Token : undefined,
    UnsubscribeURL:
      typeof record.UnsubscribeURL === "string"
        ? record.UnsubscribeURL
        : undefined,
  };
}

export function isAllowedSnsSigningCertUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    if (url.protocol !== "https:") return false;
    if (!SNS_CERT_HOST_RE.test(url.hostname)) return false;
    if (!url.pathname.toLowerCase().endsWith(".pem")) return false;
    return true;
  } catch {
    return false;
  }
}

function buildSnsStringToSign(envelope: SnsEnvelope): string {
  const fields =
    envelope.Type === "Notification"
      ? (["Message", "MessageId", "Subject", "Timestamp", "TopicArn", "Type"] as const)
      : ([
          "Message",
          "MessageId",
          "SubscribeURL",
          "Timestamp",
          "Token",
          "TopicArn",
          "Type",
        ] as const);

  let out = "";
  for (const field of fields) {
    const value = envelope[field];
    if (typeof value !== "string" || value.length === 0) continue;
    out += `${field}\n${value}\n`;
  }
  return out;
}

const certCache = new Map<string, string>();

async function fetchSigningCertificate(url: string): Promise<string> {
  const cached = certCache.get(url);
  if (cached) return cached;

  const response = await fetch(url, { cache: "force-cache" });
  if (!response.ok) {
    throw new Error(`Failed to fetch SNS signing cert (${response.status})`);
  }
  const pem = await response.text();
  certCache.set(url, pem);
  return pem;
}

export async function verifySnsSignature(envelope: SnsEnvelope): Promise<boolean> {
  if (!isAllowedSnsSigningCertUrl(envelope.SigningCertURL)) {
    return false;
  }
  if (envelope.SignatureVersion !== "1") {
    return false;
  }

  const pem = await fetchSigningCertificate(envelope.SigningCertURL);
  // Touch X509Certificate so invalid PEMs fail early.
  new X509Certificate(pem);

  const verifier = createVerify("SHA1");
  verifier.update(buildSnsStringToSign(envelope), "utf8");
  verifier.end();
  return verifier.verify(pem, envelope.Signature, "base64");
}

export function parseSesEventMessage(message: string): SesEventNotification | null {
  try {
    const parsed: unknown = JSON.parse(message);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as SesEventNotification;
  } catch {
    return null;
  }
}

export function getSesEventType(event: SesEventNotification): string {
  return (event.eventType ?? event.notificationType ?? "").trim();
}

export function collectSesRecipientEmails(event: SesEventNotification): string[] {
  const emails = new Set<string>();
  const bounceType = getSesEventType(event);

  if (bounceType === "Bounce" || bounceType === "bounce") {
    for (const recipient of event.bounce?.bouncedRecipients ?? []) {
      const email = recipient.emailAddress?.trim().toLowerCase();
      if (email) emails.add(email);
    }
  }

  if (bounceType === "Complaint" || bounceType === "complaint") {
    for (const recipient of event.complaint?.complainedRecipients ?? []) {
      const email = recipient.emailAddress?.trim().toLowerCase();
      if (email) emails.add(email);
    }
  }

  if (emails.size === 0) {
    for (const destination of event.mail?.destination ?? []) {
      const email = destination.trim().toLowerCase();
      if (email) emails.add(email);
    }
  }

  return [...emails];
}
