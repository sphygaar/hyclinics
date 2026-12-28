"use client";
import { useState } from "react";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";

const FIELDS = [
  { name: "practice_name", label: "Practice name", hint: "Enter your practice name", type: "text", max: 200, required: true, auto: "organization" },
  { name: "locality", label: "Locality", hint: "e.g. Hyde Park", type: "text", max: 50, required: true, auto: "address-level3" },
  { name: "email", label: "Work email", hint: "name@practice.com", type: "email", max: 200, required: true, auto: "email" },
  { name: "profile_link", label: "Profile link (optional)", hint: "Paste your listing URL", type: "text", max: 500, required: false, auto: "url" },
] as const;

/** "Get in touch" form on the home page. Saves to the console through /api/contact. */
export default function ContactForm({ mobile = false }: { mobile?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (res.ok) return setState("sent");
      setError((await res.json().catch(() => ({}))).error || "We couldn't send your details. Please try again.");
    } catch {
      setError("We couldn't send your details. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return (
      <div role="status" className={`rounded-[14px] border border-[#53685e] bg-[#23342c] p-[24px] font-inter text-white ${mobile ? "mt-[24px]" : ""}`}>
        <p className="m-0 font-manrope text-[20px] font-medium leading-[28px]">Thanks, we’ve got your details.</p>
        <p className="m-0 mt-[8px] text-[16px] leading-[24px] text-[#d1ded5]">Our team will review your listing and get back to you by email.</p>
      </div>
    );
  }

  const input = `block w-full border border-[#53685e] bg-[#23342c] text-[16px] font-medium tracking-[-0.01em] text-white outline-none placeholder:text-[#d1ded5] placeholder:opacity-100 focus:border-[#5eaf8e] ${mobile ? "mt-[14px] h-[32px] max-w-[360px] rounded-[6px] px-[5px] font-normal" : "mt-[10px] h-[50px] rounded-[10px] px-[15px]"}`;
  return (
    <form onSubmit={submit} className={`relative font-inter ${mobile ? "pt-[23px]" : ""}`}>
      <div className={`flex flex-col ${mobile ? "gap-[13px]" : "gap-[16px]"}`}>
        {FIELDS.map((f) => (
          <label key={f.name} className="block text-[16px] font-medium leading-[21px] tracking-[-0.01em] text-white">
            {f.label}
            <input name={f.name} type={f.type} required={f.required} maxLength={f.max} placeholder={f.hint} autoComplete={f.auto} className={input} />
          </label>
        ))}
      </div>
      {/* Hidden from people; bots that fill it are dropped by the API. */}
      <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      {error && <p role="alert" className="m-0 mt-[14px] text-[14px] leading-[20px] text-[#ffb4a8]">{error}</p>}
      {mobile ? (
        <button type="submit" disabled={state === "sending"} className="mt-[15px] flex h-[48px] w-full items-center justify-center rounded-full border border-[#c1d5cc] text-[15px] font-medium text-white disabled:opacity-60">{state === "sending" ? "Sending…" : "Get in touch"}</button>
      ) : (
        <div className="mt-[24px]"><HyClinicsButton type="submit" disabled={state === "sending"} variant="secondary" surface="dark">{state === "sending" ? "Sending…" : "Get in touch"}</HyClinicsButton></div>
      )}
    </form>
  );
}
