import Link from "next/link";
import type { ReactNode } from "react";
import { footerCols } from "@/components/SiteFooter";

export const HEAD = "font-manrope font-semibold tracking-[-0.03em]";

type Kind = "light" | "dark" | "green" | "ghost" | "outline";
const KINDS: Record<Kind, string> = {
  light: "bg-white text-[#0f1a16]",
  dark: "bg-[#0f1a16] text-white",
  green: "bg-[linear-gradient(135deg,#5eaf8e,#255948)] text-white",
  ghost: "bg-white/[.14] text-white border border-white/55",
  outline: "bg-white text-[#0f1a16] border border-[#bad2c3]",
};

/** Pill button used across the mobile layouts. */
export function MBtn({ href, kind = "light", full = false, children }: { href: string; kind?: Kind; full?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className={`${full ? "w-full" : ""} inline-flex min-h-[52px] items-center justify-center rounded-[26px] px-[26px] text-[16px] font-semibold ${KINDS[kind]}`}>
      {children}
    </Link>
  );
}

/** Mobile page shell: visible below 1024px only. */
export function MPage({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#e4efe9] lg:hidden">
      <div className="mx-auto w-full max-w-[680px] overflow-x-clip bg-white font-inter text-[#0f1a16] shadow-[0_0_40px_rgba(15,26,22,.08)]">{children}</div>
    </div>
  );
}

export function MobileAuditCta() {
  return (
    <section className="flex flex-col items-center gap-4 bg-[linear-gradient(180deg,#4f9a7b,#255948)] px-5 py-14 text-center text-white">
      <h2 className={`m-0 ${HEAD} text-[30px] leading-[1.12] text-white`}>See where your practice stands.</h2>
      <p className="m-0 max-w-[420px] text-[16px] leading-[1.5] text-[#f1f7f3]">Start with a free audit of how your practice appears on Google Search, Maps and AI platforms.</p>
      <div className="mt-[6px] flex w-full max-w-[420px] flex-col gap-[10px]">
        <MBtn href="/free-audit" kind="light" full>Free Audit</MBtn>
        <MBtn href="/contact" kind="ghost" full>Get in touch</MBtn>
      </div>
    </section>
  );
}

const FOOT_HEAD = "m-0 font-manrope text-[17px] font-medium leading-[23px] text-[#f7fcf9]";
const FOOT_LINK = "block text-[14px] leading-[28px] text-[#d5e5dd]";

function FooterLinks({ title }: { title: string }) {
  const col = footerCols.find((c) => c.title === title);
  if (!col) return null;
  return (
    <div>
      <h3 className={FOOT_HEAD}>{col.title}</h3>
      <div className="mt-[10px]">
        {col.links.map(([l, h]) => <Link key={h} href={h} className={FOOT_LINK}>{l}</Link>)}
      </div>
    </div>
  );
}

export function MobileFooter() {
  const btn = "flex h-10 items-center justify-center rounded-full text-[13px]";
  return (
    <footer className="bg-[#0f1a16] px-5 pb-[29px] pt-[56px] text-white">
      <div className="mx-auto w-full max-w-[640px]">
        <Link href="/" aria-label="HyClinics home" className="flex h-[36px] items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/54a05553b49a26cd.svg" alt="" className="h-[28px] w-[124px] max-w-none" />
          <span className="-ml-[75px] font-manrope text-[20px] font-bold text-white">HyClinics</span>
        </Link>
        <p className="m-0 mt-[22px] text-[17px] leading-[24px] text-[#d4e8e4]">Good care deserves to be found.</p>
        <div className="mt-[43px] flex justify-center gap-[9px]">
          <Link href="/free-audit" className={`${btn} w-[98px] bg-white font-semibold text-[#0f1a16]`}>Free Audit</Link>
          <Link href="/contact" className={`${btn} w-[107px] border border-[#668478] text-white`}>Get in touch</Link>
        </div>
        <div className="mt-[38px] grid grid-cols-[minmax(0,196fr)_minmax(0,204fr)]">
          <FooterLinks title="Explore" />
          <FooterLinks title="Specialty Marketing" />
        </div>
        <div className="mt-[43px]"><FooterLinks title="Services" /></div>
        <div className="mt-[24px] flex items-center justify-between text-[14px] leading-[28px] text-[#d5e5dd]">
          <a href="https://www.instagram.com/hyclinics/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="http://facebook.com/people/HyClinics/61595463295738/" target="_blank" rel="noreferrer">Facebook</a>
          <span aria-hidden="true" className="h-5 w-px bg-[#668478]" />
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <p className="m-0 mt-[30px] text-center text-[13px] leading-[20px] text-[#c1d5cc]">© 2026 HyClinics</p>
      </div>
    </footer>
  );
}
