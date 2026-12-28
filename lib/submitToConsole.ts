// Server-only. Sends a public form to the HyClinics console, where ops work through it.
// HYCLINICS_API_BASE is the console's origin.
import { NextResponse } from "next/server";

const FAILED = "We couldn't send your details. Please try again or email amy@hygaar.com.";

/** Reads the JSON body, keeps only the listed fields, and posts them to a console endpoint. */
export async function submitToConsole(req: Request, path: string, fields: string[]) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  const base = process.env.HYCLINICS_API_BASE?.replace(/\/+$/, "");
  if (!base) {
    console.error("HYCLINICS_API_BASE is not set");
    return NextResponse.json({ error: FAILED }, { status: 503 });
  }
  try {
    const res = await fetch(base + path, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(20_000), // the audit endpoint sends its emails before replying
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fields.map((k) => [k, b[k]]))),
    });
    if (res.status === 201) return NextResponse.json({ ok: true }, { status: 201 });
    // 400 and 429 messages are written for visitors. Anything else is our problem, not theirs.
    if (res.status === 400 || res.status === 429) {
      const { message } = await res.json();
      return NextResponse.json({ error: message }, { status: res.status });
    }
    console.error("form submission failed", path, res.status);
  } catch (e) {
    console.error("form submission failed", path, (e as Error).message);
  }
  return NextResponse.json({ error: FAILED }, { status: 502 });
}
