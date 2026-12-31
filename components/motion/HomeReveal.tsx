/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- ported from the designer's preview script
"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./page-reveal.css";

/** Fades the page's blocks in as they are scrolled to. Ported from the designer's motion preview. */
export default function HomeReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Search only this page: the router can keep other pages in the document.
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const desktop = root.querySelector('[data-name="homepage"]');
    const phoneHero = [...root.querySelectorAll('h1.hc-reveal-headline')].find(h => h.closest('section'));
    const mobile = phoneHero?.closest('section')?.parentElement;
    const afterIntro = root => [...(root?.children ?? [])].slice(1);
    const sections = [...afterIntro(desktop), ...afterIntro(mobile)];
    // The two roadmap headings keep their own replaying reveal; their cards fade in as a whole.
    root.querySelectorAll('[data-hc-replay]').forEach(title => {
      (title.closest('[data-node-id="554:11599"], [data-node-id="554:11660"]') || title.parentElement)?.setAttribute('data-hc-roadmap-card', '');
    });
    const observed = new WeakSet();

    const ownsMotion = [
      '[data-service-reveal]',
      '[data-patient-prompt]', '[data-patient-send]', '[data-patient-result]',
      '[data-patient-pointer]', '[data-comparison-step]', '[data-why-track]'
    ].join(',');
    const hasSectionTitle = '.hc-word-text';
    const container = 'section,article,footer,form,[data-service-stage],[data-service-rail],[data-service-step],[data-comparison]';
    const isolated = '[data-patient-screen],[data-service-copy],[data-service-screen],[data-service-shell],[data-why-photo],picture,figure,table';
    const semantic = 'p,h2,h3,h4,a,button,label,img,li,svg,hr';

    const show = (element, delay = 0) => {
      if (element.dataset.hcContentReveal !== 'waiting') return;
      element.style.setProperty('--hc-content-delay', delay + 'ms');
      element.dataset.hcContentReveal = 'shown';
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top ||
          first.boundingClientRect.left - second.boundingClientRect.left)
        .forEach((entry, index) => show(entry.target, Math.min(index, 3) * 50));
    }, {rootMargin:'0px 0px -5% 0px', threshold:.06});

    function watch(element) {
      if (observed.has(element)) return;
      observed.add(element);
      element.dataset.hcContentReveal = 'waiting';
      observer.observe(element);
    }

    function group(element) {
      if (observed.has(element)) return;
      if (element.matches('.sr-only,script,style,[hidden],.hc-word-text') || element.matches(ownsMotion)) return;
      if (element.querySelector(':scope > span[aria-hidden="true"] > .hc-word > .hc-word-text')) return;
      const rect=element.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        if (getComputedStyle(element).display === 'contents') {
          for (const child of element.children) group(child);
        }
        return;
      }
      if (element.hasAttribute('data-hc-roadmap-card')) {
        watch(element);
        return;
      }
      if (!element.textContent.trim() && !element.matches('img,picture,svg,hr') && !element.querySelector('img,svg,hr')) return;

      const isAccordion = element.firstElementChild?.matches('button[aria-expanded]') && !element.querySelector(hasSectionTitle);
      const existingEffect = element.querySelector(ownsMotion);
      const blendsMotion = !!existingEffect && !element.matches(isolated);
      if (!blendsMotion && !element.querySelector('[data-hc-content-reveal]') && !element.querySelector(hasSectionTitle) && !element.matches(container) &&
          (element.matches(isolated) || element.matches(semantic) || isAccordion || rect.height <= 310)) {
        watch(element);
        return;
      }
      for (const child of element.children) group(child);
    }

    function refresh() {
      for (const section of sections) {
        for (const child of section.children) group(child);
      }
    }
    refresh();
    window.addEventListener('resize',refresh,{passive:true});

    const onFocus = (event) => {
      const element = event.target.closest('[data-hc-content-reveal="waiting"]');
      if (element) show(element);
    };
    root.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize',refresh);
      root.removeEventListener('focusin', onFocus);
      root.querySelectorAll('[data-hc-content-reveal]').forEach(el => el.removeAttribute('data-hc-content-reveal'));
    };
  
  }, []);
  return <div ref={ref} className="contents">{children}</div>;
}
