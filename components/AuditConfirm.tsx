"use client";
import HyClinicsButton from "@/components/hyclinics-button/HyClinicsButton";
import { Icon } from "@/components/Icons";

/** Pop-up after a free audit request: confirmation, then an offer to book the 30-minute call. */
export default function AuditConfirm({ onBook, onSkip }: { onBook: () => void; onSkip: () => void }) {
  return (
    <div role="dialog" aria-modal="true" aria-label="Audit request received." className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#0f1a16]/55 p-4 lg:bottom-0 lg:top-[140px] lg:z-50 lg:bg-white">
      <div className="my-auto flex w-full max-w-[440px] flex-col items-center rounded-[24px] border border-[#d4e3d9] bg-white px-[24px] py-[32px] text-center shadow-[0_26px_37px_#0f2b203d] lg:max-w-[998px] lg:px-[37px] lg:pb-[35px]">
        <span className="flex size-[58px] items-center justify-center rounded-full border border-[#d0e4d6] text-[28px] text-[#255a43]" style={{ backgroundImage: "linear-gradient(150deg, rgb(231,242,233) 8%, rgb(212,233,221) 92%)" }}>
          <Icon name="check" className="block size-[1em]" />
        </span>
        <h2 className="m-0 mt-[16px] font-manrope text-[21px] font-bold leading-[27px] tracking-[-.01em] text-[#152b23]">Audit request received.</h2>
        <p className="m-0 mt-[17px] max-w-[920px] font-inter text-[16px] leading-[24px] text-[#4d6559]">
          Thanks for sharing your practice details. We’ll review your visibility on Google Search, Maps and AI and share it your mail in 3 working days. Check your email for any updates.
        </p>
        <p className="m-0 mt-[39px] font-manrope text-[28px] font-semibold leading-[34px] tracking-[-.02em] text-[#0f1a16] lg:text-[37px] lg:leading-[44px]">Book your 30-minute call now.</p>
        <div className="mt-[18px] flex w-full flex-col items-center justify-center gap-[12px] lg:flex-row">
          <HyClinicsButton type="button" variant="black" size="large" onClick={onBook} className="w-full lg:w-[247px]">Request call</HyClinicsButton>
          <HyClinicsButton type="button" variant="outline" size="large" onClick={onSkip} className="w-full whitespace-nowrap lg:w-[176px]">Skip for now</HyClinicsButton>
        </div>
      </div>
    </div>
  );
}
