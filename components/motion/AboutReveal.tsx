/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- ported from the designer's preview script
"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./page-reveal.css";

/** Fades the page's blocks in as they are scrolled to. Ported from the designer's motion preview. */
export default function AboutReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Search only this page: the router can keep other pages in the document.
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const node = id => root.querySelector('[data-node-id="' + id + '"]');
    const children = element => [...(element?.children ?? [])];
    const phone = root.querySelector('h1')?.closest('section')?.parentElement;
    const [hero, results, approach, process, people, audit, footer] = children(phone);

    for (const title of [node('471:95'),hero?.querySelector('h1')]) {
      title?.setAttribute('data-hc-about-intro','');
    }

    const profileCards = [
      node('471:171'), ...children(node('471:185')), ...children(node('471:221')),
      ...children(people).slice(3)
    ].filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const targets = new Set([
      ...children(node('507:16229')), ...children(node('554:12699')),
      node('471:107'), ...children(node('471:110')),
      node('471:135'), ...children(node('471:137')),
      ...children(node('471:160')), node('471:169'), node('471:183'),
      node('470:8088'), ...children(node('584:19929')), node('584:19987'),
      ...children(results).slice(0,2), ...children(results?.lastElementChild),
      approach?.querySelector('img'), children(approach)[2], ...children(approach?.lastElementChild),
      process?.firstElementChild, ...children(process?.lastElementChild),
      ...children(people).slice(0,3), audit, ...children(footer?.firstElementChild)
    ].filter(Boolean));

    const show = (element, delay = 0, source = observer) => {
      if (element.dataset.hcAboutReveal !== 'waiting') return;
      element.style.setProperty('--hc-about-delay', delay + 'ms');
      element.dataset.hcAboutReveal = 'shown';
      source.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting && entry.boundingClientRect.height > 0 && entry.boundingClientRect.width > 0)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top ||
          first.boundingClientRect.left - second.boundingClientRect.left)
        .forEach((entry, index) => show(entry.target, Math.min(index, 3) * 50));
    }, {rootMargin:'0px 0px -5% 0px', threshold:.06});

    for (const target of targets) {
      target.dataset.hcAboutReveal = 'waiting';
      observer.observe(target);
    }
    // Start a profile's whole-card fade when its edge enters the viewport.
    const profiles = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.boundingClientRect.height > 0) show(entry.target, 0, profiles);
      }
    });
    for (const card of profileCards) {
      card.dataset.hcAboutReveal = 'waiting';
      profiles.observe(card);
    }

    const onFocus = (event) => {
      const element = event.target.closest('[data-hc-about-reveal="waiting"]');
      if (element) show(element);
    };
    root.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect(); profiles.disconnect();
      root.removeEventListener('focusin', onFocus);
      root.querySelectorAll('[data-hc-about-reveal]').forEach(el => el.removeAttribute('data-hc-about-reveal'));
      root.querySelectorAll('[data-hc-about-intro]').forEach(el => el.removeAttribute('data-hc-about-intro'));
    };
  
  }, []);
  return <div ref={ref} className="contents">{children}</div>;
}
