"use client";
import { useEffect, useRef, useState } from "react";

const EMPTY = { practice: "", website: "", locality: "", city: "", state: "", postal: "", country: "United States", services: "", competitors: "", fullName: "", email: "", phone: "", bookCall: false, company: "" };

/** Longest values the audit API accepts. */
export const AUDIT_MAX = { practice: 160, website: 200, locality: 50, city: 100, state: 100, postal: 50, services: 1500, competitors: 400, fullName: 100, email: 200, phone: 30 };

const REQUIRED = {
  practice: "Please enter your practice name.",
  locality: "Please enter your locality.",
  city: "Please enter your town or city.",
  state: "Please enter your state.",
  postal: "Please enter your postal / zip code.",
  country: "Please choose your country.",
  services: "Please list the treatments you offer.",
  competitors: "Please list your top 3–5 competitors.",
  fullName: "Please enter your name.",
  email: "Please enter your email address.",
};
export type AuditErrors = Partial<Record<keyof typeof REQUIRED, string>>;

function check(f: typeof EMPTY): AuditErrors {
  const errors: AuditErrors = {};
  for (const [key, message] of Object.entries(REQUIRED) as [keyof typeof REQUIRED, string][]) {
    if (!f[key].trim()) errors[key] = message;
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  return errors;
}

/** Free audit form state, shared by the desktop and mobile layouts. `done` is only true once the request is saved. */
export function useAuditForm() {
  const [f, setF] = useState(EMPTY);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false); // a double click must not send two requests
  const [tried, setTried] = useState(false);
  // Shown only after a first try to send, and each one clears as its box is filled.
  const errors: AuditErrors = tried ? check(f) : {};

  // A website pasted on the homepage arrives in the address and fills the Website box.
  useEffect(() => {
    const website = new URLSearchParams(window.location.search).get("website");
    // The address is only known in the browser, so it is read once the page is on screen.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (website) setF((current) => ({ ...current, website: website.slice(0, AUDIT_MAX.website) }));
  }, []);

  async function send() {
    if (busy.current) return;
    const missing = Object.keys(check(f));
    if (missing.length) {
      setTried(true);
      // Take the visitor to the first box that needs attention. Desktop and mobile both render, so pick the visible one.
      const boxes = document.querySelectorAll<HTMLElement>(`[name="${missing[0]}"]`);
      Array.from(boxes).find((el) => el.getClientRects().length)?.focus();
      return;
    }
    busy.current = true;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practice_name: f.practice, website: f.website, locality: f.locality, city: f.city, region: f.state, postal_code: f.postal,
          country: f.country, // The console has no competitors field yet, so the answer also travels with the treatments to reach the team.
          treatments: `${f.services}\n\nTop competitors: ${f.competitors}`, competitors: f.competitors, contact_name: f.fullName, email: f.email, phone: f.phone, wants_call: f.bookCall, company: f.company,
        }),
      });
      if (res.ok) {
        window.scrollTo(0, 0);
        setDone(true);
      } else {
        setError((await res.json().catch(() => ({}))).error || "We couldn't send your details. Please try again.");
      }
    } catch {
      setError("We couldn't send your details. Check your connection and try again.");
    }
    busy.current = false;
    setSending(false);
  }
  return { f, setF, done, setDone, sending, error, errors, send };
}
