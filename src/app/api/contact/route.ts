import { NextResponse } from "next/server";
import { contactSchema } from "@/schemas/contact.schema";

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

  // TODO: forward to CRM / email provider. Kept as a stub so the UI flow works end to end.
  return NextResponse.json({ ok: true });
}
