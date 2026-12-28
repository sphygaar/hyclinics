/** The card's text elements, top to bottom, without the repeated browser bar. */
function textLines(step: HTMLElement) {
  const found = new Set<HTMLElement>();
  step.querySelectorAll<HTMLElement>('[data-service-screen] [data-service-reveal]').forEach((group) => {
    [group, ...group.querySelectorAll<HTMLElement>('p')].forEach((el) => {
      if (el.tagName === 'P' && el.textContent?.trim()) found.add(el);
    });
  });
  return [...found];
}

export function connectServiceScroll(rail: HTMLElement) {
  const stage = rail.querySelector<HTMLElement>('[data-service-stage]');
  const shell = rail.querySelector<HTMLElement>('[data-service-shell]');
  const steps = Array.from(rail.querySelectorAll<HTMLElement>('[data-service-step]'));
  if (!stage || !shell || steps.length < 2) return;

  const layers = steps.map((step) => ({
    copy: step.querySelector<HTMLElement>('[data-service-copy]'),
    screen: step.querySelector<HTMLElement>('[data-service-screen]'),
    texts: textLines(step),
  }));
  if (layers.some(({ copy, screen }) => !copy || !screen)) return;

  const desktop = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  let active = -1;
  let frame = 0;
  let animations: Animation[] = [];

  // Only the card's text moves. Each line rises from behind its own edge, like the hero headline; boxes and images stay put.
  function play() {
    animations.forEach((animation) => animation.cancel());
    animations = (layers[active]?.texts ?? []).map((text, i) => {
      const h = text.offsetHeight;
      return text.animate(
        [
          { opacity: 0, translate: `0 ${h}px`, clipPath: `inset(-4px -4px ${h}px -4px)` },
          { opacity: 1, translate: '0 0', clipPath: 'inset(-4px -4px -4px -4px)' },
        ],
        { duration: 770, delay: Math.min(i * 60, 720), easing: 'cubic-bezier(.22,.72,.22,1)', fill: 'backwards' },
      );
    });
  }

  function show(index: number) {
    if (index === active) return;
    const previous = active;
    active = index;
    animations.forEach((animation) => animation.cancel());
    layers.forEach(({ screen }, i) => screen?.toggleAttribute('data-service-active', i === index));
    if (previous < 0) return;
    play();
  }

  function sync() {
    frame = 0;
    if (!rail.hasAttribute('data-service-pinned')) return;
    const focus = window.innerHeight * .51;
    const centers = layers.map(({ copy }) => {
      const rect = copy!.getBoundingClientRect();
      return rect.top + rect.height / 2;
    });
    const index = centers.reduce((nearest, center, i) =>
      Math.abs(center - focus) < Math.abs(centers[nearest] - focus) ? i : nearest, 0);
    show(index);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync);
  }

  function reset() {
    rail.removeAttribute('data-service-pinned');
    animations.forEach((animation) => animation.cancel());
    animations = [];
    layers.forEach(({ screen }) => screen?.removeAttribute('data-service-active'));
    active = -1;
  }

  function measure() {
    if (!desktop.matches || stage!.clientWidth * .43 > window.innerHeight - 32) {
      reset();
      return;
    }
    const stageWidth = stage!.clientWidth;
    rail.style.setProperty('--service-count', String(layers.length));
    rail.style.setProperty('--service-row-height', `${stageWidth * (652 / 1249)}px`);
    rail.style.setProperty('--service-row-tail', `${stageWidth * (115 / 1249)}px`);
    rail.style.setProperty('--service-sticky-top', `${Math.max(16, Math.round((window.innerHeight - stageWidth * (537 / 1249)) / 2))}px`);
    rail.setAttribute('data-service-pinned', '');
    sync();
  }

  layers.forEach(({ copy }, i) => copy?.style.setProperty('--service-row', String(i + 1)));
  const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
  resizeObserver?.observe(stage);
  // The first card is already in place when the section arrives, so play its text then.
  const arrival = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && rail.hasAttribute('data-service-pinned')) play();
  }, { threshold: .4 });
  arrival?.observe(shell);
  desktop.addEventListener('change', measure);
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', schedule, { passive: true });
  measure();
  return () => {
    resizeObserver?.disconnect();
    arrival?.disconnect();
    desktop.removeEventListener('change', measure);
    window.removeEventListener('resize', measure);
    window.removeEventListener('scroll', schedule);
    cancelAnimationFrame(frame);
    reset();
    layers.forEach(({ copy }) => copy?.style.removeProperty('--service-row'));
    ['--service-count', '--service-row-height', '--service-row-tail', '--service-sticky-top'].forEach((name) => rail.style.removeProperty(name));
  };
}
