import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquiryNotification, thankYouEmail } from "@/lib/email/contactEmails";
import { contactSchema } from "@/schemas/contact.schema";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse({
    ...body,
    phone: typeof body?.phone === "string" ? body.phone.replace(/^\+91\s*/, "") : body?.phone,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Invalid form data", errors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }
  // Honeypot filled in => a bot; pretend success.
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_HOST / SMTP_USER / SMTP_PASS are not set");
    return NextResponse.json({ message: "Email is not configured. Please call us instead." }, { status: 500 });
  }

  const port = Number(SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const from = MAIL_FROM ?? `TCLG Event & Sport Management <${SMTP_USER}>`;

  try {
    // Team notification first: if this fails the enquiry would be lost, so surface the error.
    await transport.sendMail({
      from,
      to: CONTACT_TO ?? SMTP_USER,
      replyTo: parsed.data.email,
      ...enquiryNotification(parsed.data),
    });
  } catch (error) {
    console.error("Contact form: team notification failed", error);
    return NextResponse.json({ message: "We couldn't send your enquiry. Please try again." }, { status: 502 });
  }

  // The customer's thank-you is best-effort; the enquiry already reached the team.
  try {
    await transport.sendMail({ from, to: parsed.data.email, ...thankYouEmail(parsed.data) });
  } catch (error) {
    console.error("Contact form: thank-you email failed", error);
  }

  return NextResponse.json({ ok: true });
}
