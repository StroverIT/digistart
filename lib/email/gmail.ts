import nodemailer from "nodemailer";
import { google } from "googleapis";
import {
  resolveOutboundEmailDelivery,
  withTestFrom,
  withTestHtmlBody,
  withTestSubject,
  withTestTextBody,
} from "@/lib/server/email-test";
import { getOneClickUnsubscribeUrl, getSiteUrl } from "@/lib/emails/unsubscribe";

function resolveGmailUser(): string | undefined {
  const pairs = [
    process.env.NEXT_PUBLIC_GOOGLE_EMAIL_USER,
    process.env.GOOGLE_EMAIL_USER,
    process.env.GMAIL_USER,
    process.env.SMTP_USER,
    process.env.CONSULTATION_NOTIFY_EMAIL,
  ] as const;
  return pairs.find(Boolean)?.trim() || undefined;
}

export function isGmailConfigured(): boolean {
  return Boolean(
    resolveGmailUser() &&
      process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim() &&
      process.env.GOOGLE_REFRESH_TOKEN?.trim() &&
      process.env.REDIRECT_URI?.trim(),
  );
}

export function getGmailFromAddress(): string {
  const gmailUser = resolveGmailUser();
  return (
    process.env.SMTP_FROM?.trim() ||
    (gmailUser ? `DigiStart <${gmailUser}>` : "DigiStart <digistartbg@gmail.com>")
  );
}

async function createOAuth2Transporter() {
  const gmailUser = resolveGmailUser();
  const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const googleRefreshToken = process.env.GOOGLE_REFRESH_TOKEN?.trim();
  const redirectUri = process.env.REDIRECT_URI?.trim();
  if (
    !gmailUser ||
    !googleClientId ||
    !googleClientSecret ||
    !googleRefreshToken ||
    !redirectUri
  ) {
    return null;
  }

  const oauth2Client = new google.auth.OAuth2(
    googleClientId,
    googleClientSecret,
    redirectUri,
  );
  oauth2Client.setCredentials({ refresh_token: googleRefreshToken });
  const accessToken = await oauth2Client.getAccessToken();

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: gmailUser,
      clientId: googleClientId,
      clientSecret: googleClientSecret,
      refreshToken: googleRefreshToken,
      accessToken: accessToken.token ?? undefined,
    },
  });
}

export type SendGmailHtmlEmailParams = {
  to: string;
  subject: string;
  html: string;
  text: string;
  uid: string;
  replyTo?: string;
};

export async function sendGmailHtmlEmail(
  params: SendGmailHtmlEmailParams,
): Promise<{ messageId?: string; to: string }> {
  if (!isGmailConfigured()) {
    throw new Error(
      "Gmail конфигурацията липсва (GOOGLE_* / NEXT_PUBLIC_GOOGLE_EMAIL_USER).",
    );
  }

  const mailer = await createOAuth2Transporter();
  if (!mailer) {
    throw new Error("Gmail OAuth transporter не можа да се създаде.");
  }

  const delivery = resolveOutboundEmailDelivery({
    customerEmail: params.to,
    adminEmail: "",
  });

  const from = withTestFrom(getGmailFromAddress(), delivery.testMode);
  const subject = withTestSubject(params.subject, delivery.testMode);
  const html = withTestHtmlBody(params.html, delivery.testMode, {
    originalTo: params.to,
  });
  const text = withTestTextBody(params.text, delivery.testMode, {
    originalTo: params.to,
  });

  const replyTo =
    params.replyTo?.trim() ||
    process.env.SES_MARKETING_REPLY_TO?.trim() ||
    resolveGmailUser() ||
    "digistartbg@gmail.com";

  const oneClickUrl = getOneClickUnsubscribeUrl(params.uid);
  const listUnsubscribe = `<${oneClickUrl}>, <mailto:${replyTo}?subject=unsubscribe>`;
  const listId = `<marketing.${getSiteUrl().replace(/^https?:\/\//, "")}>`;

  const info = await mailer.sendMail({
    from,
    to: delivery.customerTo,
    replyTo,
    subject,
    text,
    html,
    headers: {
      "List-Unsubscribe": listUnsubscribe,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      "List-Id": listId,
    },
  });

  return {
    messageId: typeof info.messageId === "string" ? info.messageId : undefined,
    to: delivery.customerTo,
  };
}
