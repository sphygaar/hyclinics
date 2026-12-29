/** The round + / − toggle used by every FAQ on the site. */
export default function PlusMinus({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <span className={`flex size-[27px] flex-none items-center justify-center rounded-full border border-[#cbded1] bg-[#fcfdfc] text-[#366e55] ${className}`}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {open ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
      </svg>
    </span>
  );
}
