import { NextResponse } from "next/server";
import { consoleFetch } from "@/lib/console";

// POST /api/contact  { practice_name, locality, email, profile_link, company }
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  const { practice_name, locality, email, profile_link, company } = b;
  const r = await consoleFetch("/api/public/contact/submit/", { method: "POST", body: { practice_name, locality, email, profile_link, company } });
  if (r.status === 201) return NextResponse.json({ ok: true }, { status: 201 });
  // 400 and 429 messages are written for visitors. Anything else is our problem, not theirs.
  if (r.status === 400 || r.status === 429) return NextResponse.json({ error: r.message }, { status: r.status });
  console.error("contact request failed", r.status);
  return NextResponse.json({ error: "We couldn't send your details. Please try again or email amy@hygaar.com." }, { status: 502 });
}
