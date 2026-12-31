import LeixirMotion from "@/components/motion/LeixirMotion";
import type { Metadata } from "next";
import Link from "next/link";
import LeixirMobile from "@/components/mobile/pages/LeixirMobile";
import HeroHeadlineReveal from "@/components/motion/HeroHeadlineReveal";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
import AuditReport from "./AuditReport";
import { backgrounds } from "./backgrounds";
import { Art, Brand, Glyph, Label, Photo, alts, faqs, goals, quote, stats, steps } from "./content";

export const metadata: Metadata = {
  title: "Leixir × HyClinics | Be the dentist patients find",
  description: "A year of HyClinics marketing at no extra cost for Leixir customers who meet the monthly lab spend requirement.",
};

const WRAP = "relative mx-auto w-full max-w-[1441px] px-[96px]";
const H2 = "font-manrope text-[61.5px] font-medium leading-[66px] tracking-[-.047em]";
const BODY = "text-[17px] tracking-[-.023em] text-[#496057]";
const navLink = "underline-offset-[6px] hover:underline";

function AuditButton({ tight = false }: { tight?: boolean }) {
  return (
    <HyClinicsButton href="/free-audit" variant="lilac" style={{ fontSize: 17, letterSpacing: tight ? "-.026em" : undefined, lineHeight: "22px", padding: "19px 27px" }}>
      <span className="flex items-center gap-[24px]">Get your free audit <Glyph name="arrow-purple" /></span>
    </HyClinicsButton>
  );
}

function LeixirDesktop() {
  return (
    <div className="w-full bg-white font-inter text-[#0f1a16]">
      <header className="bg-white">
        <div className={`${WRAP} flex h-[96px] items-center justify-between`}>
          <Link href="/" aria-label="HyClinics home"><Brand /></Link>
          <nav className="flex items-center gap-[40px] text-[16px] font-medium leading-[24px] tracking-[-.022em]" aria-label="Main">
            <a href="#program" className={navLink}>The program</a>
            <a href="#how" className={navLink}>How it works</a>
            <a href="#faqs" className={navLink}>FAQs</a>
            <HyClinicsButton href="/free-audit" variant="purple" className="ml-[7px]" style={{ fontSize: 16, letterSpacing: "-.022em", lineHeight: "24px", padding: "11.5px 22px" }}>
              <span className="flex items-center gap-[18px]">Ask for a Free Audit <Glyph name="arrow-white" /></span>
            </HyClinicsButton>
          </nav>
        </div>
      </header>

      <section style={{ backgroundImage: backgrounds.hero.desktop }}>
        <div className={`${WRAP} flex h-[798px] items-center justify-between text-white`}>
          <div className="w-[674px]">
            <Label dot="#9be1f6" className="text-white">Leixir customer program</Label>
            <HeroHeadlineReveal lines={["Be the dentist", "patients find."]} className="mt-[32px] whitespace-nowrap font-manrope text-[98.6px] font-medium leading-[100.4px]" />
            <p className="mt-[28px] w-[563px] text-[21px] leading-[31.7px]">Get a year of marketing from HyClinics at no extra cost when you meet Leixir’s monthly lab spend requirement.</p>
            <div className="mt-[39px] flex items-center gap-[29px]">
              <AuditButton />
              <Link href="/book-a-call" className="flex items-center gap-[10px] text-[17px] font-medium leading-[22px] underline-offset-[6px] hover:underline">Request a 30-minute call <Glyph name="external-white" /></Link>
            </div>
            <p className="mt-[20px] text-[15px] leading-[22px]">Get results in three business days. No obligation.</p>
          </div>
          <div data-leixir-visual="" className="relative h-[616px] w-[524px] shrink-0">
            <Photo name="dentist" alt={alts.dentist} lazy={false} className="h-full rounded-b-[40px] rounded-t-[240px]" crop="left-0 top-[-20.46%] h-[151.15%] w-full" />
            <div data-leixir-search="" aria-label="Search preview: Dentist near me" className="absolute left-[77px] top-[496px] flex h-[70px] w-[377px] items-center gap-[16px] rounded-full bg-white pl-[26px] pr-[11px] text-[#0f1a16] shadow-[0_13px_42px_#0b2b1f21]">
              <Art name="magnifier" size={23} />
              <span data-leixir-query="" aria-hidden="true" className="flex-1 text-[20px] font-medium leading-[30px] tracking-[-.03em]">Dentist near me</span>
              <span data-leixir-pin="" className="flex size-[48px] items-center justify-center rounded-full bg-[#eee8f7]"><Art name="pin-badge" size={24} /></span>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className={`${WRAP} flex min-h-[724px] items-center justify-between`}>
        <Photo name="map" alt={alts.map} className="h-[566px] w-[543px] shrink-0 rounded-[36px]" crop="left-0 top-[-19.88%] h-[119.88%] w-full" />
        <div className="w-[614px]">
          <Label dot="#42aae1" className="text-[#70469b]">Your first 3 months</Label>
          <h2 data-leixir-reveal="" className="mb-0 mt-[17px] font-manrope text-[57.6px] font-medium leading-[62px] text-[#3c2666]">Where patients look.</h2>
          <p data-leixir-reveal="" className="mt-[15px] text-[18px] leading-[27px] text-[#496057]">HyClinics works toward four goals for your practice.</p>
          <ul className="mt-[25px]">
            {goals.map((g) => (
              <li data-leixir-reveal="" key={g.t} className="flex gap-[21px] border-t border-[#e0daea] pb-[17px] pt-[18px]">
                <Art name={g.icon} size={27} />
                <div>
                  <h3 className="font-manrope text-[24px] font-medium leading-[28px] tracking-[-.038em]">{g.t}</h3>
                  <p className={`mt-[5px] leading-[24.65px] ${BODY}`}>{g.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p data-leixir-reveal="" className="mt-[4px] text-[15px] leading-[22px] tracking-[-.01em] text-[#496057]">Search rankings and AI recommendations can vary.</p>
        </div>
      </section>

      <div data-scroll-story="">
        <section id="how" data-timeline-stage="horizontal" className="bg-[#eff6f1]">
          <div className={`${WRAP} flex min-h-[498px] flex-col justify-center`}>
            <Label dot="#53ab87" className="text-[#29654f]">How it works</Label>
            <h2 data-leixir-reveal="" className={`mt-[20px] text-[#10372c] ${H2}`}>Your first month with HyClinics.</h2>
            <ol data-timeline-list="" data-leixir-reveal="" className="relative mt-[50px] flex justify-between">
              <span data-original-rule="" className="absolute left-[21px] top-[22px] h-px w-[966px] bg-[#bdd4c8]" aria-hidden />
              {steps.map(([t, d], i) => (
                <li key={t} className="relative w-[283px]">
                  <span data-timeline-marker="" className="flex size-[45px] items-center justify-center rounded-full bg-[#1e614c] font-manrope text-[17px] font-medium tracking-[-.035em] text-white">0{i + 1}</span>
                  <h3 className="mt-[23px] font-manrope text-[26px] font-medium leading-[30.4px] tracking-[-.038em]">{t}</h3>
                  <p className={`mt-[10px] leading-[25.5px] ${BODY}`}>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <section className="relative overflow-hidden text-white" style={{ backgroundImage: backgrounds.monthly.desktop }}>
        <div className={`${WRAP} h-[564px] pt-[91px]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/leixir/watermark.svg" alt="" className="absolute left-[773px] top-[84px] h-[417px] w-[575px] max-w-none opacity-[.07]" />
          <div className="relative">
            <Label dot="#69cde7" className="text-[#ace6cb]">Ongoing support</Label>
            <h2 data-leixir-reveal="" className={`mt-[20px] ${H2}`}>What you get every month.</h2>
            <ul className="mt-[48px] grid grid-cols-4">
              {stats.map((s, i) => (
                <li data-leixir-reveal="" key={s.n} className={`flex items-center gap-[22px] whitespace-nowrap ${i ? "border-l border-white/25 pl-[33px]" : ""}`}>
                  <span className={`font-manrope text-[87px] font-medium leading-[83px] tracking-[-.07em] ${s.c}`}>{s.n}</span>
                  <span className="text-[19px] leading-[25.6px] tracking-[-.025em]">{s.l[0]}<br />{s.l[1]}</span>
                </li>
              ))}
            </ul>
            <div data-leixir-reveal="" className="mt-[38px] flex gap-[22px] border-t border-white/25 pt-[29px]">
              <Art name="report" size={27} />
              <p className="text-[18px] leading-[27px] tracking-[-.023em] text-[#f3eff9]">We also update treatment pages, write blog posts and track AI recommendations.<br />One monthly report shows how your practice is doing.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundImage: backgrounds.note.desktop }}>
        <div className={`${WRAP} flex h-[537px] items-center justify-between`}>
          <Photo name="note" alt={alts.note} className="h-[398px] w-[549px] shrink-0 rounded-[33px]" crop="left-[-4.37%] top-0 h-full w-[108.74%]" />
          <div className="w-[612px]">
            <Label dot="#42aae1" className="text-[#5d3988]">A note from Leixir</Label>
            <blockquote data-leixir-reveal="" className="mt-[25px] font-manrope text-[37px] font-medium leading-[45.5px] text-[#3c2666]">{quote}</blockquote>
            <p data-leixir-reveal="" className="mt-[25px] flex items-center gap-[13px] text-[17px] font-medium leading-[26px] tracking-[-.023em] text-[#5d3988]"><span className="h-px w-[28px] bg-[#8665a7]" />Leixir Dental Laboratory Group</p>
          </div>
        </div>
      </section>

      <section id="faqs" className={`${WRAP} flex min-h-[740px] items-start justify-between py-[84px]`}>
        <div className="w-[462px] pt-[9px]">
          <Label dot="#42aae1" className="text-[#29654f]">FAQs</Label>
          <h2 data-leixir-reveal="" className="mt-[20px] font-manrope text-[58.3px] font-medium leading-[62px] tracking-[-.047em] text-[#3c2666] max-w-[8em]">Questions from Leixir practices.</h2>
        </div>
        <div className="w-[693px]">
          {faqs.map(({ q, a }) => (
            <div data-leixir-reveal="" key={q} className="border-t border-[#d7e3dc] pb-[19px] pt-[21px]">
              <h3 className="font-manrope text-[24px] font-medium leading-[30px] tracking-[-.035em] text-[#10372c]">{q}</h3>
              <p className={`mt-[10px] w-[683px] leading-[24.65px] ${BODY}`}>{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ backgroundImage: backgrounds.audit.desktop }}>
        <div className={`${WRAP} flex min-h-[662px] items-center justify-between py-[77px]`}>
          <div className="w-[630px] text-white">
            <Label dot="#9be1f6" className="text-white">Free visibility audit</Label>
            <h2 data-leixir-reveal="" className="mt-[24px] font-manrope text-[81.4px] font-medium leading-[84px] tracking-[-.047em] max-w-[8em]">How do patients find you today?</h2>
            <p data-leixir-reveal="" className="mb-[35px] mt-[24px] w-[540px] text-[20px] leading-[30.2px] tracking-[-.026em]">See how your practice appears on Google Search, Google Maps, ChatGPT and Gemini. Get your results in three business days, with no obligation. You can then book a 30-minute call with us to discuss your results and what’s next for your practice.</p>
            <div data-leixir-reveal=""><AuditButton tight /></div>
          </div>
          <AuditReport className="w-[512px] shrink-0 rounded-[34px] px-[37px] py-[35px] shadow-[0_13px_42px_#0b2b1f17]" />
        </div>
      </section>

      <footer className="bg-[#10372c] text-white">
        <div className={`${WRAP} flex h-[158px] items-center justify-between`}>
          <div data-leixir-reveal=""><Brand white /></div>
          <Link data-leixir-reveal="" href="/free-audit" className="group flex items-center gap-[18px]">
            <span>
              <span className="block text-[14px] leading-[20px] tracking-[-.012em] text-[#bad2c6]">Request your audit</span>
              <span className="mt-[3px] block text-[17px] font-medium leading-[26px] tracking-[-.023em] underline-offset-[4px] group-hover:underline">hyclinics.com/audit</span>
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/leixir/audit-qr.svg" alt="QR code that opens the free audit page" className="size-[91px]" />
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default function LeixirPage() {
  return (
    <LeixirMotion>
      <div className="hidden lg:block"><LeixirDesktop /></div>
      <LeixirMobile />
    </LeixirMotion>
  );
}
