import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquiryNotification, thankYouEmail } from "@/lib/email/contactEmails";
import { contactSchema } from "@/schemas/contact.schema";

export const runtime = "nodejs";

type Mail = { to: string; replyTo?: string; subject: string; html: string; text: string };
type Sender = (mail: Mail) => Promise<void>;

/** Resend (RESEND_API_KEY) is preferred; SMTP (SMTP_HOST/USER/PASS) is the fallback. */
function createSender(): Sender | null {
  const { RESEND_API_KEY, RESEND_FROM, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM } = process.env;

  if (RESEND_API_KEY) {
    const fallback = "TCLG Event & Sport Management <onboarding@resend.dev>";
    const wanted = RESEND_FROM ?? MAIL_FROM;
    // Resend only sends from verified domains; free-mail senders (gmail etc.) are always rejected with 403.
    const freeMail = /@(gmail|googlemail|yahoo|outlook|hotmail|live|icloud|rediffmail)\./i;
    if (wanted && freeMail.test(wanted)) {
      console.error(`Contact form: sender "${wanted}" is a free-mail address Resend cannot send from; using onboarding@resend.dev`);
    }
    const from = wanted && !freeMail.test(wanted) ? wanted : fallback;
    return async ({ to, replyTo, subject, html, text }) => {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, html, text }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    };
  }

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const port = Number(SMTP_PORT ?? 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    const from = MAIL_FROM ?? `TCLG Event & Sport Management <${SMTP_USER}>`;
    return async (mail) => {
      await transport.sendMail({ from, ...mail });
    };
  }

  return null;
}

async function verifyCaptcha(secret: string, token: string, request: Request): Promise<boolean> {
  try {
    const form = new URLSearchParams({ secret, response: token });
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    if (ip) form.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error("Contact form: captcha verification failed", error);
    return false;
  }
}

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

  // Captcha (Cloudflare Turnstile). Enforced whenever TURNSTILE_SECRET_KEY is set.
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = typeof body?.captchaToken === "string" ? body.captchaToken : "";
    const ok = token && (await verifyCaptcha(secret, token, request));
    if (!ok) {
      return NextResponse.json({ message: "Please complete the captcha and try again." }, { status: 400 });
    }
  } else {
    console.warn("Contact form: TURNSTILE_SECRET_KEY is not set; captcha is not enforced");
  }

  const send = createSender();
  if (!send) {
    console.error("Contact form: set RESEND_API_KEY, or SMTP_HOST / SMTP_USER / SMTP_PASS");
    return NextResponse.json({ message: "Email is not configured. Please call us instead." }, { status: 500 });
  }

  const notifyTo = process.env.CONTACT_EMAIL ?? process.env.CONTACT_TO ?? process.env.SMTP_USER;
  if (!notifyTo) {
    console.error("Contact form: CONTACT_EMAIL is not set");
    return NextResponse.json({ message: "Email is not configured. Please call us instead." }, { status: 500 });
  }

  try {
    // Team notification first: if this fails the enquiry would be lost, so surface the error.
    await send({ to: notifyTo, replyTo: parsed.data.email, ...enquiryNotification(parsed.data) });
  } catch (error) {
    console.error("Contact form: team notification failed", error);
    return NextResponse.json({ message: "We couldn't send your enquiry. Please try again." }, { status: 502 });
  }

  // The customer's thank-you is best-effort; the enquiry already reached the team.
  try {
    await send({ to: parsed.data.email, ...thankYouEmail(parsed.data) });
  } catch (error) {
    console.error("Contact form: thank-you email failed", error);
  }

  return NextResponse.json({ ok: true });
}
