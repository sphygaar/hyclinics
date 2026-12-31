"use client";
import { useState } from "react";
import { faqs } from "@/app/leixir/content";

export default function LeixirFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-[30px] border-b border-[#d7e3dc]">
      {faqs.map(({ q, a }, i) => {
        const isOpen = open === i;
        return (
          <div data-leixir-reveal="" key={q} className="border-t border-[#d7e3dc]">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className={`flex w-full items-center justify-between gap-[13px] pt-[22px] text-left text-[#29654f] ${isOpen ? "pb-[14px]" : "pb-[21px]"}`}>
              <span className="font-manrope text-[20.5px] font-medium leading-[25.4px] tracking-[-.035em] text-[#10372c]">{q}</span>
              <span className="relative size-[20px] flex-none" aria-hidden="true">
                <span className="absolute left-px top-[9.1px] h-[1.8px] w-[18px] rounded-full bg-current" />
                {!isOpen && <span className="absolute left-[9.1px] top-px h-[18px] w-[1.8px] rounded-full bg-current" />}
              </span>
            </button>
            {isOpen && <p className="m-0 pb-[21px] pr-[14px] text-[16px] leading-[24px] tracking-[-.023em] text-[#496057]">{a}</p>}
          </div>
        );
      })}
    </div>
  );
}
