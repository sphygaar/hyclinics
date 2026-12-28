import { NextResponse } from "next/server";

const FAILED = "We couldn't send your details. Please try again or email amy@hygaar.com.";

// POST /api/contact  { practice_name, locality, email, profile_link, company }
// Saves to the HyClinics console, where ops work through it. HYCLINICS_API_BASE is the console's origin.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  const base = process.env.HYCLINICS_API_BASE?.replace(/\/+$/, "");
  if (!base) {
    console.error("HYCLINICS_API_BASE is not set");
    return NextResponse.json({ error: FAILED }, { status: 503 });
  }
  const { practice_name, locality, email, profile_link, company } = b;
  try {
    const res = await fetch(`${base}/api/public/contact/submit/`, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ practice_name, locality, email, profile_link, company }),
    });
    if (res.status === 201) return NextResponse.json({ ok: true }, { status: 201 });
    // 400 and 429 messages are written for visitors. Anything else is our problem, not theirs.
    if (res.status === 400 || res.status === 429) {
      const { message } = await res.json();
      return NextResponse.json({ error: message }, { status: res.status });
    }
    console.error("contact request failed", res.status);
  } catch (e) {
    console.error("contact request failed", (e as Error).message);
  }
  return NextResponse.json({ error: FAILED }, { status: 502 });
}
