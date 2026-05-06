import { NextRequest, NextResponse } from "next/server";

// TODO: wire up to Resend or Formspree — add RESEND_API_KEY to Vercel env
// and replace the console.log with an actual email send.
export async function POST(request: NextRequest) {
  const body = await request.json();
  console.log("[contact form]", body);
  return NextResponse.json({ ok: true });
}
