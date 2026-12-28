"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SERVICES: [string, string][] = [
  ["All services", "/services"],
  ["Dental SEO", "/services/dental-seo"],
  ["Google Business Profile Management", "/services/google-business-profile-management"],
  ["Website Design & Development", "/services/website-design-development"],
  ["AI Search Visibility", "/services/ai-search-visibility"],
  ["Local Listings & Visibility", "/services/local-listings-visibility"],
  ["Social Media Management", "/services/social-media-management"],
  ["Monthly Performance Reports", "/services/monthly-performance-reports"],
];
const LINKS: [string, string][] = [["About Us", "/about"], ["FAQs", "/faq"], ["Leixir", "/leixir"]];

function Brand({ leixir }: { leixir?: boolean }) {
  if (leixir) {
    return (
      <Link href="/leixir" className="font-manrope text-[20px] font-bold tracking-[-0.02em] text-white">
        Leixir <span className="font-medium opacity-80">× HyClinics</span>
      </Link>
    );
  }
  return (
    <Link href="/" aria-label="HyClinics home" className="flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/54a05553b49a26cd.svg" alt="" className="h-[23px] w-[102px] max-w-none" />
      <span className="-ml-[67px] font-manrope text-[16px] font-bold text-white">HyClinics</span>
    </Link>
  );
}

const pillCls = "absolute left-[17px] right-[18px] top-[22px] flex h-[50px] items-center justify-between rounded-[25px] bg-[#0f1a16]/55 pl-[24px] pr-[10px] backdrop-blur-sm";
const roundBtn = "flex h-[44px] w-[44px] items-center justify-center rounded-full text-white";

export default function MobileNav({ leixir = false }: { leixir?: boolean }) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(true);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className={`${pillCls} z-30`}>
        <Brand leixir={leixir} />
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className={roundBtn}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M1.3 4h13.4M1.3 8h13.4M1.3 12h13.4" /></svg>
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto text-left bg-[linear-gradient(180deg,#2f6a52_0%,#173529_60%,#0f1a16_100%)] px-6 pb-8 pt-[96px] text-white" role="dialog" aria-modal="true" aria-label="Menu">
          <div className={`${pillCls} z-10`}>
            <Brand leixir={leixir} />
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={roundBtn}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3l12 12M15 3L3 15" /></svg>
            </button>
          </div>
          <div className="border-b border-white/[.18] pb-[6px] pt-5">
            <button type="button" onClick={() => setSvcOpen((v) => !v)} aria-expanded={svcOpen} className="flex w-full items-center justify-between font-manrope text-[26px] font-semibold tracking-[-0.02em]">
              Services
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#cfe8da" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{svcOpen ? <path d="M5 12l5-5 5 5" /> : <path d="M5 8l5 5 5-5" />}</svg>
            </button>
            {svcOpen && (
              <div className="mt-[10px] pb-[6px]">
                {SERVICES.map(([t, h]) => (
                  <Link key={h} href={h} className="block border-l-2 border-white/25 py-[10px] pl-[14px] text-[16px] text-[#e6f1ea]">{t}</Link>
                ))}
              </div>
            )}
          </div>
          {LINKS.map(([t, h]) => (
            <Link key={h} href={h} className="flex items-center justify-between border-b border-white/[.18] py-5 font-manrope text-[26px] font-semibold tracking-[-0.02em]">
              {t}
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#cfe8da" strokeWidth="2" strokeLinecap="round"><path d="M7 4l6 6-6 6" /></svg>
            </Link>
          ))}
          <div className="mt-auto flex flex-col gap-[10px] pt-7">
            <Link href="/free-audit" className="flex min-h-[52px] items-center justify-center rounded-[26px] bg-white px-[26px] text-[16px] font-semibold text-[#0f1a16]">Free Audit</Link>
            <Link href="/contact" className="flex min-h-[52px] items-center justify-center rounded-[26px] border border-white/55 bg-white/[.14] px-[26px] text-[16px] font-semibold text-white">Get in touch</Link>
          </div>
        </div>
      )}
    </>
  );
}
