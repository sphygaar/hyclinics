"use client";
import { useState } from "react";
import PlusMinus from "@/components/PlusMinus";

export type FaqItem = { q: string; a: string | null };

/** Mobile accordion: one answer open at a time. */
export default function MFaq({ items, open = 0 }: { items: FaqItem[]; open?: number }) {
  const [cur, setCur] = useState<number | null>(open >= 0 ? open : null);
  return (
    <div>
      {items.map((it, i) => {
        const isOpen = cur === i && !!it.a;
        return (
          <div key={i} className={`mt-[10px] rounded-[18px] border border-[#d5e5db] ${isOpen ? "bg-[#f3f8f5]" : "bg-white"}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => it.a && setCur(isOpen ? null : i)}
              className="flex min-h-[44px] w-full items-start justify-between gap-3 p-[18px] text-left"
            >
              <span className="font-manrope text-[17px] font-bold leading-[1.3] text-[#0f1a16]">{it.q}</span>
              <PlusMinus open={isOpen} />
            </button>
            {isOpen && <p className="m-0 px-[18px] pb-5 text-[15px] leading-[1.55] text-[#4a6358]">{it.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
