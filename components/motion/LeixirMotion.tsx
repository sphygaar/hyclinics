/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck -- ported from the designer's preview script
"use client";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./leixir-motion.css";

/** Leixir page motion: search typing, section reveals and the timeline rail. Ported from the designer's preview. */
export default function LeixirMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const cleanups = [];
    {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window)) return;
    const visuals = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.dataset.enter = 'shown';
        visuals.unobserve(target);
      }
    }, {threshold:.12});

    const duration = 5500;
    const clickTime = 2950;
    const timing = {duration, iterations:Infinity};
    const frame = (ms, props) => ({...props,offset:ms/duration});
    const pointerFrames = [
      frame(0,{opacity:0,transform:'translate(-46px, 41px) scale(1)'}),
      frame(1990,{opacity:0,transform:'translate(-46px, 41px) scale(1)'}),
      frame(2240,{opacity:1,transform:'translate(-46px, 41px) scale(1)',easing:'cubic-bezier(.22,.72,.22,1)'}),
      frame(2880,{opacity:1,transform:'translate(-2px, -2px) scale(1)'}),
      frame(clickTime,{opacity:1,transform:'translate(-2px, -2px) scale(.86)'}),
      frame(3090,{opacity:1,transform:'translate(-2px, -2px) scale(1)'}),
      frame(3380,{opacity:1,transform:'translate(-2px, -2px) scale(1)'}),
      frame(3730,{opacity:0,transform:'translate(14px, 18px) scale(1)'}),
      frame(duration,{opacity:0,transform:'translate(14px, 18px) scale(1)'})
    ];
    const ringFrames = [
      frame(0,{opacity:0,transform:'scale(.78)'}),
      frame(2920,{opacity:0,transform:'scale(.78)'}),
      frame(clickTime,{opacity:.58,transform:'scale(.86)',easing:'ease-out'}),
      frame(3450,{opacity:0,transform:'scale(1.48)'}),
      frame(duration,{opacity:0,transform:'scale(1.48)'})
    ];
    const badgeFrames = [
      frame(0,{transform:'scale(1)'}),
      frame(2890,{transform:'scale(1)'}),
      frame(clickTime,{transform:'scale(.83)'}),
      frame(3120,{transform:'scale(1)'}),
      frame(duration,{transform:'scale(1)'})
    ];

    for (const search of root.querySelectorAll('[data-leixir-search]')) {
      const query = search.querySelector('[data-leixir-query]');
      const pin = search.querySelector('[data-leixir-pin]');
      const label = query.textContent;
      const pointer = document.createElementNS('http://www.w3.org/2000/svg','svg');
      pointer.setAttribute('class','leixir-pointer');
      pointer.setAttribute('viewBox','0 0 27 31');
      pointer.setAttribute('aria-hidden','true');
      const shape = document.createElementNS('http://www.w3.org/2000/svg','path');
      shape.setAttribute('d','M2 2 22 17 13 18 17 26 12 29 8 21 2 27Z');
      shape.setAttribute('fill','#fff');
      shape.setAttribute('stroke','#3c2666');
      shape.setAttribute('stroke-width','1.8');
      shape.setAttribute('stroke-linejoin','round');
      pointer.append(shape);
      const ring = document.createElement('span');
      ring.className='leixir-click-ring';
      ring.setAttribute('aria-hidden','true');
      pin.append(ring,pointer);
      cleanups.push(() => { ring.remove(); pointer.remove(); });

      let animations = [];
      let raf = 0;
      let onscreen = false;
      const stop = () => {
        cancelAnimationFrame(raf);
        animations.forEach(animation=>animation.cancel());
        animations = [];
        query.textContent = label;
        query.removeAttribute('data-typing');
      };
      const start = () => {
        if (reduced.matches || animations.length) return;
        animations = [pointer.animate(pointerFrames,timing),ring.animate(ringFrames,timing),pin.querySelector('img').animate(badgeFrames,timing)];
        const startTime = document.timeline.currentTime;
        animations.forEach(animation=>animation.startTime=startTime);
        const update = () => {
          const time = (animations[0].currentTime || 0) % duration;
          const length = Math.max(0, Math.min(label.length, Math.floor((time-520)/75)));
          const visible = label.slice(0,length);
          if (query.textContent !== visible) query.textContent = visible;
          query.toggleAttribute('data-typing', time<1760);
          raf = requestAnimationFrame(update);
        };
        update();
      };
      const observer = new IntersectionObserver(([entry]) => {
        onscreen = entry.isIntersecting;
        if (onscreen) start();
        else stop();
      }, {threshold:.25});
      observer.observe(search);
      const onMotion = () => {
        stop();
        if (onscreen) start();
      };
      reduced.addEventListener('change', onMotion);
      cleanups.push(() => { observer.disconnect(); reduced.removeEventListener('change', onMotion); stop(); });
      const visual = search.closest('[data-leixir-visual]');
      visual.dataset.enter = 'waiting';
      visuals.observe(visual);
    }
  
    cleanups.push(() => visuals.disconnect());
    }
    {
    const desktop=matchMedia('(min-width:1024px)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const show=(element,delay=0)=>{
    if(element.dataset.leixirReveal!=='waiting')return;
    element.style.setProperty('--reveal-delay',delay+'ms');
    element.dataset.leixirReveal='shown';
    observer.unobserve(element);
  };
  const observer=new IntersectionObserver(entries=>{
    entries.filter(entry=>entry.isIntersecting && entry.boundingClientRect.height>0)
      .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left)
      .forEach(({target},index)=>show(target,Math.min(index,3)*50));
  });
  for(const item of root.querySelectorAll('[data-leixir-reveal]')){
    item.dataset.leixirReveal='waiting';
    observer.observe(item);
  }
  const onFocus=event=>{
    const target=event.target.closest('[data-leixir-reveal="waiting"]');
    if (target) show(target);
  };
  root.addEventListener('focusin',onFocus);

  const variants=[...root.querySelectorAll('[data-timeline-stage]')];
  let list,raf;
  // Progress is read from live positions, so content loading above the section cannot shift it.
  const paint=()=>{
    raf=0;
    if (!list)return;
    const stage=list.closest('[data-timeline-stage]');
    let progress=0;
    if (!reduced.matches && desktop.matches) {
      // The section stays pinned for the spare height of its wrapper; the line fills over that distance.
      const story=stage.parentElement.getBoundingClientRect();
      progress=-story.top/Math.max(1,story.height-stage.getBoundingClientRect().height);
    } else if (!reduced.matches) {
      const markers=list.querySelectorAll('[data-timeline-marker]');
      const first=markers[0].getBoundingClientRect(), last=markers[markers.length-1].getBoundingClientRect();
      const line=innerHeight*.29;
      const start=Math.max(stage.getBoundingClientRect().top+scrollY,scrollY+first.top+first.height/2-line);
      const end=scrollY+last.top+last.height/2-line;
      progress=(scrollY-start)/Math.max(1,end-start);
    }
    list.style.setProperty('--rail-progress',Math.max(0,Math.min(1,progress)));
  };
  const queue=()=>{if(!raf)raf=requestAnimationFrame(paint);};
  function measure(){
    list=variants[desktop.matches?0:1].querySelector('[data-timeline-list]');
    const markers=[...list.querySelectorAll('[data-timeline-marker]')];
    const bounds=list.getBoundingClientRect();
    const first=markers[0].getBoundingClientRect(), last=markers.at(-1).getBoundingClientRect();
    const scale=bounds.width/list.offsetWidth||1;
    const x=first.left+first.width*.5,y=first.top+first.height*.5;
    const distance=desktop.matches?last.left+last.width*.5-x:last.top+last.height*.5-y;
    list.style.setProperty('--rail-x',(x-bounds.left)/scale+'px');
    list.style.setProperty('--rail-y',(y-bounds.top)/scale+'px');
    list.style.setProperty('--rail-length',distance/scale+'px');
    list.setAttribute('data-enhanced','');
    queue();
  }
  const resize=new ResizeObserver(measure);
  variants.forEach(stage=>resize.observe(stage.querySelector('[data-timeline-list]')));
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',measure);
  addEventListener('load',measure,{once:true});
  reduced.addEventListener('change',measure);
  let alive=true;
  document.fonts?.ready.then(()=>{if(alive)measure();});
  measure();

    cleanups.push(() => {
      alive=false;
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(raf);
      root.removeEventListener('focusin',onFocus);
      removeEventListener('scroll',queue);
      removeEventListener('resize',measure);
      removeEventListener('load',measure);
      reduced.removeEventListener('change',measure);
      root.querySelectorAll('[data-leixir-reveal]').forEach(el => el.removeAttribute('data-leixir-reveal-state'));
      root.querySelectorAll('[data-leixir-reveal]').forEach(el => el.setAttribute('data-leixir-reveal',''));
      root.querySelectorAll('[data-leixir-visual]').forEach(el => el.removeAttribute('data-enter'));
    });
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return <div ref={ref} className="contents">{children}</div>;
}
