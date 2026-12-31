"use client";
import { Fragment, useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, RefAttributes } from "react";
import "./hero-motion.css";

type Props = { text: string; as?: "h2" | "h3" | "p" | "span"; replay?: boolean; className?: string; style?: CSSProperties };

/**
 * The hero's line-by-line rise for any heading. Lines are measured, so it follows however the text wraps.
 * Plays the first time the heading comes into view; with `replay` it plays each time.
 */
export default function RevealText({ text, as = "h2", replay = false, className = "", style }: Props) {
  const Tag = as as React.ElementType<HTMLAttributes<HTMLElement> & RefAttributes<HTMLElement>>;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".hc-word"));
    const measure = () => {
      let line = -1, top = -Infinity;
      for (const w of words) {
        if (w.offsetTop > top + 4) { line++; top = w.offsetTop; }
        w.style.setProperty("--hc-line", String(line));
      }
    };
    const size = new ResizeObserver(measure);
    size.observe(el);
    // "wait" hides the text until it is in view. Without scripts it is never set, so the heading always shows.
    const view = new IntersectionObserver(([e]) => {
      el.setAttribute("data-reveal", e.isIntersecting ? "once" : "wait");
      if (e.isIntersecting && !replay) view.disconnect();
    }, { threshold: 0.2 });
    view.observe(el);
    return () => { size.disconnect(); view.disconnect(); el.removeAttribute("data-reveal"); };
  }, [text, replay]);
  return (
    <Tag ref={root} {...(replay ? { "data-hc-replay": "" } : {})} className={className} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((w, i) => (
          <Fragment key={i}>{i > 0 && " "}<span className="hc-word"><span className="hc-word-text">{w}</span></span></Fragment>
        ))}
      </span>
    </Tag>
  );
}
