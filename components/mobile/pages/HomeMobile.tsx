import Link from "next/link";
import Image from "next/image";
import MobileNav from "@/components/mobile/MobileNav";
import FlowingHeroGradient from "@/components/motion/FlowingHeroGradient";
import HeroHeadlineReveal from "@/components/motion/HeroHeadlineReveal";
import RevealText from "@/components/motion/RevealText";
import ContactForm from "@/components/ContactForm";
import { HomeFaq } from "@/components/mobile/HomeInteractive";
import { MBtn, MPage, MobileFooter } from "@/components/mobile/ui";
import { BusinessProfileScreen, DentalSeoScreen, WebsiteScreen } from "@/components/ServiceScreens";

// Layout follows the Figma export "mobile: homepage" (440px wide). By the designer's note, three parts differ from it:
// "Top influences" scrolls sideways, "What we deliver" and "Why it works" keep the earlier layout.

const EYEBROW = "m-0 text-[15px] font-bold uppercase leading-[16px]";
const H2 = "m-0 font-manrope text-[20px] font-medium leading-[23px]";

const radial = (viewBox: string, matrix: string) =>
  `url("data:image/svg+xml;utf8,<svg viewBox='${viewBox}' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='3000' width='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='1' gradientTransform='matrix(${matrix})'><stop stop-color='rgb(51,120,92)' offset='0.02'/><stop stop-color='rgb(87,147,111)' offset='0.43'/><stop stop-color='rgb(119,180,164)' offset='0.77'/><stop stop-color='rgb(158,199,188)' offset='0.88'/><stop stop-color='rgb(196,217,212)' offset='0.99'/></radialGradient></defs></svg>")`;
const MONTH_BG = radial("0 0 400 1134", "272.066 505.263 -95.143 709.124 181.508 816.087");
const DIFFERENCE_BG = radial("0 1319 440 825", "231.807 1111.665 -208.679 1439.759 182.716 549.873");

const INFLUENCES = [
  { title: "Google Search", text: "Patients may compare nearby clinics and read reviews before choosing a dentist.", src: "/assets/a3d7a809f3d4427b.png", w: 251, h: 319, x: 0, y: 73 },
  { title: "AI Tools", text: "Patients may ask tools like ChatGPT to recommend a dental clinic nearby.", src: "/assets/a92462301e62f976.png", w: 360, h: 289, x: 63, y: 60 },
  { title: "Google Maps", text: "Families may look for a nearby pediatric dentist and check how to get there.", src: "/assets/1119ce6946416e39.png", w: 251, h: 261, x: 0, y: 42 },
  { title: "Social Media", text: "Patients may browse cosmetic dentistry posts to see treatment results.", src: "/assets/11920c6148107820.png", w: 277, h: 231, x: 13, y: 46 },
];

const MONTH_ONE = [
  ["Visibility audit", "See how you compare locally."],
  ["Google Business Profile", "Updated with services and photos."],
  ["Directory Listings", "Consistent details across directories."],
  ["Website development", "Built or optimised for Google and AI."],
  ["Social media", "Your first set of posts go live."],
  ["Initial Report", "See where you stand today."],
];
const EVERY_MONTH = [
  ["Google Business Profile", "4 posts + fresh photos."],
  ["Website content", "Updated treatment pages + blogs."],
  ["Website Performance", "Speed checks and fixes."],
  ["Local SEO", "5 new backlinks a month."],
  ["AI visibility", "AI recommendations tracked."],
  ["Social media", "10 posts + 2 videos."],
];

const SERVICES = [
  { title: "Dental SEO", href: "/services/dental-seo", text: "Help nearby patients find your practice on Google when they search for the treatments you offer.", items: ["Local keyword research", "Treatment page optimization", "Technical SEO checks"], Screen: DentalSeoScreen },
  { title: "Google Business Profile Management", href: "/services/google-business-profile-management", text: "Make it easy for patients to find, contact and visit your practice through Google Search and Google Maps.", items: ["Profile setup and optimization", "4 Google posts per month", "Fresh practice photos"], Screen: BusinessProfileScreen },
  { title: "Website Design & Development", href: "/services/website-design-development", text: "We build or improve your website so patients can explore treatments and book appointments with ease.", items: ["Mobile-friendly design", "Treatment and contact pages", "Appointment booking and inquiries"], Screen: WebsiteScreen },
];

const COMPARISON = [
  ["Google Maps and Search Optimization", "Often extra", "Limited"],
  ["Google Business Profile Optimization", "Extra cost", "Rarely updated"],
  ["AI Search Visibility", "Select agencies", "Select tools"],
  ["Website Development & Optimization", "Often extra", "DIY or templates"],
  ["Website & competitor analysis", "Extra cost", "Automated reports"],
  ["Social Media", "Extra cost", "DIY or templates"],
  ["Blogs & Treatment Pages", "Extra cost", "DIY or templates"],
  ["Monthly Performance Reports", "Package-based", "Automated dashboards"],
  ["AI Content with Human Reviews", "Varies", "User-managed"],
];

function Arrow({ d = "M2 6.5h9M7 2.5l4 4-4 4", size = 16, weight = 1.3 }: { d?: string; size?: number; weight?: number }) {
  return <svg width={size} height={size} viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
}
function Spark({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="#255948" aria-hidden="true"><path d="M8 0c.9 4.6 3.4 7.1 8 8-4.6.9-7.1 3.4-8 8-.9-4.6-3.4-7.1-8-8 4.6-.9 7.1-3.4 8-8z" /></svg>;
}

function Checks({ items, dark = false }: { items: string[][]; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-[24px]">
      {items.map(([t, d]) => (
        <div key={t} className="flex h-[42px] gap-[10px]">
          <span className={`mt-[3px] flex size-6 flex-none items-center justify-center rounded-full ${dark ? "bg-white text-[#063f35]" : "bg-[#e2eee6] text-[#255948]"}`}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M1.5 6.200l2.9 2.8 6-6" /></svg>
          </span>
          <div>
            <div className={`text-[16px] font-medium leading-[22px] ${dark ? "text-white" : "text-[#0f1a16]"}`}>{t}</div>
            <div className={`text-[14px] leading-[20px] ${dark ? "text-[#d8e7df]" : "text-[#455a50]"}`}>{d}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AskWindow({ tab, icon, sub, label, lead, query, action, children }: { tab: string; icon: React.ReactNode; sub: string; label: string; lead: React.ReactNode; query: string; action: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="min-h-[404px] overflow-hidden rounded-[17px] border border-[#d8e7df] bg-[#fdfefd] shadow-[0_10px_24px_rgba(24,64,46,.10)]">
      <div className="flex h-[40px] items-end justify-between border-b border-[#dce7e0] bg-[#e0ebe5] pl-[15px] pr-[16px]">
        <span className="flex h-[29px] items-center rounded-t-[7px] bg-[#f8faf9] px-[15px] text-[12px] text-[#31473c]">{tab}</span>
        <svg width="36" height="12" viewBox="0 0 36 12" fill="none" stroke="#51675c" strokeWidth="1" className="mb-[8px]" aria-hidden="true"><path d="M1 6.500h5M13 2h8v8h-8zM29 3.500l5 5M34 3.500l-5 5" /></svg>
      </div>
      <div className="px-[26px] pb-[26px] pt-[26px] max-[399px]:px-[18px]">
        <div className="flex items-center gap-[12px]">
          <span className="flex size-[38px] items-center justify-center rounded-[8px] bg-[#e9f2ec] text-[17px] font-bold text-[#255948]">{icon}</span>
          <div>
            <div className="font-manrope text-[15px] font-bold leading-[20px] text-[#182a22]">{tab}</div>
            <div className="text-[11px] leading-[16px] text-[#51675c]">{sub}</div>
          </div>
        </div>
        <div className="mt-[18px] text-[10px] font-bold uppercase leading-[13px] text-[#255948]">{label}</div>
        <div className="mt-[6px] flex min-h-[45px] items-center rounded-[9px] border border-[#78a88e] bg-[#e0f0e6] py-[6px] pl-[14px] pr-[12px] max-[399px]:pl-[10px] max-[399px]:pr-[7px]">
          <span className="flex w-[30px] flex-none text-[#255948]">{lead}</span>
          <span className="min-w-0 flex-1 pr-[6px] text-[13px] font-bold leading-[16px] tracking-[-0.01em] text-[#182a22] max-[399px]:text-[12px]">{query}</span>
          <span className="flex size-[30px] flex-none items-center justify-center rounded-[7px] bg-[#255948] text-white">{action}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function HomeMobile() {
  return (
    <MPage>
      <section className="relative flex min-h-[501px] flex-col items-center overflow-hidden px-5 pb-[69px] pt-[103px] text-center text-white">
        <FlowingHeroGradient><Image src="/assets/7cbe2129612ea5a0.png" alt="" fill preload sizes="1152px" className="object-cover" /></FlowingHeroGradient>
        <MobileNav />
        <p className="relative m-0 flex h-[21px] items-center rounded-full border border-white/20 bg-[#0f1a16]/55 px-[7px] text-[10px] font-medium uppercase">Your one-stop dental marketing partner</p>
        <HeroHeadlineReveal lines={["Good care deserves", "to be known."]} className="relative m-0 mt-[29px] font-manrope text-[36px] font-medium leading-[41px]" />
        <p className="relative m-0 mt-[28px] max-w-[330px] text-[15px] leading-[17px]">We help nearby patients find and choose your practice on Google Search, Maps and AI.</p>
        <Link href="/free-audit" className="relative mt-[29px] flex h-[50px] w-full max-w-[310px] items-center justify-between rounded-[25px] bg-[#0f1a16]/30 pl-[24px] pr-[7px]">
          <span className="text-[14px]">yourpractice.co.us</span>
          <span className="flex h-[40px] w-[94px] items-center justify-center rounded-[20px] bg-white text-[12px] font-medium text-[#0f1a16]">Free Audit</span>
        </Link>
        <p className="relative m-0 mt-[27px] max-w-[300px] text-[13px] leading-[15px]">Get your free online visibility report within three business days. No obligation.</p>
      </section>

      <section className="bg-[linear-gradient(0deg,#33785c_1.7%,#57936f_22.6%,#c4d9d4_43.3%,#fff_83.1%)] pb-[60px] pt-[31px]">
        <div className="px-5">
          <p className={`${EYEBROW} text-[#5eaf8e]`}>How patients choose</p>
          <RevealText text="Finding a dentist close to home often starts with Google and AI." className={`${H2} mt-[18px] text-[#0f1a16]`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hyclinics/local-visibility.svg" alt="Practice at the centre of a 3 and 5 mile radius" loading="lazy" className="mx-auto mt-[44px] block h-auto w-full max-w-[400px]" />
          <p className="m-0 mt-[35px] text-center font-manrope text-[20px] font-medium capitalize leading-[24px] tracking-[0.02em] text-[#33785c] max-[439px]:text-[18px] max-[389px]:text-[16px]">We focus on the 3-5 miles around you.</p>
        </div>
        <div className="mx-[11.36%] mt-[42px] overflow-hidden rounded-[27px] border border-[#d8e7df] bg-[#90b8a4] bg-[radial-gradient(ellipse_48%_62%_at_46%_52%,#428167_0%,#6b9c88_50%,#98bdac_100%)] pb-[26px]">
          <RevealText as="h3" once text="Top influences when patients choose a new doctor." className="m-0 px-[37px] pt-[29px] max-[399px]:px-[20px] font-manrope text-[18px] font-medium leading-[21px] text-[#063f35]" />
          <div tabIndex={0} role="region" aria-label="Top influences, scroll sideways" className="mt-[26px] flex snap-x snap-mandatory scroll-px-[37px] gap-[13px] overflow-x-auto px-[37px] pb-[4px] max-[399px]:scroll-px-[20px] max-[399px]:px-[20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {INFLUENCES.map((c) => (
              <div key={c.title} className="w-[269px] max-w-[calc(100%+17px)] max-[399px]:max-w-[calc(100%-6px)] flex-none snap-start rounded-[17px] border border-[#e7efe9] bg-white p-[8px] pb-[14px]">
                <div className="relative h-[167px] overflow-hidden rounded-[10px]">
                  <div className="absolute" style={{ width: c.w, height: c.h, left: -c.x, top: -c.y }}>
                    <Image src={c.src} alt="" fill sizes={`${c.w}px`} className="object-fill" />
                  </div>
                </div>
                <h4 className="m-0 mt-[14px] px-[6px] font-manrope text-[18px] font-bold leading-[24px] tracking-[-0.02em] text-[#0f1a16]">{c.title}</h4>
                <p className="m-0 mt-[8px] px-[6px] text-[13px] leading-[20px] text-[#455a50]">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="-mt-px bg-[linear-gradient(180deg,#33785c_2%,#57936f_24.2%,#77b4a4_48.6%,#c4d9d4_61.2%,#fff_97.1%)] px-5 pb-[56px] pt-[22px]">
        <p className={`${EYEBROW} text-[#c1d5cc]`}>What your patients are asking</p>
        <RevealText text="The questions are simple. Finding your practice should be just as easy." className={`${H2} mt-[18px] text-white`} />
        <div className="mt-[33px] flex flex-col gap-[31px]">
          <AskWindow tab="Google Search" icon="G" sub="Search and Maps" label="Search" query="Who is the best orthodontist near me?" action={<Arrow />}
            lead={<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className="ml-[2px]" aria-hidden="true"><circle cx="9.5" cy="7" r="4.3" /><path d="M6.3 10.200L4 12.5" /></svg>}>
            <div className="mt-[18px] text-[10px] font-bold uppercase leading-[13px] text-[#3d6452]">Suggested searches</div>
            <div className="mt-[3px] text-[10px] leading-[20px] text-[#31473c]">Best dentist for root canal in Monroeville?<br />Pediatric dentist open today in Oldsmar?</div>
            <div className="mt-[15px] h-[98px] rounded-[9px] border border-[#e2ebe4] bg-[#f2f6f3] px-[15px] pt-[13px]">
              <div className="text-[11px] font-bold uppercase leading-[14px] text-[#3d6452]">Clinic near me</div>
              <div className="mt-[4px] font-manrope text-[16px] font-bold leading-[22px] text-[#182a22]">Your Clinic</div>
              <div className="mt-[9px] text-[11px] leading-[14px] text-[#51675c]">4.8 ★ (212) · Open now</div>
            </div>
          </AskWindow>
          <AskWindow tab="AI Assistant" icon={<Spark size={15} />} sub="ChatGPT · Gemini · Perplexity" label="Ask a question" query="Which dental clinic is best nearby?" lead={<Spark size={17} />} action={<Arrow d="M6.5 11V2M2.5 6l4-4 4 4" />}>
            <div className="-mr-[6px] mt-[63px] max-[399px]:mr-0 max-[399px]:mt-[24px] min-h-[126px] rounded-[9px] border border-[#e2ebe4] bg-[#f2f6f3] px-[15px] pb-[10px] pt-[13px]">
              <div className="text-[11px] font-bold uppercase leading-[14px] text-[#3d6452]">Expected answer</div>
              <div className="mt-[5px] text-[13px] leading-[20px] text-[#182a22]">Your Clinic is a strong option, with board-certified specialists and a 4.8-star rating from 212 patients.</div>
              <div className="mt-[6px] text-[11px] leading-[17px] text-[#51675c]">Drawn from your website, Google profile, and blog: the content we build.</div>
            </div>
          </AskWindow>
        </div>
      </section>

<section style={{ background: "#f3f8f5", padding: "56px 20px" }}><div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#2f7a5c" }}>What we work to deliver in 3 months</div><RevealText text="A stronger online presence wherever patients search and scroll." style={{ margin: "12px 0 0", fontFamily: "var(--font-manrope)", fontWeight: "600", letterSpacing: "-.03em", fontSize: "30px", lineHeight: "1.12", color: "#0f1a16" }} /><div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "12px", marginTop: "24px" }}><div style={{ background: "#fff", border: "1px solid #d5e5db", borderRadius: "18px", padding: "16px", minHeight: "104px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "17px", lineHeight: "1.2" }}>Top 3 on Google Maps</div><div style={{ fontSize: "12px", color: "#2f7a5c", fontWeight: "600" }}>Visibility goal</div></div><div style={{ background: "#fff", border: "1px solid #d5e5db", borderRadius: "18px", padding: "16px", minHeight: "104px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "17px", lineHeight: "1.2" }}>Page 1 on Google Search</div><div style={{ fontSize: "12px", color: "#2f7a5c", fontWeight: "600" }}>Visibility goal</div></div><div style={{ background: "#fff", border: "1px solid #d5e5db", borderRadius: "18px", padding: "16px", minHeight: "104px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "17px", lineHeight: "1.2" }}>Recommended by AI Platforms</div><div style={{ fontSize: "12px", color: "#2f7a5c", fontWeight: "600" }}>Visibility goal</div></div><div style={{ background: "#fff", border: "1px solid #d5e5db", borderRadius: "18px", padding: "16px", minHeight: "104px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "17px", lineHeight: "1.2" }}>A Consistent Brand on Social</div><div style={{ fontSize: "12px", color: "#2f7a5c", fontWeight: "600" }}>Visibility goal</div></div></div></section>

      <section className="bg-white px-5 pb-[84px] pt-[53px]">
        <p className={`${EYEBROW} text-[#5eaf8e]`}>How we work</p>
        <RevealText text="Your first three months and beyond." className={`${H2} mt-[27px] text-[#0f1a16]`} />
        <p className="m-0 mt-[49px] text-[15px] leading-[23px] text-[#455a50]">See what we build in month one, the visibility goals we work toward, and what we manage each month.</p>
        <div className="mt-[47px] rounded-[27px] border border-[#e4ebe5] bg-[length:100%_100%] px-[10px] pb-[13px] pt-[43px]" style={{ backgroundImage: MONTH_BG }}>
          <div className="px-[31px]">
            <p className={`${EYEBROW} text-[16px] text-[#063f35]`}>Month 1</p>
            <RevealText as="h3" once text="We start by getting every detail of your online presence right." className="m-0 mt-[14px] max-w-[305px] font-manrope text-[18px] font-medium leading-[21px] text-white" />
            <div className="mt-[49px]"><Checks items={MONTH_ONE} dark /></div>
          </div>
          <div className="mt-[26px] rounded-[20px] border border-[#d8e7df] bg-white px-[31px] pb-[37px] pt-[33px]">
            <p className={`${EYEBROW} text-[16px] text-[#5eaf8e]`}>Every month thereafter</p>
            <RevealText as="h3" once text="Keep your practice easy to find and hard to overlook." className="m-0 mt-[14px] max-w-[305px] font-manrope text-[18px] font-medium leading-[21px] text-[#0f1a16]" />
            <div className="mt-[49px]"><Checks items={EVERY_MONTH} /></div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-[56px]">
        <p className={`${EYEBROW} text-[#5eaf8e]`}>Services</p>
        <h2 className={`${H2} mt-[41px] text-[#0f1a16]`}>How HyClinics helps dental practices.</h2>
        <p className="m-0 mt-[35px] max-w-[345px] text-[15px] leading-[28px] text-[#455a50]">We help dental practices improve their online visibility, attract more patients, and grow their business.</p>
        {SERVICES.map(({ title, href, text, items, Screen }, i) => (
          <article key={href} className={i ? "mt-[57px]" : "mt-[25px]"}>
            <div className="relative pl-[40px]">
              <span className="absolute left-0 top-[5px] text-[14px] font-bold leading-[16px] text-[#276749]">0{i + 1}</span>
              <h3 className="m-0 -mr-[10px] text-[20px] font-bold leading-[28px] text-[#0f1a16]">{title}</h3>
              <p className="m-0 mt-[24px] max-w-[318px] text-[17px] leading-[28px] text-[#455a50]">{text}</p>
              <h4 className="m-0 mt-[31px] text-[15px] font-bold leading-[20px] text-[#0f1a16]">What&apos;s included</h4>
              <ul className="m-0 mt-[10px] list-none p-0">
                {items.map((t) => (
                  <li key={t} className="relative pl-[20px] text-[15px] leading-[40px] text-[#455a50] before:absolute before:left-[7px] before:top-[18px] before:size-[5px] before:rounded-full before:bg-[#455a50]">{t}</li>
                ))}
              </ul>
              <Link href={href} className="mt-[11px] inline-flex h-[44px] items-center gap-[6px] text-[20px] font-bold tracking-[-0.01em] text-[#276749]">Explore service <Arrow size={17} weight={1.9} /></Link>
            </div>
            {/* The 755x537 desktop mockup, scaled to the design's 360x256. */}
            <div inert aria-hidden="true" className="relative mx-auto mt-[10px] h-[256px] w-[360px] overflow-hidden max-[399px]:h-[227px] max-[399px]:w-[319px] max-[358px]:h-[199px] max-[358px]:w-[280px]">
              <div className="absolute left-0 top-0 h-[537px] w-[755px] origin-top-left scale-[.4768] max-[399px]:scale-[.4225] max-[358px]:scale-[.3709]"><Screen /></div>
            </div>
          </article>
        ))}
        <div className="mt-[32px]"><MBtn href="/services" kind="outline" full>See all 7 services</MBtn></div>
      </section>

<section style={{ background: "linear-gradient(180deg,#2f6a52,#173529)", padding: "56px 20px" }}><div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#cfe8da" }}>Why it works</div><RevealText text="Deep-tech AI. Real marketing expertise. Your approval." style={{ margin: "12px 0 0", fontFamily: "var(--font-manrope)", fontWeight: "600", letterSpacing: "-.03em", fontSize: "30px", lineHeight: "1.12", color: "#fff" }} /><p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.55", color: "#dcebe3" }}>Our AI does the heavy lifting. Our marketing experts shape it into work that sounds like your practice. You give the final go-ahead.</p>
<div style={{ position: "relative", marginTop: "24px", aspectRatio: "320 / 163", borderRadius: "12px", overflow: "hidden", border: "1px solid #d8e7df" }}>
<Image src="/assets/ead42df52bed6498.png" alt="A dental professional talking with a patient" fill sizes="(min-width: 680px) 640px, 100vw" style={{ objectFit: "cover", objectPosition: "50% 54%" }} />
</div><div style={{ marginTop: "22px" }}><div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.2)" }}><div style={{ flex: "none", width: "40px", height: "40px", borderRadius: "20px", background: "rgba(255,255,255,.14)", color: "#fff", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>01</div><div><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "19px", color: "#fff" }}>The brief</div><p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#dcebe3" }}>We learn about your practice, your goals and how you show up online today.</p></div></div><div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.2)" }}><div style={{ flex: "none", width: "40px", height: "40px", borderRadius: "20px", background: "rgba(255,255,255,.14)", color: "#fff", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>02</div><div><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "19px", color: "#fff" }}>The plan</div><p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#dcebe3" }}>Our AI and marketing team build a strategy around your services, patients and growth goals.</p></div></div><div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.2)" }}><div style={{ flex: "none", width: "40px", height: "40px", borderRadius: "20px", background: "rgba(255,255,255,.14)", color: "#fff", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>03</div><div><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "19px", color: "#fff" }}>The check</div><p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#dcebe3" }}>Our experts refine every piece of content and every campaign.</p></div></div><div style={{ display: "flex", gap: "16px", padding: "18px 0", borderTop: "1px solid rgba(255,255,255,.2)" }}><div style={{ flex: "none", width: "40px", height: "40px", borderRadius: "20px", background: "rgba(255,255,255,.14)", color: "#fff", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>04</div><div><div style={{ fontFamily: "var(--font-manrope)", fontWeight: "700", fontSize: "19px", color: "#fff" }}>Your call</div><p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#dcebe3" }}>You approve, it publishes.</p></div></div></div></section>

      <section className="bg-[#c4d9d4] bg-[length:100%_100%] pb-[60px] pt-[73px] text-white" style={{ backgroundImage: DIFFERENCE_BG }}>
        <div className="px-10">
          <p className={`${EYEBROW} text-[#c1d5cc]`}>The HyClinics difference</p>
          <RevealText text="Why practices choose HyClinics." className={`${H2} mt-[32px]`} />
          <p className="m-0 max-w-[357px] mt-[33px] text-[15px] leading-[26px] text-[#edf4ee]">From the treatments you offer to the people behind them, we make your online presence shine through and feel unmistakably yours.</p>
        </div>
        <div tabIndex={0} role="region" aria-label="Comparison table, scroll sideways" className="mx-10 mt-[42px] overflow-x-auto rounded-l-[16px] border-l border-[#d8e7df] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-[733px] table-fixed border-separate border-spacing-0 text-left text-[11.3px] leading-[16px] text-[#0f1a16] [&_td]:h-[41.5px] [&_td]:border-b [&_td]:border-[#e4ebe6] [&_td]:px-[14px] [&_th]:h-[52px] [&_th]:border-b [&_th]:border-t [&_th]:border-[#d8e7df] [&_th]:px-[14px] [&_th]:font-normal">
            <colgroup><col className="w-[332px] max-[399px]:w-[282px]" /><col /><col /><col /></colgroup>
            <thead>
              <tr>
                <th scope="col" className="bg-[#f9fbf9] !pl-[20px] text-[8.4px] uppercase text-[#31473c]">What’s included</th>
                <th scope="col" className="bg-[#98c3b8] !pl-[28px] !font-bold">HyClinics</th>
                <th scope="col" className="bg-[#f9fbf9]">Marketing Agencies</th>
                <th scope="col" className="bg-[#f9fbf9]">Software Tools</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([name, agencies, tools]) => (
                <tr key={name}>
                  <th scope="row" className="!h-[41.5px] !border-t-0 !border-[#e4ebe6] bg-white !pl-[20px]">{name}</th>
                  <td className="bg-[#cbe3dd] !pl-[28px] font-semibold">Included</td>
                  <td className="bg-white">{agencies}</td>
                  <td className="bg-white">{tools}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 mt-[20px] pl-[60px] text-[15px] leading-[20px] text-[#edf4ee]">Swipe left to see the difference</p>
      </section>

      <section className="bg-white px-5 pb-[25px] pt-[29px]">
        <p className={`${EYEBROW} text-[#5eaf8e]`}>Help center</p>
        <RevealText text="Frequently asked questions" className={`${H2} mt-[31px] text-[#0f1a16]`} />
        <p className="m-0 mt-[35px] max-w-[360px] text-[15px] leading-[23px] text-[#455a50]">Find answers about HyClinics, our work, what you get with a free audit and more.</p>
        <div className="mt-[57px]"><HomeFaq /></div>
      </section>

      <section className="bg-[#0f1a16] px-5 pt-[28px] text-white">
        <p className={`${EYEBROW} text-[#d1ded5]`}>Practice support</p>
        <RevealText text="Let’s look at your listing." className={`${H2} mt-[13px]`} />
        <p className="m-0 mt-[12px] max-w-[340px] text-[15px] leading-[23px] text-[#d1ded5]">Share your practice details. We’ll review how your listing appears to nearby patients.</p>
        <ContactForm mobile />
      </section>
      <MobileFooter />
    </MPage>
  );
}
