export function pinTabs(track: HTMLElement, tabCount: number, selectTab: (index: number) => void) {
  const stage = track.querySelector<HTMLElement>('[data-scroll-tabs-stage]');
  if (!stage || tabCount < 2) return;

  const canPin = matchMedia('(min-width: 761px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
  const header = document.querySelector('.site-header');
  let topInset = 0;
  let step = 0;
  let frame = 0;
  let scrollIndex: number | undefined;

  function syncTab() {
    frame = 0;
    if (!step) return;

    const distance = topInset - track.getBoundingClientRect().top;
    const index = Math.max(0, Math.min(tabCount - 1, Math.floor(distance / step)));
    // A click stays selected until scrolling reaches a different step.
    if (index === scrollIndex) return;
    scrollIndex = index;
    selectTab(index);
  }

  function queueSync() {
    if (step && !frame) frame = requestAnimationFrame(syncTab);
  }

  function measure() {
    topInset = Math.ceil(header?.getBoundingClientRect().height ?? 0) + 12;
    const fits = canPin.matches && stage.offsetHeight > 0 && stage.offsetHeight <= window.innerHeight - topInset - 20;
    step = fits ? Math.round(Math.min(400, Math.max(220, window.innerHeight * .38))) : 0;
    track.style.setProperty('--scroll-tabs-top', `${topInset}px`);
    track.style.setProperty('--scroll-tabs-length', `${step * tabCount}px`);
    track.toggleAttribute('data-scroll-tabs-pinned', fits);
    queueSync();
  }

  const observer = new ResizeObserver(measure);
  observer.observe(stage);
  if (header) observer.observe(header);
  window.addEventListener('scroll', queueSync, { passive: true });
  window.addEventListener('resize', measure);
  canPin.addEventListener('change', measure);
  measure();
}
