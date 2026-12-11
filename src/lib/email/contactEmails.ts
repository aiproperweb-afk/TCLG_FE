import { siteConfig } from "@/config/site";
import type { ContactFormValues } from "@/schemas/contact.schema";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const GREEN = "#5fa941";
const HEAD = "Georgia,'Times New Roman',serif";
const BODY = "Arial,Helvetica,sans-serif";

/** The "Thank You for Contacting Us" email sent to the person who submitted the form. */
export function thankYouEmail(v: ContactFormValues) {
  const first = esc(v.name.trim().split(/\s+/)[0] ?? v.name);
  const site = siteConfig.url.replace(/\/$/, "");
  const tel = siteConfig.inquiryPhone.replace(/[^+\d]/g, "");
  const row = (k: string, val: string) =>
    `<tr><td style="padding:4px 18px 4px 0;font:12px ${BODY};color:#777;vertical-align:top">${k}</td><td style="padding:4px 0;font:bold 12px ${BODY};color:#222">${esc(val)}</td></tr>`;
  const line = (t: string) =>
    `<p style="margin:0 0 9px;font:11px ${BODY};color:#d9d9d9">${t}</p>`;

  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#e9e8e4">
<div style="display:none;max-height:0;overflow:hidden">We've received your message — here's what happens next.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e8e4"><tr><td align="center" style="padding:24px 12px">
<p style="margin:0 0 14px;font:11px ${BODY};color:#666">We've received your message — here's what happens next.</p>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fff;border-radius:10px;overflow:hidden">
 <tr><td style="padding:18px 24px;border-bottom:3px solid ${GREEN}">
  <table role="presentation" width="100%"><tr>
   <td><img src="${site}/images/brand/logo.webp" alt="TCLG" width="110" style="display:block;border:0"></td>
   <td align="right" style="font:bold 10px ${BODY};letter-spacing:1.5px;color:#333">EVENTS · SPORTS · TRAVEL</td>
  </tr></table></td></tr>
 <tr><td align="center" bgcolor="#4b0f66" background="${site}/images/email/thank-you-confetti.jpeg" style="background-color:#4b0f66;background-image:url('${site}/images/email/thank-you-confetti.jpeg');background-position:center;background-repeat:no-repeat;background-size:cover;padding:34px 24px 30px">
  <div style="width:46px;height:46px;line-height:46px;border-radius:50%;background:${GREEN};color:#fff;font:bold 24px ${BODY};text-align:center;margin:0 auto 14px">&#10003;</div>
  <h1 style="margin:0 0 10px;font:normal 28px ${HEAD};color:#fff">Thank You for Contacting Us</h1>
  <p style="margin:0;font:12px ${BODY};color:#e6d9ee">Your message has reached the TCLG team.</p></td></tr>
 <tr><td style="padding:26px 30px 8px">
  <p style="margin:0 0 14px;font:bold 13px ${BODY};color:#111">Dear ${first},</p>
  <p style="margin:0 0 14px;font:12px/1.7 ${BODY};color:#555">Thank you for reaching out to ${esc(siteConfig.fullName)}. We've received your enquiry, and one of our specialists will get back to you shortly to understand your requirements in detail.</p>
  <p style="margin:0 0 14px;font:12px ${BODY};color:#555">Here's a quick summary of what you shared with us:</p>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f0ee;border-left:4px solid ${GREEN};border-radius:6px"><tr><td style="padding:14px 18px">
   <table role="presentation">${row("Service", v.service)}${row("Name", v.name)}${row("Email", v.email)}${row("Phone", `+91 ${v.phone}`)}</table></td></tr></table>
  <p style="margin:18px 0;font:12px/1.7 ${BODY};color:#555">While you wait, take a look at the experiences we create — from corporate events and MICE travel to destination weddings and international sporting events.</p>
  <p style="text-align:center;margin:0 0 18px"><a href="${site}/services/corporate-events" style="display:inline-block;background:${GREEN};color:#fff;font:bold 12px ${BODY};text-decoration:none;padding:11px 28px;border-radius:4px">Explore Our Services</a></p>
  <p style="text-align:center;margin:0 0 18px;font:11px ${BODY};color:#555">Need urgent assistance? Call us at <a href="tel:${tel}" style="color:${GREEN};font-weight:bold;text-decoration:none">${esc(siteConfig.inquiryPhone)}</a></p>
  <p style="margin:0 0 2px;font:12px ${BODY};color:#555">Warm regards,</p>
  <p style="margin:0 0 22px;font:16px ${HEAD};color:#222">Team TCLG</p></td></tr>
 <tr><td style="background:#1c1c1c;padding:26px 30px">
  <p style="margin:0 0 16px;font:normal 17px ${HEAD};color:#fff">Turning your moments into memorable experiences</p>
  ${line(esc(siteConfig.offices.registered.full))}
  ${line(esc(siteConfig.offices.corporate.full))}
  ${line(esc(siteConfig.phones.join("  /  ")))}
  ${line(esc(siteConfig.email))}
  ${line(esc(siteConfig.website))}
  <p style="margin:14px 0 0;padding-top:12px;border-top:1px solid #3a3a3a;text-align:center;font:10px/1.6 ${BODY};color:#999">You're receiving this email because you submitted an enquiry on ${esc(siteConfig.website)}.<br>© ${new Date().getFullYear()} ${esc(siteConfig.fullName)}. All rights reserved.</p></td></tr>
</table></td></tr></table></body></html>`;

  const text = `Dear ${v.name.trim().split(/\s+/)[0]},

Thank you for reaching out to ${siteConfig.fullName}. We've received your enquiry, and one of our specialists will get back to you shortly.

Service: ${v.service}
Name: ${v.name}
Email: ${v.email}
Phone: +91 ${v.phone}

Need urgent assistance? Call us at ${siteConfig.inquiryPhone}.

Warm regards,
Team TCLG`;

  return { subject: "Thank you for contacting TCLG", html, text };
}

/** Internal notification sent to the TCLG team. */
export function enquiryNotification(v: ContactFormValues) {
  const text = `New website enquiry\n\nName: ${v.name}\nEmail: ${v.email}\nPhone: +91 ${v.phone}\nService: ${v.service}${v.message ? `\nMessage: ${v.message}` : ""}`;
  const html = `<h3>New website enquiry</h3><table cellpadding="4"><tr><td><b>Name</b></td><td>${esc(v.name)}</td></tr><tr><td><b>Email</b></td><td>${esc(v.email)}</td></tr><tr><td><b>Phone</b></td><td>+91 ${esc(v.phone)}</td></tr><tr><td><b>Service</b></td><td>${esc(v.service)}</td></tr>${v.message ? `<tr><td><b>Message</b></td><td>${esc(v.message)}</td></tr>` : ""}</table>`;
  return { subject: `New enquiry: ${v.service} — ${v.name}`, html, text };
}
