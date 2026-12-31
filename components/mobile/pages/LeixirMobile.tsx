import Link from "next/link";
import { backgrounds } from "@/app/leixir/backgrounds";
import AuditReport from "@/app/leixir/AuditReport";
import { Art, Brand, Glyph, Label, Photo, alts, goals, quote, stats, steps } from "@/app/leixir/content";
import HeroHeadlineReveal from "@/components/motion/HeroHeadlineReveal";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
import LeixirFaq from "@/components/mobile/LeixirFaq";
import { MPage } from "@/components/mobile/ui";

const H2 = "m-0 mt-[16px] font-manrope text-[35px] font-medium leading-[37.8px] tracking-[-.047em]";
const H3 = "m-0 font-manrope text-[21.5px] font-medium leading-[25.5px] tracking-[-.038em] text-[#0f1a16]";
const BODY = "m-0 text-[16px] leading-[24px] tracking-[-.023em] text-[#496057]";
const LEAD = "m-0 text-[17.5px] leading-[26.25px] tracking-[-.023em]";

function AuditButton() {
  return (
    <HyClinicsButton href="/free-audit" variant="lilac" className="mt-[26px]" style={{ letterSpacing: "-.026em", padding: "16.7px 23.8px", lineHeight: "19.465px" }}>
      <span className="flex items-center gap-[21px]">Get your free audit <Glyph name="arrow-purple" size={16.8} /></span>
    </HyClinicsButton>
  );
}

export default function LeixirMobile() {
  return (
    <MPage>
      <header className="flex h-[73px] items-center justify-between gap-[10px] bg-white px-[24px] max-[374px]:px-[14px]">
        <Link href="/" aria-label="HyClinics home" className="max-[359px]:[zoom:.82]"><Brand scale={0.589} /></Link>
        <HyClinicsButton href="/free-audit" variant="purple" className="max-[359px]:!px-[9px] max-[359px]:!text-[10.5px]" style={{ fontSize: 11.355, letterSpacing: "-.022em", lineHeight: "17px", minBlockSize: 36, padding: "7.9px 15.3px" }}>
          <span className="flex items-center gap-[12px] whitespace-nowrap max-[359px]:gap-0">Ask for a Free Audit <span className="max-[359px]:hidden"><Glyph name="arrow-white" size={13.5} /></span></span>
        </HyClinicsButton>
      </header>

      <section className="px-[24px] pb-[29px] pt-[54px] text-white" style={{ backgroundImage: backgrounds.hero.mobile }}>
        <Label mobile dot="#9be1f6" className="text-white">Leixir customer program</Label>
        <HeroHeadlineReveal lines={["Be the dentist", "patients find."]} className="m-0 mt-[23px] font-manrope text-[50px] font-medium leading-[51px] tracking-[-.055em] max-[374px]:text-[43px] max-[374px]:leading-[45px]" />
        <p className={`${LEAD} mt-[21px]`}>Get a year of marketing from HyClinics at no extra cost when you meet Leixir’s monthly lab spend requirement.</p>
        <AuditButton />
        <p className="m-0 mt-[18px] text-[13px] leading-[19px] tracking-[-.01em]">Get results in three business days. No obligation.</p>
        <div data-leixir-visual="" className="relative mx-auto mt-[42px] max-w-[329px]">
          <Photo name="dentist" alt={alts.dentist} lazy={false} className="h-[378px] rounded-b-[25px] rounded-t-[164.5px]" crop="left-0 top-[-21.31%] h-[154.65%] w-full" />
          <div data-leixir-search="" aria-label="Search preview: Dentist near me" className="absolute left-1/2 top-[295px] flex h-[50px] w-[270px] max-w-[94%] -translate-x-1/2 items-center gap-[11px] rounded-full bg-white pl-[18px] pr-[8px] text-[#0f1a16] shadow-[0_13px_42px_#0b2b1f21]">
            <Art name="magnifier" size={16.5} />
            <span data-leixir-query="" aria-hidden="true" className="flex-1 text-[14.3px] font-medium tracking-[-.03em]">Dentist near me</span>
            <span data-leixir-pin="" className="flex size-[34px] items-center justify-center rounded-full bg-[#eee8f7]"><Art name="pin-badge" size={17.2} /></span>
          </div>
        </div>
      </section>

      <section className="px-[24px] pb-[50px] pt-[58px]">
        <Label mobile dot="#42aae1" className="text-[#70469b]">Your first 3 months</Label>
        <h2 data-leixir-reveal="" className={`${H2} text-[#3c2666]`}>Where patients look.</h2>
        <p data-leixir-reveal="" className={`${BODY} mt-[15px]`}>HyClinics works toward four goals for your practice.</p>
        <ul className="m-0 mt-[21px] list-none p-0">
          {goals.map((g) => (
            <li data-leixir-reveal="" key={g.t} className="flex gap-[16px] border-t border-[#e0daea] pb-[19px] pt-[20px]">
              <Art name={g.icon} size={23} />
              <div><h3 className={H3}>{g.t}</h3><p className={`${BODY} mt-[5px]`}>{g.d}</p></div>
            </li>
          ))}
        </ul>
        <p data-leixir-reveal="" className="m-0 mt-[4px] text-[13px] leading-[19px] tracking-[-.01em] text-[#496057]">Search rankings and AI recommendations can vary.</p>
        <Photo name="map" alt={alts.map} className="mx-auto mt-[34px] aspect-[342/363] max-w-[480px] rounded-[26px]" crop="left-0 top-[-17.73%] h-[117.73%] w-full" />
      </section>

      <section data-timeline-stage="vertical" className="bg-[#eff6f1] px-[24px] pb-[56px] pt-[57px]">
        <Label mobile dot="#53ab87" className="text-[#29654f]">How it works</Label>
        <h2 data-leixir-reveal="" className={`${H2} text-[#10372c]`}>Your first month with HyClinics.</h2>
        <ol data-timeline-list="" data-leixir-reveal="" className="m-0 mt-[35px] list-none p-0">
          {steps.map(([t, d], i) => (
            <li key={t} className={`relative flex gap-[21px] ${i < steps.length - 1 ? "pb-[28px]" : ""}`}>
              {i < steps.length - 1 && <span data-original-rule="" aria-hidden="true" className="absolute left-[20px] top-[22px] h-full w-px bg-[#bdd4c8]" />}
              <span data-timeline-marker="" className="relative flex size-[41px] flex-none items-center justify-center rounded-full bg-[#1e614c] font-manrope text-[15.5px] font-medium tracking-[-.035em] text-white">0{i + 1}</span>
              <div><h3 className={H3}>{t}</h3><p className={`${BODY} mt-[8px]`}>{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden px-[24px] pb-[58px] pt-[24px] text-white" style={{ backgroundImage: backgrounds.monthly.mobile }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/leixir/watermark.svg" alt="" className="absolute bottom-[24px] right-[7px] h-[217px] w-[299px] max-w-none opacity-[.07]" />
        <div className="relative">
          <Label mobile dot="#69cde7" className="text-[#ace6cb]">Ongoing support</Label>
          <h2 data-leixir-reveal="" className={`${H2} text-white`}>What you get every month.</h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-y-[29px] p-0 py-[36px]">
            {stats.map((s, i) => (
              <li data-leixir-reveal="" key={s.n} className={`whitespace-nowrap ${i % 2 ? "border-l border-white/25 pl-[23px]" : ""}`}>
                <span className={`block font-manrope text-[61px] font-medium leading-[58px] tracking-[-.07em] ${s.c}`}>{s.n}</span>
                <span className="mt-[12px] block text-[16px] leading-[21.6px] tracking-[-.025em]">{s.l[0]}<br />{s.l[1]}</span>
              </li>
            ))}
          </ul>
          <div data-leixir-reveal="" className="flex gap-[14px] border-t border-white/25 pt-[24px]">
            <Art name="report" size={22} />
            <p className="m-0 text-[16px] leading-[24px] tracking-[-.023em] text-[#f3eff9]">We also update treatment pages, write blog posts and track AI recommendations.<br />One monthly report shows how your practice is doing.</p>
          </div>
        </div>
      </section>

      <section className="px-[24px] pb-[56px] pt-[57px]" style={{ backgroundImage: backgrounds.note.mobile }}>
        <Photo name="note" alt={alts.note} className="aspect-[342/245] rounded-[24px]" crop="left-[-3.73%] top-0 h-full w-[107.46%]" />
        <Label mobile dot="#42aae1" className="mt-[32px] text-[#5d3988]">A note from Leixir</Label>
        <blockquote data-leixir-reveal="" className="m-0 mt-[19px] font-manrope text-[26px] font-medium leading-[32px] text-[#3c2666]">{quote}</blockquote>
        <p data-leixir-reveal="" className="m-0 mt-[19px] flex items-center gap-[13px] text-[15px] font-medium leading-[22px] tracking-[-.023em] text-[#5d3988]"><span className="h-px w-[28px] bg-[#8665a7]" />Leixir Dental Laboratory Group</p>
      </section>

      <section className="px-[24px] pb-[51px] pt-[57px]">
        <Label mobile dot="#42aae1" className="text-[#29654f]">FAQs</Label>
        <h2 data-leixir-reveal="" className={`${H2} text-[#3c2666] max-w-[8em]`}>Questions from Leixir practices.</h2>
        <LeixirFaq />
      </section>

      <section className="px-[24px] pb-[55px] pt-[57px]" style={{ backgroundImage: backgrounds.audit.mobile }}>
        <div className="text-white">
          <Label mobile dot="#9be1f6" className="text-white">Free visibility audit</Label>
          <h2 data-leixir-reveal="" className="m-0 mt-[24px] font-manrope text-[43px] font-medium leading-[44.3px] tracking-[-.047em] max-[374px]:text-[38px] max-[374px]:leading-[40px] max-w-[8em]">How do patients find you today?</h2>
          <p data-leixir-reveal="" className={`${LEAD} mt-[24px]`}>See how your practice appears on Google Search, Google Maps, ChatGPT and Gemini. Get your results in three business days, with no obligation. You can then book a 30-minute call with us to discuss your results and what’s next for your practice.</p>
          <div data-leixir-reveal=""><AuditButton /></div>
        </div>
        <AuditReport className="mt-[44px] rounded-[25px] px-[24px] py-[30px] shadow-[0_13px_42px_#0b2b1f17]" />
      </section>

      <footer className="flex h-[115px] items-center justify-between bg-[#10372c] px-[24px] text-white">
        <Brand white scale={0.598} />
        <a data-leixir-reveal="" href="#top" className="flex min-h-[44px] items-center gap-[6px] text-[14px] font-medium leading-[21px] tracking-[-.02em]">Back to top <Glyph name="back-to-top" /></a>
      </footer>
    </MPage>
  );
}
