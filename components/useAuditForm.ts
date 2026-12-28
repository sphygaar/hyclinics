"use client";
import { useRef, useState } from "react";

const EMPTY = { practice: "", website: "", locality: "", city: "", state: "", postal: "", country: "United States", services: "", fullName: "", email: "", phone: "", bookCall: false, company: "" };

/** Longest values the audit API accepts. */
export const AUDIT_MAX = { practice: 160, website: 200, locality: 50, city: 100, state: 100, postal: 50, services: 2000, fullName: 100, email: 200, phone: 30 };

/** Free audit form state, shared by the desktop and mobile layouts. `done` is only true once the request is saved. */
export function useAuditForm() {
  const [f, setF] = useState(EMPTY);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false); // a double click must not send two requests

  async function send() {
    if (busy.current) return;
    busy.current = true;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practice_name: f.practice, website: f.website, locality: f.locality, city: f.city, region: f.state, postal_code: f.postal,
          country: f.country, treatments: f.services, contact_name: f.fullName, email: f.email, phone: f.phone, wants_call: f.bookCall, company: f.company,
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
  return { f, setF, done, setDone, sending, error, send };
}
