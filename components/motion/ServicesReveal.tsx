/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- ported from the designer's preview script
"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./page-reveal.css";

/** Fades the page's blocks in as they are scrolled to. Ported from the designer's motion preview. */
export default function ServicesReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Search only this page: the router can keep other pages in the document.
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const node = id => root.querySelector('[data-node-id="' + id + '"]');
    const children = element => [...(element?.children ?? [])];
    const phoneTitle = root.querySelector('h1');
    const phone = phoneTitle?.closest('section')?.parentElement;
    const [, phoneServices, phoneAudit, phoneFooter] = children(phone);
    for (const line of [...children(node('468:3290')), phoneTitle].filter(Boolean)) {
      line.setAttribute('data-hc-services-intro','');
    }

    if (!('IntersectionObserver' in window)) return;
    const desktopPairs = children(node('468:6559'));
    for (const pair of desktopPairs) {
      const [copy, illustration] = children(pair);
      if (!copy || !illustration) continue;
      pair.setAttribute('data-hc-service-pair','');
      copy.setAttribute('data-hc-service-copy','');
      illustration.setAttribute('data-hc-service-illustration','');
    }
    const cards = [
      ...desktopPairs,
      ...children(phoneServices).filter(card=>card.querySelector('a[href*="/services/"]'))
    ];
    const supporting = [
      node('468:3724'), ...children(node('584:19305')), node('584:19363'),
      phoneAudit, ...children(phoneFooter?.firstElementChild)
    ].filter(Boolean);

    const show = (element, delay = 0) => {
      if (element.dataset.hcServicesReveal !== 'waiting') return;
      element.style.setProperty('--hc-services-delay', delay + 'ms');
      element.dataset.hcServicesReveal = 'shown';
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting && entry.boundingClientRect.height > 0 && entry.boundingClientRect.width > 0)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top ||
          first.boundingClientRect.left - second.boundingClientRect.left)
        .forEach((entry, index) => show(entry.target, Math.min(index, 3) * 50));
    });

    for (const card of cards) card.setAttribute('data-hc-service-card','');
    for (const block of [...cards, ...supporting]) {
      block.dataset.hcServicesReveal = 'waiting';
      observer.observe(block);
    }
    const onFocus = (event) => {
      const block = event.target.closest('[data-hc-services-reveal="waiting"]');
      if (block) show(block);
    };
    root.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      root.removeEventListener('focusin', onFocus);
      root.querySelectorAll('[data-hc-services-reveal]').forEach(el => el.removeAttribute('data-hc-services-reveal'));
      root.querySelectorAll('[data-hc-services-intro]').forEach(el => el.removeAttribute('data-hc-services-intro'));
    };
  
  }, []);
  return <div ref={ref} className="contents">{children}</div>;
}
