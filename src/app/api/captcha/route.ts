import { NextResponse } from "next/server";
import { createChallenge } from "@/lib/captcha";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** A fresh captcha image and its signed token. Never cached. */
export function GET() {
  return NextResponse.json(createChallenge(), { headers: { "Cache-Control": "no-store, max-age=0" } });
}
