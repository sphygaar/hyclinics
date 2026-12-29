"use client";
import { useState } from "react";
import PlusMinus from "@/components/PlusMinus";
import faqs from "@/lib/service-faqs.json";

export function HomeFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-[16px]">
      {faqs.home.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`rounded-[19px] border px-[20px] ${isOpen ? "border-[#bed6c9] bg-[#edf4ee]" : "border-[#dee7e0] bg-[#f7f9f7]"}`}>
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className={`flex w-full items-center justify-between gap-[18px] pt-[20px] text-left ${isOpen ? "" : "pb-[20px]"}`}>
              <span className="max-w-[276px] font-manrope text-[20px] font-medium leading-[30px] text-[#172820]">{it.q}</span>
              <PlusMinus open={isOpen} />
            </button>
            {isOpen && <p className="m-0 max-w-[275px] pb-[23px] pt-[13px] text-[15px] leading-[23px] text-[#43594e]">{it.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
