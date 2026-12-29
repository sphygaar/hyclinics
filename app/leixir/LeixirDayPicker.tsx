"use client";
import { useState } from "react";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
import { Glyph, callRequest } from "./content";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export default function LeixirDayPicker() {
  const [day, setDay] = useState<string | null>(null);
  return (
    <>
      <p className="mt-[23px] text-[16px] font-medium leading-[24px] tracking-[-.022em]">Which day works best for you?</p>
      <div className="mt-[12px] flex gap-[9px]" role="group" aria-label="Preferred day">
        {days.map((d) => (
          <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={day === d}
            className={`h-[45px] flex-1 cursor-pointer rounded-[11px] text-[16px] font-medium tracking-[-.022em] transition-colors ${day === d ? "bg-[#3c2666] text-white" : "bg-[#f2edf8] text-[#3c2666] hover:bg-[#e2d8f0]"}`}>{d}</button>
        ))}
      </div>
      <HyClinicsButton href={callRequest(day)} variant="purple" className="leixir-wide mt-[22px] w-full" style={{ fontSize: 17, letterSpacing: "-.026em", minBlockSize: 56, padding: "0 28px" }}>
        Draft a call request <Glyph name="external-white" />
      </HyClinicsButton>
      <p className="mt-[15px] text-[14px] leading-[20px] tracking-[-.012em] text-[#496057]">Send the draft to your Leixir representative with your preferred time and time zone.</p>
    </>
  );
}
