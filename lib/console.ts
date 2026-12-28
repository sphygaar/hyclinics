// Server-only client for the HyClinics console backend. HYCLINICS_API_BASE is its origin, e.g. https://console.example.com
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const SESSION = "hyclinics_session";
const CSRF = "hyclinics_csrf";
// The ops login lives in our own cookies: unreadable by page scripts, never sent cross-site, only sent to /api/ops.
const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/api/ops", maxAge: 60 * 60 * 12 } as const;

type Auth = { session?: string; csrf?: string };
type Result = { status: number; data: Record<string, unknown>; message: string; auth: Auth };

export async function consoleFetch(path: string, init: { method?: string; body?: unknown; auth?: Auth } = {}): Promise<Result> {
  const base = process.env.HYCLINICS_API_BASE?.replace(/\/+$/, "");
  if (!base) {
    console.error("HYCLINICS_API_BASE is not set");
    return { status: 503, data: {}, message: "This is temporarily unavailable.", auth: {} };
  }
  const { method = "GET", body, auth = {} } = init;
  const jar = [auth.session && `${SESSION}=${auth.session}`, auth.csrf && `${CSRF}=${auth.csrf}`].filter(Boolean).join("; ");
  try {
    const res = await fetch(base + path, {
      method,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
      headers: {
        Accept: "application/json",
        Referer: `${base}/`, // Django checks this on HTTPS writes
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(jar && { Cookie: jar }),
        ...(auth.csrf && { "X-CSRFToken": auth.csrf }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    const next: Auth = { ...auth };
    for (const c of res.headers.getSetCookie()) {
      const [, name, value] = /^([^=]+)=([^;]*)/.exec(c) ?? [];
      if (name === SESSION) next.session = value;
      if (name === CSRF) next.csrf = value;
    }
    return { status: res.status, data: json.data ?? {}, message: json.message ?? "", auth: next };
  } catch (e) {
    console.error("console backend request failed", method, path.split("?")[0], (e as Error).message);
    return { status: 502, data: {}, message: "We couldn't reach the server. Please try again.", auth };
  }
}

export async function readAuth(): Promise<Auth> {
  const jar = await cookies();
  return { session: jar.get("ops_session")?.value, csrf: jar.get("ops_csrf")?.value };
}

export async function saveAuth(auth: Auth | null) {
  const jar = await cookies();
  for (const [name, value] of [["ops_session", auth?.session], ["ops_csrf", auth?.csrf]] as const) {
    jar.set(name, value ?? "", { ...cookieOptions, maxAge: value ? cookieOptions.maxAge : 0 });
  }
}

export function reply(r: Result) {
  const headers = { "Cache-Control": "no-store" };
  if (r.status < 400) return NextResponse.json(r.data, { status: r.status, headers });
  return NextResponse.json({ error: r.message || "Something went wrong. Please try again." }, { status: r.status, headers });
}
