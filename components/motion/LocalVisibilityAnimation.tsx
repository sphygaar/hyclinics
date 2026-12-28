/**
 * Animated map: buildings rise, the 3 and 5 mile rings draw, then six routes reach their pins (4.8s loop, inside the SVG).
 * The artwork has wide empty sides (1441x440), so object-cover crops it to the drawing.
 */
export default function LocalVisibilityAnimation({ className = "" }: { className?: string }) {
  return (
    <picture className={`block ${className}`}>
      <source media="(prefers-reduced-motion: reduce)" srcSet="/hyclinics/patients-map-static.svg" />
      {/* eslint-disable-next-line @next/next/no-img-element -- an animated SVG gains nothing from next/image */}
      <img
        src="/hyclinics/patients-map.svg"
        alt="Six routes from a dental clinic to nearby locations within three and five miles."
        width={800}
        height={440}
        loading="lazy"
        className="block aspect-[800/440] h-auto w-full object-cover"
      />
    </picture>
  );
}
