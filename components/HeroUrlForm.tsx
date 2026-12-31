"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AUDIT_MAX } from "@/components/useAuditForm";

type Props = { className: string; inputClassName: string; children: ReactNode };

/** Homepage "paste your website" bar. Carries the address over to the Website box on the free audit form. */
export default function HeroUrlForm({ className, inputClassName, children }: Props) {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const website = url.trim();
    router.push(website ? `/free-audit?website=${encodeURIComponent(website)}` : "/free-audit");
  };
  return (
    <form onSubmit={submit} className={className}>
      <input type="text" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} maxLength={AUDIT_MAX.website} placeholder="yourpractice.co.us" aria-label="Your practice website" autoComplete="url" autoCapitalize="none" spellCheck={false} className={inputClassName} />
      {children}
    </form>
  );
}
