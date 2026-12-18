import {
  TIPS_WARMUP_ALLOWLIST_EMAILS,
  normalizeTipsWarmupAllowlistEmail,
} from "../config/tips-warmup-allowlist";
import { getLastThreeFreeTipsStageNumber } from "../lib/emails/three-free-tips-stages";
import { prisma } from "../lib/prisma";

async function main() {
  const emails = TIPS_WARMUP_ALLOWLIST_EMAILS.map(
    normalizeTipsWarmupAllowlistEmail,
  );
  const last = getLastThreeFreeTipsStageNumber();
  const rows = await prisma.newsletterSubscriber.findMany({
    where: { email: { in: [...emails] } },
    select: {
      email: true,
      status: true,
      tipsEmailStage: true,
      tipsLastEmailSentAt: true,
      source: true,
    },
  });
  const byEmail = new Map(rows.map((r) => [r.email.toLowerCase(), r]));

  console.log(`Allowlist (${emails.length}) · last stage ${last}\n`);
  for (const email of emails) {
    const row = byEmail.get(email);
    if (!row) {
      console.log(`${email}\tMISSING`);
      continue;
    }
    const stage = row.tipsEmailStage ?? 1;
    const sent = row.tipsLastEmailSentAt
      ? row.tipsLastEmailSentAt.toISOString()
      : "-";
    console.log(
      `${email}\tstatus=${row.status}\tstage=${stage}\tlastSent=${sent}`,
    );
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
