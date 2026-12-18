/**
 * Reset allowlist tips stage (and optionally clear last-sent so same-day send works).
 * Usage:
 *   npx tsx scripts/reset-tips-warmup-allowlist-stage.ts 1
 *   npx tsx scripts/reset-tips-warmup-allowlist-stage.ts 1 --clear-sent
 */
import {
  TIPS_WARMUP_ALLOWLIST_EMAILS,
  normalizeTipsWarmupAllowlistEmail,
} from "../config/tips-warmup-allowlist";
import { prisma } from "../lib/prisma";

async function main() {
  const stage = Number(process.argv[2] ?? 1);
  const clearSent = process.argv.includes("--clear-sent");
  if (!Number.isInteger(stage) || stage < 1) {
    throw new Error("Usage: npx tsx scripts/reset-tips-warmup-allowlist-stage.ts <stage> [--clear-sent]");
  }

  const emails = TIPS_WARMUP_ALLOWLIST_EMAILS.map(
    normalizeTipsWarmupAllowlistEmail,
  );

  const result = await prisma.newsletterSubscriber.updateMany({
    where: { email: { in: [...emails] } },
    data: {
      tipsEmailStage: stage,
      ...(clearSent ? { tipsLastEmailSentAt: null } : {}),
    },
  });

  console.log(
    JSON.stringify(
      {
        ok: true,
        stage,
        clearSent,
        updated: result.count,
        emails: emails.length,
      },
      null,
      2,
    ),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
