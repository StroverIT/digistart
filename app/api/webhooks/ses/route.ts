import { NextResponse } from "next/server";
import {
  NEWSLETTER_STATUS_BOUNCED,
  NEWSLETTER_STATUS_COMPLAINED,
} from "@/lib/emails/unsubscribe";
import { suppressNewsletterByEmail } from "@/lib/server/newsletter";
import {
  collectSesRecipientEmails,
  getSesEventType,
  parseSesEventMessage,
  parseSnsEnvelope,
  verifySnsSignature,
} from "@/lib/server/ses-sns";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const envelope = parseSnsEnvelope(body);
    if (!envelope) {
      return NextResponse.json({ error: "Invalid SNS envelope" }, { status: 400 });
    }

    const valid = await verifySnsSignature(envelope);
    if (!valid) {
      return NextResponse.json({ error: "Invalid SNS signature" }, { status: 403 });
    }

    if (envelope.Type === "SubscriptionConfirmation") {
      if (!envelope.SubscribeURL) {
        return NextResponse.json(
          { error: "Missing SubscribeURL" },
          { status: 400 },
        );
      }
      const confirm = await fetch(envelope.SubscribeURL);
      if (!confirm.ok) {
        return NextResponse.json(
          { error: "SubscribeURL confirmation failed" },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, confirmed: true });
    }

    if (envelope.Type === "UnsubscribeConfirmation") {
      return NextResponse.json({ ok: true, unsubscribed: true });
    }

    if (envelope.Type !== "Notification") {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const event = parseSesEventMessage(envelope.Message);
    if (!event) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const eventType = getSesEventType(event);
    const recipients = collectSesRecipientEmails(event);

    if (eventType === "Bounce" || eventType === "bounce") {
      const bounceType = event.bounce?.bounceType?.toLowerCase() ?? "";
      if (bounceType === "permanent") {
        for (const email of recipients) {
          await suppressNewsletterByEmail({
            email,
            status: NEWSLETTER_STATUS_BOUNCED,
            reason: `ses:bounce:${bounceType}`,
          });
        }
      }
      return NextResponse.json({ ok: true, type: "Bounce", recipients: recipients.length });
    }

    if (eventType === "Complaint" || eventType === "complaint") {
      for (const email of recipients) {
        await suppressNewsletterByEmail({
          email,
          status: NEWSLETTER_STATUS_COMPLAINED,
          reason: "ses:complaint",
        });
      }
      return NextResponse.json({
        ok: true,
        type: "Complaint",
        recipients: recipients.length,
      });
    }

    return NextResponse.json({ ok: true, ignored: true, type: eventType || null });
  } catch (error) {
    console.error("ses webhook", error);
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}
