/**
 * One-off: resend a tips stage via SES to a real allowlist address.
 * Usage: npx tsx scripts/resend-allowlist-stage.ts emilzlatinov1234@gmail.com 18
 */
import { prisma } from "../lib/prisma";
import { sendStageEmailToSubscriber } from "../lib/server/three-free-tips-campaign";

async function main() {
  const email = (process.argv[2] ?? "").trim().toLowerCase();
  const stage = Number(process.argv[3]);
  if (!email.includes("@") || !Number.isInteger(stage) || stage < 1) {
    throw new Error("Usage: npx tsx scripts/resend-allowlist-stage.ts <email> <stage>");
  }

  const row = await prisma.newsletterSubscriber.findUnique({
    where: { email },
    select: { id: true, tipsEmailStage: true },
  });
  if (!row) {
    throw new Error(`Subscriber not found: ${email}`);
  }

  await sendStageEmailToSubscriber({
    email,
    uid: row.id,
    stage,
    transport: "ses",
  });

  console.log(
    JSON.stringify(
      {
        ok: true,
        email,
        stageResent: stage,
        currentStageUnchanged: row.tipsEmailStage,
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
