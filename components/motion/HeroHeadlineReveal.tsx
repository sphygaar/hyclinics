"use client";
import { useEffect, useRef } from "react";
import "./hero-motion.css";

/** Hero heading whose lines rise in one after another, on a loop, while it is on screen. */
export default function HeroHeadlineReveal({ lines, className = "" }: { lines: string[]; className?: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = heading.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-reveal-active", entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  // Active from the first paint, so the heading does not show, vanish and then animate once scripts load.
  return (
    <h1 ref={heading} data-reveal-active="" aria-label={lines.join(" ")} className={`hc-reveal-headline ${className}`}>
      {lines.map((line) => (
        <span key={line} className="hc-reveal-row" aria-hidden="true"><span className="hc-reveal-text">{line}</span></span>
      ))}
    </h1>
  );
}
