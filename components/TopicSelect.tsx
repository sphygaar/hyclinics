"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import data from "@/lib/faq-data.json";

const OPTIONS = [["all", "All topics"], ...data.map((g, i) => [String(i), g.topic])] as [string, string][];

type Props = { value: string; onChange: (value: string) => void; className?: string; buttonClass?: string };

/** "Browse by topic" dropdown on the FAQ page. Values are "all" or the topic's index in faq-data.json. */
export default function TopicSelect({ value, onChange, className = "", buttonClass = "bg-[#f4f8f5]" }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const current = Math.max(0, OPTIONS.findIndex(([v]) => v === value));

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const show = () => { setActive(current); setOpen(true); };
  const pick = (i: number) => { onChange(OPTIONS[i][0]); setOpen(false); };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") return setOpen(false);
    if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter", " ", "Escape"].includes(e.key)) return;
    e.preventDefault();
    if (e.key === "Escape") return setOpen(false);
    if (!open) return show();
    if (e.key === "Enter" || e.key === " ") return pick(active);
    const last = OPTIONS.length - 1;
    setActive(e.key === "Home" ? 0 : e.key === "End" ? last : e.key === "ArrowDown" ? Math.min(last, active + 1) : Math.max(0, active - 1));
  };

  return (
    <div ref={root} className={`relative w-full font-inter text-[16px] leading-[24px] text-[#42594e] ${className}`}>
      <button
        type="button" role="combobox" aria-label="Browse by topic" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}
        className={`${buttonClass} flex w-full cursor-pointer items-center justify-between gap-[12px] rounded-[12px] border border-[#dde8e0] px-[20px] py-[16px] text-left outline-none transition-colors hover:border-[#bed6c9] focus-visible:border-[#5eaf8e]`}
      >
        <span className="min-w-0 truncate">{OPTIONS[current][1]}</span>
        <Icon name="chevR" className={`size-[19px] flex-none text-[#245842] transition-transform duration-200 ${open ? "-rotate-90" : "rotate-90"}`} />
      </button>
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-label="Topics" className="absolute inset-x-0 top-[calc(100%+8px)] z-20 m-0 flex list-none flex-col gap-[2px] rounded-[16px] border border-[#dde8e0] bg-white p-[8px] shadow-[0_16px_40px_rgba(15,43,32,.14)]">
          {OPTIONS.map(([v, label], i) => (
            <li
              key={v} id={`${id}-${i}`} role="option" aria-selected={i === current} onClick={() => pick(i)} onPointerMove={() => setActive(i)}
              className={`cursor-pointer whitespace-normal rounded-[10px] px-[14px] py-[11px] text-[15px] leading-[21px] ${i === active ? "bg-[#edf4ee]" : ""} ${i === current ? "font-semibold text-[#245842]" : ""}`}
            >
              {label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
