import { NextResponse } from "next/server";
import { getUnsubscribePageUrl } from "@/lib/emails/unsubscribe";
import { unsubscribeNewsletterByUid } from "@/lib/server/newsletter";

export const runtime = "nodejs";

/**
 * RFC 8058 one-click unsubscribe.
 * POST must unsubscribe without additional confirmation UI.
 */
export async function POST(req: Request) {
  try {
    const url = new URL(req.url);
    let uid = url.searchParams.get("uid")?.trim() ?? "";

    if (!uid) {
      const contentType = req.headers.get("content-type") ?? "";
      if (contentType.includes("application/x-www-form-urlencoded")) {
        const form = await req.formData().catch(() => null);
        const fromForm = form?.get("uid");
        if (typeof fromForm === "string") uid = fromForm.trim();
      } else if (contentType.includes("application/json")) {
        const json: unknown = await req.json().catch(() => null);
        if (
          json &&
          typeof json === "object" &&
          !Array.isArray(json) &&
          typeof (json as { uid?: unknown }).uid === "string"
        ) {
          uid = ((json as { uid: string }).uid).trim();
        }
      }
    }

    if (uid) {
      await unsubscribeNewsletterByUid(uid);
    }

    // Always 200 for privacy / provider compliance when uid is missing or unknown.
    return new NextResponse(null, { status: 200 });
  } catch (error) {
    console.error("one-click unsubscribe", error);
    return new NextResponse(null, { status: 200 });
  }
}

/** Browser fallback: send people to the confirmation page. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const uid = url.searchParams.get("uid")?.trim() ?? "";
  return NextResponse.redirect(getUnsubscribePageUrl(uid || undefined), 302);
}
