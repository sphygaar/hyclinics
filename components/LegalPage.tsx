import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import LegalMobile from "./mobile/pages/LegalMobile";

import { bullet, rich, slugify, titleParts as parts, type LegalDoc } from "./legalText";

export type { LegalDoc };
const slug = (t: string) => "s-" + slugify(t);

function LegalDesktop({ doc }: { doc: LegalDoc }) {
  const toc = doc.secs.filter((s) => !s.sub);
  return (
    <div className="w-full bg-white">
      <header className="hy-hero w-full">
        <div className="mx-auto w-full max-w-[1441px] pb-[44px]">
          <SiteNav />
          <div className="mt-[34px] flex flex-col items-center text-white">
            <p className="font-manrope text-[24px] font-semibold uppercase tracking-[0.05em] text-[#e5f1ec]">Legal</p>
            <h1 className="mt-[8px] font-manrope text-[63px] font-semibold leading-[72px] tracking-[-0.03em]">{doc.title}</h1>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1249px] pb-[100px] pt-[40px]">
        {doc.meta ? (
          <dl className="overflow-hidden rounded-[16px] border border-[#dbe7e1] font-inter text-[16px] leading-[25px] text-[#1f3a2f]">
            {doc.meta.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[220px_1fr] border-t border-[#dbe7e1] first:border-t-0">
                <dt className="bg-[#f4f9f6] px-[27px] py-[14px] font-semibold text-[#0f1a16]">{k}</dt>
                <dd className="px-[27px] py-[14px]">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
        <p className="font-inter text-[16px] text-[#0f1a16]">
          <b className="font-semibold">Last updated</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span>
          <b className="ml-[32px] font-semibold">Effective date</b> · <span className="rounded bg-[#e6f0ec] px-[6px] text-[#3d7a5e]">[To be confirmed]</span>
        </p>
        )}
        <nav aria-label="On this page" className="mt-[26px] rounded-[16px] border border-[#dbe7e1] bg-gradient-to-br from-[#f4f9f6] to-[#e4efe9] px-[27px] pb-[20px] pt-[24px]">
          <h2 className="font-manrope text-[27px] font-semibold text-[#0f1a16]">On this page</h2>
          <ol className="mt-[16px] grid grid-cols-3 gap-x-[20px] gap-y-[16px]">
            {toc.map((s) => {
              const [num, rest] = parts(s.title);
              return (
                <li key={s.title}>
                  <a href={`#${slug(s.title)}`} className="flex gap-[14px] font-inter text-[18px] font-semibold leading-[25px] text-[#1f3a2f] hover:text-[#2f6e59]">
                    <span className="mt-[3px] shrink-0 font-inter text-[16px] font-medium text-[#4c5f56]">{num}</span>
                    <span>{rest}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-[34px] flex flex-col gap-[16px] font-inter text-[18px] leading-[28px] text-[#1f3a2f]">
          {doc.intro.map((p, i) => (<p key={i}>{rich(p)}</p>))}
        </div>
        {doc.secs.map((s) => (
          <section key={s.title} id={s.sub ? undefined : slug(s.title)} className={`scroll-mt-[24px] ${s.sub ? "mt-[28px]" : "mt-[40px] border-t border-[#e3ece7] pt-[34px]"}`}>
            {s.sub ? (
              <h3 className="font-manrope text-[23px] font-semibold text-[#0f1a16]">{s.title}</h3>
            ) : (
              <h2 className="font-manrope text-[30px] font-semibold tracking-[-0.01em] text-[#0f1a16]">{s.title}</h2>
            )}
            <div className="mt-[14px] flex flex-col gap-[14px] font-inter text-[18px] leading-[28px] text-[#1f3a2f]">
              {s.blocks.map((b, i) => b.k === "p" ? (
                <p key={i}>{rich(b.v)}</p>
              ) : b.k === "table" ? (
                <div key={i} className="overflow-hidden rounded-[16px] border border-[#dbe7e1]">
                  <table className="w-full border-collapse text-left text-[16px] leading-[25px]">
                    <thead><tr className="bg-[#e6f0ec] text-[#0f1a16]">{b.head.map((h) => <th key={h} scope="col" className="px-[20px] py-[12px] font-semibold">{h}</th>)}</tr></thead>
                    <tbody>
                      {b.rows.map((r) => (
                        <tr key={r[0]} className="border-t border-[#dbe7e1] align-top">
                          {r.map((c, j) => <td key={j} className={`px-[20px] py-[14px] ${j ? "" : "w-[24%] font-semibold text-[#0f1a16]"}`}>{rich(c)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <ul key={i} className="flex flex-col gap-[4px] pl-[8px]">
                  {b.v.map((li) => (
                    <li key={li} className="flex gap-[12px]"><span className="mt-[13px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#3d7a5e]" /><span>{bullet(li)}</span></li>
                  ))}
                </ul>
              ))}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <div className="hidden lg:block"><LegalDesktop doc={doc} /></div>
      <LegalMobile doc={doc} />
    </>
  );
}
