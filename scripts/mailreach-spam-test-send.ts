/**
 * One-off Mailreach spam test send via SES (real From, no [TEST] banner).
 *
 * Usage:
 *   npx tsx scripts/mailreach-spam-test-send.ts
 *
 * Env overrides:
 *   MAILREACH_CODE=mlrch-...
 *   MAILREACH_STAGE=1
 *   MAILREACH_TO=comma,separated,emails
 */
import { config } from "dotenv";
import { render } from "@react-email/render";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

config({ path: ".env" });

// Production site links in unsubscribe / List-Id (not localhost).
process.env.NEXT_PUBLIC_SITE_URL =
  process.env.MAILREACH_SITE_URL?.trim() || "https://digistart.bg";

const DEFAULT_CODE = "mlrch-0257ad702c";
const DEFAULT_STAGE = 1;
const DEFAULT_TO = [
  "marion@reputationwarmup.com",
  "siobhan@reachsecret.com",
  "vincent.vanhoot@outreachrs.com",
  "sholto@emailreach.co",
  "thomas@inboxdoctors.com",
  "samuel.moore@deliverabble.com",
  "maeva.bonnet@landininbox.com",
  "klaus@teamtreet.com",
  "leah@akunaoutreach.com",
  "lucas@outboundancy.com",
  "louis.thornton@reevercorp.com",
  "felipe.hernandez.p@leadsflowtrain.com",
  "josh@mailreech.com",
  "elie.djemoun@dopetaste.com",
  "scarlett.burton@reeverflow.com",
  "steven.lester.925@gmail.com",
  "pete.jenkins9422@gmail.com",
  "rob.thomson238@gmail.com",
  "tom.maupard778@gmail.com",
  "debbie.bakos567@gmail.com",
  "rita.johnson2r@gmail.com",
  "nick.downey.997@hotmail.com",
  "marisa.fernandes5192@hotmail.com",
  "abhishek.baska6252@hotmail.com",
  "laura.dufreisne75013@outlook.com",
  "eva.schokker43@outlook.com",
  "emma.pasano62@outlook.com",
];

const DELAY_MS = 150;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const { getThreeFreeTipsStage, THREE_FREE_TIPS_PREVIEW_UID } = await import(
    "../lib/emails/three-free-tips-stages"
  );
  const { getOneClickUnsubscribeUrl, getSiteUrl } = await import(
    "../lib/emails/unsubscribe"
  );

  const accessKeyId = process.env.AWS_SES_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.AWS_SES_SECRET_ACCESS_KEY?.trim();
  if (!accessKeyId || !secretAccessKey) {
    throw new Error("SES credentials missing in .env");
  }

  const region =
    process.env.AWS_REGION?.trim() ||
    process.env.AWS_DEFAULT_REGION?.trim() ||
    "eu-central-1";
  const from =
    process.env.SES_MARKETING_FROM?.trim() || "DigiStart <info@digistart.bg>";
  const replyTo =
    process.env.SES_MARKETING_REPLY_TO?.trim() || "info@digistart.bg";
  const configurationSet =
    process.env.SES_CONFIGURATION_SET?.trim() || "marketing";

  const code = process.env.MAILREACH_CODE?.trim() || DEFAULT_CODE;
  const stage = Number(process.env.MAILREACH_STAGE || DEFAULT_STAGE);
  const recipients = (
    process.env.MAILREACH_TO?.trim()
      ? process.env.MAILREACH_TO.split(",")
      : DEFAULT_TO
  )
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  const def = getThreeFreeTipsStage(stage);
  if (!def) {
    throw new Error(`No template for stage ${stage}`);
  }

  const uid = THREE_FREE_TIPS_PREVIEW_UID;
  const baseHtml = await render(
    def.render({
      uid,
      stage: def.stage,
    }),
  );

  const html = `${baseHtml}\n<!-- ${code} -->\n<div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${code}</div>\n<p style="font-size:11px;color:#999999;">${code}</p>`;
  const text = `${def.previewText}\n\nПоздрави,\nDigiStart\n\n${code}`;
  const oneClickUrl = getOneClickUnsubscribeUrl(uid);
  const listUnsubscribe = `<${oneClickUrl}>, <mailto:${replyTo}?subject=unsubscribe>`;
  const listId = `<marketing.${getSiteUrl().replace(/^https?:\/\//, "")}>`;

  const client = new SESv2Client({
    region,
    credentials: { accessKeyId, secretAccessKey },
  });

  console.log(`From: ${from}`);
  console.log(`Stage: ${stage} — ${def.subject}`);
  console.log(`Code: ${code}`);
  console.log(`Recipients: ${recipients.length}`);
  console.log(`Site URL: ${getSiteUrl()}`);
  console.log("---");

  let sent = 0;
  let failed = 0;

  for (const to of recipients) {
    try {
      const response = await client.send(
        new SendEmailCommand({
          FromEmailAddress: from,
          Destination: { ToAddresses: [to] },
          ReplyToAddresses: [replyTo],
          ConfigurationSetName: configurationSet,
          Content: {
            Simple: {
              Subject: { Data: def.subject, Charset: "UTF-8" },
              Body: {
                Html: { Data: html, Charset: "UTF-8" },
                Text: { Data: text, Charset: "UTF-8" },
              },
              Headers: [
                { Name: "List-Unsubscribe", Value: listUnsubscribe },
                {
                  Name: "List-Unsubscribe-Post",
                  Value: "List-Unsubscribe=One-Click",
                },
                { Name: "List-Id", Value: listId },
              ],
            },
          },
          EmailTags: [
            { Name: "campaign", Value: "mailreach-spam-test" },
            { Name: "stage", Value: String(stage) },
          ],
        }),
      );

      const messageId = response.MessageId?.trim() || "(no id)";
      sent += 1;
      console.log(`OK  ${to}  ${messageId}`);
    } catch (error) {
      failed += 1;
      const message = error instanceof Error ? error.message : String(error);
      console.error(`FAIL ${to}  ${message}`);
    }
    await sleep(DELAY_MS);
  }

  console.log("---");
  console.log(`Done. sent=${sent} failed=${failed}`);
  console.log("Refresh Mailreach in ~3–5 minutes for inbox placement results.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
