import { NextResponse } from "next/server";
import { consoleFetch, readAuth, reply } from "@/lib/console";

// PATCH /api/ops/requests/:id  { status?, notes? }
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const auth = await readAuth();
  if (!auth.session) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object" || !/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  return reply(await consoleFetch(`/api/console/contact-requests/${id}/`, { method: "PATCH", body: { status: b.status, notes: b.notes }, auth }));
}
