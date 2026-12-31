const rows = [
  ["Google Search", "Page 2"],
  ["Google Maps", "Outside top 3"],
  ["ChatGPT", "No mention found"],
  ["Gemini", "No mention found"],
];

const pill = "flex flex-none items-center justify-center rounded-full bg-[#f0ecf7] text-[12px] font-semibold text-[#3c2666]";

/** Sample free-audit report shown beside "How do patients find you today?". */
export default function AuditReport({ className = "" }: { className?: string }) {
  return (
    <div data-leixir-report="" data-leixir-reveal="" className={`flex flex-col gap-[20px] bg-white font-inter ${className}`}>
      <div className="flex items-center justify-between">
        <span className="flex size-[43px] items-end justify-center gap-[3px] rounded-[13px] bg-[#eaf4ee] pb-[13px]" aria-hidden="true">
          {[8, 13, 18].map((h) => <span key={h} className="w-[3px] rounded-[2px] bg-[#28694f]" style={{ height: h }} />)}
        </span>
        <span className={`${pill} h-[29px] px-[11px]`}>Sample report</span>
      </div>
      <div className="flex flex-col gap-[22px]">
        <div>
          <h3 data-layer="Free visibility audit" className="m-0 font-manrope text-[32px] font-semibold leading-[39px] text-[#3c2666]">Free visibility audit</h3>
          <p className="m-0 mt-[5px] text-[15px] leading-[22px] text-[#486257]">How nearby patients find your practice.</p>
        </div>
        <div>
          <p className="m-0 text-[11px] font-semibold uppercase leading-[16px] text-[#28694f]">Where you show up</p>
          <ul className="m-0 mt-[8px] flex list-none flex-col gap-[2px] p-0">
            {rows.map(([channel, finding]) => (
              <li key={channel} data-layer="Channel and finding" className="flex h-[39px] items-center justify-between border-b border-[#e6ece9]">
                <span className="text-[15px] font-semibold leading-[21px] text-[#0f1a16]">{channel}</span>
                <span className={`${pill} h-[27px] px-[10px]`}>{finding}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[13px] bg-[#eef7f2] px-[14px] py-[13px]">
          <p className="m-0 text-[13px] font-semibold leading-[18px] text-[#28694f]">Recommended next step</p>
          <p className="m-0 mt-[4px] text-[14px] leading-[20px] text-[#486257]">Update your Google Business Profile with current hours, services and photos.</p>
        </div>
      </div>
    </div>
  );
}
