import {
  SESv2Client,
  SendEmailCommand,
  type SendEmailCommandInput,
} from "@aws-sdk/client-sesv2";
import {
  resolveOutboundEmailDelivery,
  withTestFrom,
  withTestHtmlBody,
  withTestSubject,
  withTestTextBody,
} from "@/lib/server/email-test";
import { getOneClickUnsubscribeUrl, getSiteUrl } from "@/lib/emails/unsubscribe";

const DEFAULT_MARKETING_FROM = "DigiStart <info@digistart.bg>";
const DEFAULT_MARKETING_REPLY_TO = "info@digistart.bg";
const DEFAULT_CONFIGURATION_SET = "marketing";

let sesClient: SESv2Client | null = null;

function resolveAwsRegion(): string {
  return (
    process.env.AWS_REGION?.trim() ||
    process.env.AWS_DEFAULT_REGION?.trim() ||
    "eu-central-1"
  );
}

function resolveSesCredentials():
  | { accessKeyId: string; secretAccessKey: string }
  | undefined {
  const accessKeyId = process.env.AWS_SES_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.AWS_SES_SECRET_ACCESS_KEY?.trim();
  if (!accessKeyId || !secretAccessKey) return undefined;
  return { accessKeyId, secretAccessKey };
}

export function getSesClient(): SESv2Client {
  if (sesClient) return sesClient;

  const credentials = resolveSesCredentials();
  sesClient = new SESv2Client({
    region: resolveAwsRegion(),
    ...(credentials ? { credentials } : {}),
  });
  return sesClient;
}

export function getMarketingFromAddress(): string {
  return process.env.SES_MARKETING_FROM?.trim() || DEFAULT_MARKETING_FROM;
}

export function getMarketingReplyTo(): string {
  return process.env.SES_MARKETING_REPLY_TO?.trim() || DEFAULT_MARKETING_REPLY_TO;
}

export function getSesConfigurationSet(): string {
  return process.env.SES_CONFIGURATION_SET?.trim() || DEFAULT_CONFIGURATION_SET;
}

export function isSesConfigured(): boolean {
  return Boolean(resolveSesCredentials());
}

export type SendMarketingEmailParams = {
  to: string;
  subject: string;
  html: string;
  text: string;
  uid: string;
  tags?: {
    campaign?: string;
    stage?: string | number;
  };
};

export type SendMarketingEmailResult = {
  messageId: string;
  to: string;
};

function buildListUnsubscribeHeader(uid: string): string {
  const oneClickUrl = getOneClickUnsubscribeUrl(uid);
  const replyTo = getMarketingReplyTo();
  return `<${oneClickUrl}>, <mailto:${replyTo}?subject=unsubscribe>`;
}

export async function sendMarketingEmail(
  params: SendMarketingEmailParams,
): Promise<SendMarketingEmailResult> {
  if (!isSesConfigured()) {
    throw new Error(
      "SES конфигурацията липсва (AWS_SES_ACCESS_KEY_ID / AWS_SES_SECRET_ACCESS_KEY).",
    );
  }

  const delivery = resolveOutboundEmailDelivery({
    customerEmail: params.to,
    adminEmail: "",
  });

  const from = withTestFrom(getMarketingFromAddress(), delivery.testMode);
  const subject = withTestSubject(params.subject, delivery.testMode);
  const html = withTestHtmlBody(params.html, delivery.testMode, {
    originalTo: params.to,
  });
  const text = withTestTextBody(params.text, delivery.testMode, {
    originalTo: params.to,
  });

  const emailTags: NonNullable<SendEmailCommandInput["EmailTags"]> = [];
  if (params.tags?.campaign) {
    emailTags.push({ Name: "campaign", Value: String(params.tags.campaign) });
  }
  if (params.tags?.stage != null && params.tags.stage !== "") {
    emailTags.push({ Name: "stage", Value: String(params.tags.stage) });
  }

  const input: SendEmailCommandInput = {
    FromEmailAddress: from,
    Destination: {
      ToAddresses: [delivery.customerTo],
    },
    ReplyToAddresses: [getMarketingReplyTo()],
    ConfigurationSetName: getSesConfigurationSet(),
    Content: {
      Simple: {
        Subject: { Data: subject, Charset: "UTF-8" },
        Body: {
          Html: { Data: html, Charset: "UTF-8" },
          Text: { Data: text, Charset: "UTF-8" },
        },
        Headers: [
          {
            Name: "List-Unsubscribe",
            Value: buildListUnsubscribeHeader(params.uid),
          },
          {
            Name: "List-Unsubscribe-Post",
            Value: "List-Unsubscribe=One-Click",
          },
          {
            Name: "List-Id",
            Value: `<marketing.${getSiteUrl().replace(/^https?:\/\//, "")}>`,
          },
        ],
      },
    },
    ...(emailTags.length > 0 ? { EmailTags: emailTags } : {}),
  };

  const response = await getSesClient().send(new SendEmailCommand(input));
  const messageId = response.MessageId?.trim();
  if (!messageId) {
    throw new Error("SES не върна MessageId.");
  }

  return {
    messageId,
    to: delivery.customerTo,
  };
}

export function isSesThrottlingError(error: unknown): boolean {
  const name =
    error && typeof error === "object" && "name" in error
      ? String((error as { name?: unknown }).name ?? "")
      : "";
  const message =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : name;

  const haystack = `${name} ${message}`.toLowerCase();
  return (
    name === "TooManyRequestsException" ||
    name === "Throttling" ||
    name === "ThrottlingException" ||
    name === "LimitExceededException" ||
    haystack.includes("toomanyrequestsexception") ||
    haystack.includes("throttling") ||
    haystack.includes("limitexceededexception") ||
    haystack.includes("maximum sending rate") ||
    haystack.includes("daily message quota")
  );
}
