"use client";
import { useCallback, useEffect, useState } from "react";

type Item = { id: string; practice_name: string; locality: string; email: string; profile_link: string; status: string; notes: string; updated_by: string | null; created_at: string; updated_at: string };
type Page = { items: Item[]; count: number; counts: Record<string, number> };

const STATUSES = [["new", "New"], ["in_progress", "In progress"], ["contacted", "Contacted"], ["closed", "Closed"]] as const;
const TONES: Record<string, string> = { new: "border-[#e3b566] bg-[#fff6e4]", in_progress: "border-[#8fb4dc] bg-[#edf4fc]", contacted: "border-[#8cc4a8] bg-[#e9f5ee]", closed: "border-[#cfd8d3] bg-[#f3f5f4]" };
const box = "rounded-[10px] border border-[#cdded2] bg-white px-[12px] text-[16px] text-[#0f1a16] outline-none focus:border-[#2f7a5c]";
const when = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
/** Visitors type this link, so only ever open it as a web address. */
const webUrl = (v: string) => {
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    return u.hostname.includes(".") ? u.href : null;
  } catch { return null; }
};

async function call(url: string, method = "GET", body?: unknown) {
  const res = await fetch(url, { method, ...(body !== undefined && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }) }).catch(() => null);
  if (!res) return { status: 0, data: { error: "Check your connection and try again." } };
  return { status: res.status, data: await res.json().catch(() => ({})) };
}

function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mx-auto mt-[12vh] flex w-full max-w-[380px] flex-col gap-[16px] rounded-[20px] border border-[#d5e5db] bg-white p-[28px]"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setBusy(true);
        const r = await call("/api/ops/session", "POST", { email: f.get("email"), password: f.get("password") });
        setBusy(false);
        if (r.status === 200) onDone(); else setError(r.data.error || "Could not sign in.");
      }}
    >
      <div>
        <h1 className="m-0 font-manrope text-[24px] font-semibold">HyClinics Ops</h1>
        <p className="m-0 mt-[4px] text-[14px] text-[#4a6358]">Sign in with your console account.</p>
      </div>
      <label className="text-[14px] font-medium">Email<input name="email" type="email" required autoComplete="username" className={`${box} mt-[6px] h-[46px] w-full`} /></label>
      <label className="text-[14px] font-medium">Password<input name="password" type="password" required autoComplete="current-password" className={`${box} mt-[6px] h-[46px] w-full`} /></label>
      {error && <p role="alert" className="m-0 text-[14px] text-[#b3261e]">{error}</p>}
      <button disabled={busy} className="h-[48px] rounded-full bg-[#0f1a16] text-[15px] font-medium text-white disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

function Row({ item, onSave }: { item: Item; onSave: (id: string, change: Partial<Item>) => Promise<string> }) {
  const [notes, setNotes] = useState(item.notes);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const save = async (change: Partial<Item>) => {
    setBusy(true);
    setError(await onSave(item.id, change));
    setBusy(false);
  };
  const link = webUrl(item.profile_link);
  return (
    <li className="grid gap-[16px] rounded-[16px] border border-[#d5e5db] bg-white p-[20px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_170px]">
      <div className="min-w-0 text-[14px] leading-[22px] text-[#4a6358]">
        <h2 className="m-0 break-words font-manrope text-[18px] font-bold leading-[24px] text-[#0f1a16]">{item.practice_name}</h2>
        <div className="break-words">{item.locality}</div>
        <a href={`mailto:${encodeURIComponent(item.email)}`} className="break-all text-[#255948] underline">{item.email}</a>
        {item.profile_link && <div className="break-all">{link ? <a href={link} target="_blank" rel="noreferrer nofollow" className="text-[#255948] underline">{item.profile_link}</a> : item.profile_link}</div>}
        <div className="mt-[6px] text-[13px]">Received {when(item.created_at)}</div>
        {item.updated_by && <div className="text-[13px]">Updated by {item.updated_by}, {when(item.updated_at)}</div>}
      </div>
      <div>
        <label className="text-[13px] font-medium text-[#4a6358]">Notes
          <textarea value={notes} maxLength={5000} rows={3} onChange={(e) => setNotes(e.target.value)} className={`${box} mt-[4px] block w-full py-[8px] !text-[14px]`} />
        </label>
        {notes.trim() !== item.notes && <button type="button" disabled={busy} onClick={() => save({ notes })} className="mt-[8px] h-[36px] rounded-full bg-[#0f1a16] px-[16px] text-[13px] font-medium text-white disabled:opacity-60">Save notes</button>}
        {error && <p role="alert" className="m-0 mt-[6px] text-[13px] text-[#b3261e]">{error}</p>}
      </div>
      <label className="text-[13px] font-medium text-[#4a6358]">Status
        <select value={item.status} disabled={busy} onChange={(e) => save({ status: e.target.value })} className={`mt-[4px] block h-[42px] w-full rounded-[10px] border px-[10px] text-[14px] font-semibold text-[#0f1a16] ${TONES[item.status] ?? ""}`}>
          {STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
    </li>
  );
}

export default function OpsRequests() {
  const [view, setView] = useState<"loading" | "login" | "list">("loading");
  const [page, setPage] = useState<Page>({ items: [], count: 0, counts: {} });
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  const fetchPage = useCallback((offset: number) => call(`/api/ops/requests?${new URLSearchParams({ status, q, offset: String(offset) })}`), [status, q]);
  const show = useCallback((r: Awaited<ReturnType<typeof call>>, append = false) => {
    if (r.status === 401 || r.status === 403) return setView("login");
    setView("list");
    if (r.status !== 200) return setError(r.data.error || "Could not load requests.");
    setError("");
    setPage((p) => (append ? { ...r.data, items: [...p.items, ...r.data.items.filter((n: Item) => !p.items.some((o) => o.id === n.id))] } : r.data));
  }, []);
  const load = useCallback(() => fetchPage(0).then((r) => show(r)), [fetchPage, show]);

  useEffect(() => {
    let live = true;
    const t = setTimeout(() => fetchPage(0).then((r) => { if (live) show(r); }), q ? 300 : 0);
    return () => { live = false; clearTimeout(t); };
  }, [fetchPage, show, q]);

  const save = async (id: string, change: Partial<Item>) => {
    const r = await call(`/api/ops/requests/${id}`, "PATCH", change);
    if (r.status === 401) setView("login");
    if (r.status !== 200) return r.data.error || "Could not save.";
    setPage((p) => {
      const old = p.items.find((i) => i.id === id);
      const counts = { ...p.counts };
      if (old && old.status !== r.data.status) { counts[old.status]--; counts[r.data.status]++; }
      return { ...p, counts, items: p.items.map((i) => (i.id === id ? r.data : i)) };
    });
    return "";
  };

  const total = Object.values(page.counts).reduce((a, b) => a + b, 0);
  return (
    <main className="relative min-h-screen before:fixed before:inset-0 before:-z-10 before:bg-[#f3f8f5] px-[20px] py-[32px] font-inter text-[#0f1a16]">
      {view === "loading" && <p className="text-center text-[15px] text-[#4a6358]">Loading…</p>}
      {view === "login" && <Login onDone={load} />}
      {view === "list" && (
        <div className="mx-auto max-w-[1080px]">
          <header className="flex flex-wrap items-center justify-between gap-[12px]">
            <h1 className="m-0 font-manrope text-[28px] font-semibold tracking-[-0.02em]">Get in touch requests</h1>
            <div className="flex gap-[8px] text-[14px] font-medium">
              <button type="button" onClick={load} className="h-[40px] rounded-full border border-[#bad2c3] bg-white px-[16px]">Refresh</button>
              <button type="button" onClick={async () => { await call("/api/ops/session", "DELETE"); setPage({ items: [], count: 0, counts: {} }); setView("login"); }} className="h-[40px] rounded-full border border-[#bad2c3] bg-white px-[16px]">Sign out</button>
            </div>
          </header>
          <div className="mt-[20px] flex flex-wrap items-center gap-[8px]">
            {[["", "All"], ...STATUSES].map(([v, l]) => (
              <button key={v} type="button" aria-pressed={status === v} onClick={() => setStatus(v)} className={`h-[38px] rounded-full px-[14px] text-[14px] font-medium ${status === v ? "bg-[#255948] text-white" : "border border-[#d5e5db] bg-white"}`}>{l} {v ? page.counts[v] ?? 0 : total}</button>
            ))}
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search practice, locality or email" aria-label="Search requests" className={`${box} h-[40px] w-full md:ml-auto md:w-[300px]`} />
          </div>
          {error && <p role="alert" className="mt-[16px] text-[14px] text-[#b3261e]">{error}</p>}
          {page.items.length === 0 && !error && <p className="mt-[48px] text-center text-[15px] text-[#4a6358]">{q || status ? "No requests match." : "No requests yet."}</p>}
          <ul className="m-0 mt-[20px] flex list-none flex-col gap-[12px] p-0">{page.items.map((i) => <Row key={i.id} item={i} onSave={save} />)}</ul>
          {page.items.length < page.count && <button type="button" onClick={() => fetchPage(page.items.length).then((r) => show(r, true))} className="mx-auto mt-[20px] block h-[44px] rounded-full border border-[#bad2c3] bg-white px-[24px] text-[14px] font-medium">Load more</button>}
        </div>
      )}
    </main>
  );
}
