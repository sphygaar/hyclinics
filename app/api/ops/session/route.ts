import { NextResponse } from "next/server";
import { consoleFetch, readAuth, reply, saveAuth } from "@/lib/console";

// POST: sign in with a console ops account.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (typeof b?.email !== "string" || typeof b?.password !== "string") {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }
  const start = await consoleFetch("/api/auth/session/");
  if (start.status !== 200) return reply(start);
  const login = await consoleFetch("/api/auth/login/", { method: "POST", body: { email: b.email, password: b.password }, auth: start.auth });
  if (login.status !== 200) return reply(login);
  const user = login.data.user as { is_internal?: boolean; display_name?: string } | undefined;
  if (!user?.is_internal) {
    await consoleFetch("/api/auth/logout/", { method: "POST", auth: login.auth });
    return NextResponse.json({ error: "This page is for the HyClinics operations team." }, { status: 403 });
  }
  await saveAuth(login.auth);
  return NextResponse.json({ ok: true });
}

// DELETE: sign out.
export async function DELETE() {
  const auth = await readAuth();
  if (auth.session) await consoleFetch("/api/auth/logout/", { method: "POST", auth });
  await saveAuth(null);
  return NextResponse.json({ ok: true });
}
