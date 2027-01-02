import { Resend } from "resend";

import { CONTACT_EMAIL } from "@/lib/site-config";
import { logFailure } from "@/lib/log-failure";

/**
 * Forwards mail sent to the contact address on to a personal inbox.
 *
 * Resend receives the mail and calls this webhook (event `email.received`),
 * which carries metadata only, so the message itself is fetched from Resend.
 * The original stays in Resend either way. Any status other than 2xx makes
 * Resend deliver the event again later.
 *
 * The SDK's own `receiving.forward()` is not used because it drops the
 * sender: the copy would arrive from our address with nobody to reply to.
 */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET;
  const forwardTo = process.env.CONTACT_FORWARD_TO;
  if (!apiKey || !webhookSecret || !forwardTo) {
    return Response.json({ error: "Forwarding is not configured" }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  let event;
  try {
    event = resend.webhooks.verify({
      // The signature covers the exact bytes, so this must not be parsed first.
      payload: await request.text(),
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp: request.headers.get("svix-timestamp") ?? "",
        signature: request.headers.get("svix-signature") ?? "",
      },
      webhookSecret,
    });
  } catch {
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type !== "email.received") return Response.json({ forwarded: false });

  try {
    await forward(resend, event.data.email_id, forwardTo);
    return Response.json({ forwarded: true });
  } catch (error) {
    logFailure("[inbound-email]", error);
    return Response.json({ error: "Forwarding failed" }, { status: 500 });
  }
}

async function forward(resend: Resend, emailId: string, to: string) {
  // "cid" keeps inline images as attachments; Gmail drops data: URIs.
  const received = await resend.emails.receiving.get(emailId, { html_format: "cid" });
  if (received.error) throw new Error(received.error.message);
  const email = received.data;

  let attachments;
  if (email.attachments.length > 0) {
    const list = await resend.emails.receiving.attachments.list({ emailId, limit: 100 });
    if (list.error) throw new Error(list.error.message);
    attachments = list.data.data.map((file) => ({
      path: file.download_url,
      filename: file.filename,
      contentType: file.content_type,
      contentId: file.content_id?.replace(/^<|>$/g, ""),
    }));
  }

  const sent = await resend.emails.send(
    {
      // Sending as the visitor would fail their domain's SPF and DMARC checks,
      // so their name goes in the display name and their address in Reply-To.
      from: `"${senderName(email.from)} via Atlas Munich" <${CONTACT_EMAIL}>`,
      to,
      replyTo: email.reply_to?.length ? email.reply_to : email.from,
      subject: email.subject || "(no subject)",
      text: email.text || (email.html ? "" : "(empty message)"),
      html: email.html ?? undefined,
      attachments,
    },
    // A redelivered event must not produce a second copy.
    { idempotencyKey: `forward/${emailId}` }
  );
  if (sent.error) throw new Error(sent.error.message);
}

/** `Jane Doe <jane@example.com>` gives `Jane Doe`; a bare address gives itself. */
function senderName(from: string): string {
  const name = from.replace(/<[^>]*>\s*$/, "").replace(/["\\<>\r\n]/g, "");
  return name.trim() || from.replace(/["\\<>\r\n]/g, "").trim();
}
