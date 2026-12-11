import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Self-hosted captcha: a distorted-text image plus a signed, expiring, single-use token.
 * Stateless apart from a small in-memory set of already-used tokens (replay protection).
 */

const TTL_MS = 5 * 60 * 1000;
// No 0/O, 1/I/L: easy to confuse in a distorted image.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const LENGTH = 5;
const W = 170;
const H = 58;

// Set CAPTCHA_SECRET so tokens survive restarts and work across several server instances.
const SECRET =
  process.env.CAPTCHA_SECRET || process.env.RESEND_API_KEY || process.env.SMTP_PASS || randomBytes(32).toString("hex");

const used = new Map<string, number>();

const sign = (exp: number, answer: string) =>
  createHmac("sha256", SECRET).update(`${exp}:${answer.toUpperCase()}`).digest("hex");

const rand = (min: number, max: number) => min + (randomInt(0, 10_000) / 10_000) * (max - min);
const color = () => `rgb(${randomInt(20, 130)},${randomInt(20, 130)},${randomInt(20, 130)})`;

function renderSvg(text: string): string {
  const parts: string[] = [];
  parts.push(`<rect width="${W}" height="${H}" fill="#f3f4f1"/>`);
  for (let i = 0; i < 6; i++) {
    parts.push(
      `<path d="M${rand(0, 20).toFixed(1)} ${rand(5, H - 5).toFixed(1)} Q ${rand(40, 120).toFixed(1)} ${rand(0, H).toFixed(1)} ${rand(W - 20, W).toFixed(1)} ${rand(5, H - 5).toFixed(1)}" stroke="${color()}" stroke-width="${rand(1, 2).toFixed(1)}" fill="none" opacity="0.7"/>`,
    );
  }
  for (let i = 0; i < 40; i++) {
    parts.push(`<circle cx="${rand(0, W).toFixed(1)}" cy="${rand(0, H).toFixed(1)}" r="${rand(0.6, 1.6).toFixed(1)}" fill="${color()}" opacity="0.6"/>`);
  }
  const step = (W - 24) / text.length;
  [...text].forEach((ch, i) => {
    const x = 14 + i * step + rand(-2, 2);
    const y = H / 2 + rand(8, 14);
    parts.push(
      `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${rand(30, 38).toFixed(0)}" font-family="Georgia,'Times New Roman',serif" font-weight="bold" fill="${color()}" transform="rotate(${rand(-22, 22).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})">${ch}</text>`,
    );
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${parts.join("")}</svg>`;
}

export function createChallenge() {
  const answer = Array.from({ length: LENGTH }, () => ALPHABET[randomInt(0, ALPHABET.length)]).join("");
  const exp = Date.now() + TTL_MS;
  const svg = renderSvg(answer);
  return {
    token: `${exp}.${sign(exp, answer)}`,
    image: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
  };
}

/** One attempt per challenge: the token is consumed whether or not the answer is right. */
export function verifyCaptcha(token: unknown, answer: unknown): boolean {
  if (typeof token !== "string" || typeof answer !== "string") return false;
  const now = Date.now();
  for (const [t, exp] of used) if (exp < now) used.delete(t);

  const [expStr, sig] = token.split(".");
  const exp = Number(expStr);
  if (!sig || !Number.isFinite(exp) || exp < now || used.has(token)) return false;
  used.set(token, exp);

  const given = answer.trim();
  if (given.length !== LENGTH) return false;
  const expected = Buffer.from(sign(exp, given));
  const actual = Buffer.from(sig);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
