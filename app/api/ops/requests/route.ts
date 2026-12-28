import { NextResponse } from "next/server";
import { consoleFetch, readAuth, reply } from "@/lib/console";

// GET /api/ops/requests?status=&q=&offset=   The backend checks that the login is an ops account.
export async function GET(req: Request) {
  const given = new URL(req.url).searchParams;
  const auth = await readAuth();
  if (!auth.session) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const query = new URLSearchParams();
  for (const k of ["status", "q", "offset"]) if (given.get(k)) query.set(k, given.get(k)!);
  return reply(await consoleFetch(`/api/console/contact-requests/?${query}`, { auth }));
}
