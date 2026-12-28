import { useId } from "react";
import type { ReactNode } from "react";
import "./hero-motion.css";

const SWAY = { keyTimes: "0;.25;.5;.75;1", calcMode: "spline" as const, keySplines: ".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1", dur: "14s", repeatCount: "indefinite" };

/** Slowly flowing hero background. `children` is the background image; the parent must be positioned and clip its overflow. */
export default function FlowingHeroGradient({ children }: { children: ReactNode }) {
  const id = `hc-water-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div className="hc-flow" aria-hidden="true">
      <svg width="0" height="0" className="absolute" focusable="false">
        <defs>
          <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".0026 .0036" numOctaves="1" seed="8" result="wave" />
            <feOffset in="wave" result="travel" dx="0" dy="0">
              <animate attributeName="dx" values="0;120;0;-120;0" {...SWAY} />
              <animate attributeName="dy" values="80;0;-80;0;80" {...SWAY} />
            </feOffset>
            <feDisplacementMap in="SourceGraphic" in2="travel" scale="110" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="hc-flow-image" style={{ "--hc-water-filter": `url(#${id})` } as React.CSSProperties}>{children}</div>
    </div>
  );
}
