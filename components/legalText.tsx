export type LegalBlock = { k: "p"; v: string } | { k: "ul"; v: string[] } | { k: "table"; head: string[]; rows: string[][] };
export type LegalSec = { title: string; blocks: LegalBlock[]; sub: boolean };
export type LegalDoc = { title: string; meta?: [string, string][]; intro: string[]; secs: LegalSec[] };

const BOLD = ["Hygaar Tech Service Pvt. Ltd.", "Leixir Dental Laboratory Group"];
const RE = new RegExp(`(\\*\\*.+?\\*\\*|${BOLD.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
const strong = "font-semibold text-[#0f1a16]";

/** Company names and **marked** text in bold. */
export function rich(text: string) {
  return text.split(RE).map((part, i) =>
    part.startsWith("**") ? <strong key={i} className={strong}>{part.slice(2, -2)}</strong>
      : BOLD.includes(part) ? <strong key={i} className={strong}>{part}</strong> : part);
}

/** Bullets written as "Lead-in: text" get a bold lead-in. */
export function bullet(text: string) {
  const m = text.match(/^([^:*]{3,40}):\s(.+)$/);
  if (m) return (<><strong className={strong}>{m[1]}:</strong> {m[2]}</>);
  return rich(text);
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

export function titleParts(t: string): [string, string] {
  const a = t.match(/^Appendix ([A-Z])[:.]\s*(.*)$/);
  if (a) return [a[1], a[2]];
  const m = t.match(/^(\d+)\.\s+(.*)$/);
  return m ? [m[1].padStart(2, "0"), m[2]] : ["", t];
}
