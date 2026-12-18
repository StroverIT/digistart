import { NextResponse } from "next/server";
import { sendDailyTipsWarmupAllowlistEmails } from "@/lib/server/three-free-tips-warmup-allowlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
/** Hobby-safe; 14 allowlist sends usually finish under this. */
export const maxDuration = 10;

function isAuthorizedCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const header = request.headers.get("authorization");
  return header === `Bearer ${secret}`;
}

async function handleCron(request: Request) {
  if (!isAuthorizedCron(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await sendDailyTipsWarmupAllowlistEmails();
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Неуспешно изпращане на warmup allowlist.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

/** Vercel Cron uses GET. */
export async function GET(request: Request) {
  return handleCron(request);
}

/** Manual trigger with the same Bearer secret. */
export async function POST(request: Request) {
  return handleCron(request);
}
