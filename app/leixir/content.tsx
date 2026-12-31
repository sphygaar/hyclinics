import type { ReactNode } from "react";

const A = "/assets/leixir/";

export const goals = [
  { icon: "goal-maps", t: "Top 3 on Google Maps", d: "Help nearby patients find you when they compare dentists." },
  { icon: "goal-search", t: "Page 1 on Google Search", d: "Reach patients searching for the treatments you offer." },
  { icon: "goal-ai", t: "Recommendations from AI", d: "Appear in answers when patients ask ChatGPT or Gemini for a local dentist." },
  { icon: "goal-social", t: "A familiar face on social media", d: "Stay in touch with patients on Instagram and Facebook." },
];
export const steps = [
  ["See where you stand", "We compare how often you and nearby practices appear on Google Search, Maps and AI platforms."],
  ["Set your priorities", "In a 30-minute call, tell us which treatments to highlight and which patients you’d like to reach."],
  ["Update your listings", "We update your Google Business Profile, website and directory listings so patients and AI tools find the right details."],
  ["Approve your posts", "You review the first posts. Once you approve, we publish them and send your first visibility report."],
];
export const stats = [
  { n: "4", l: ["Google posts", "and fresh photos"], c: "text-[#ace6cb]" },
  { n: "10", l: ["Instagram and", "Facebook posts"], c: "text-[#ace6cb]" },
  { n: "2", l: ["Videos for your", "social channels"], c: "text-[#9be5fa]" },
  { n: "5", l: ["Links from", "local websites"], c: "text-[#9be5fa]" },
];
export const faqs = [
  { q: "Who can join?", a: "Leixir customers who maintain a qualifying monthly lab spend commitment can join. Your Leixir representative can confirm your eligibility." },
  { q: "How long does the program last?", a: "Your practice receives one year of marketing support, starting with your setup month." },
  { q: "Do I need a new website?", a: "We can improve your current website or build one if your practice needs it." },
  { q: "Will this change my lab work?", a: "No. Your restorations, turnaround times and lab service stay the same." },
  { q: "Who approves social posts?", a: "You do. Nothing goes live without your approval. Once approved, posts publish automatically on Instagram and Facebook." },
];
export const quote = "“Great dentistry only helps patients who can find you. We created this program with HyClinics so our customers can be just as strong online as they are in the chair.”";

/** Email draft the customer sends to their Leixir representative. */
export const callRequest = (day?: string | null) =>
  `mailto:?subject=${encodeURIComponent("Leixir x HyClinics: program call request")}&body=${encodeURIComponent(
    `Hello,\n\nI'd like to talk about the Leixir x HyClinics program and confirm my eligibility.\nPreferred day: ${day ?? ""}\nPreferred time and time zone: \n\nThank you.`,
  )}`;

/** Figma arrow drawn in the text colour, so it follows the button's hover colour. */
export function Glyph({ name, size = 19 }: { name: string; size?: number }) {
  const mask = `url(${A}${name}.svg) center / 100% 100% no-repeat`;
  return <span aria-hidden className="block flex-none bg-current" style={{ width: size, height: size, mask, WebkitMask: mask }} />;
}

export function Art({ name, size }: { name: string; size: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${A}${name}.svg`} alt="" width={size} height={size} className="block flex-none" style={{ width: size, height: size }} />;
}

/** HyClinics | Leixir lockup, 312px wide at scale 1. */
export function Brand({ white = false, scale = 1 }: { white?: boolean; scale?: number }) {
  const px = (n: number) => n * scale;
  return (
    <span className="flex items-center" style={{ gap: px(23) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${A}hyclinics-${white ? "white" : "dark"}.svg`} alt="HyClinics" className="block max-w-none" style={{ width: px(157), height: px(35.18) }} />
      <span className={`opacity-[.23] ${white ? "bg-white" : "bg-[#0f1a16]"}`} style={{ width: Math.max(0.6, scale), height: px(36) }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${A}leixir-${white ? "white" : "color"}.png`} alt="Leixir Dental Laboratory Group" className="block max-w-none" style={{ width: px(132), height: px(132 * 535 / 1868) }} />
    </span>
  );
}

export function Label({ children, dot, className, mobile = false }: { children: ReactNode; dot: string; className: string; mobile?: boolean }) {
  return (
    <p data-leixir-reveal="" className={`m-0 flex items-center font-inter font-semibold uppercase ${mobile ? "gap-[9px] text-[11px] leading-[15px] tracking-[.11em]" : "gap-[12px] text-[13px] leading-[18px] tracking-[.125em]"} ${className}`}>
      <span className="size-[8px] flex-none rounded-full" style={{ background: dot }} />{children}
    </p>
  );
}

/** Photo cropped the way the Figma frame crops it. */
export function Photo({ name, alt, className, crop, lazy = true }: { name: string; alt: string; className: string; crop: string; lazy?: boolean }) {
  return (
    <div {...(lazy ? { "data-leixir-reveal": "" } : {})} className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${A}${name}.webp`} alt={alt} loading={lazy ? "lazy" : "eager"} className={`absolute max-w-none ${crop}`} />
    </div>
  );
}
export const alts = {
  dentist: "Smiling dentist in green scrubs",
  map: "Hand holding a phone showing a map pin and the search “Dentist near me”",
  note: "Leixir expert and a dentist looking at a tablet together",
};
