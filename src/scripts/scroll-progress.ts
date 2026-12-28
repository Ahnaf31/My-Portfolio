/**
 * Scroll progress, desktop only (wider than 640 px):
 *  - path segments draw as the page scrolls through them
 *  - service dots fill as segment B passes
 *  - the timeline line grows and its dots turn navy as it passes
 *  - the left rail fills with page progress and shows the year being read
 *
 * The markup's default state is "fully drawn", so the page is complete without JavaScript.
 * With prefers-reduced-motion everything shows fully drawn and nothing animates.
 */

const root = document.documentElement;
const desktop = window.matchMedia('(min-width: 641px)');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

const segments = [...document.querySelectorAll<HTMLElement>('[data-seg]')].map((el) => ({
  id: el.dataset.seg!,
  el,
  ink: el.querySelector<SVGPathElement>('[data-seg-ink]'),
}));
const serviceDots = [...document.querySelectorAll<HTMLElement>('[data-svc-dot]')];
const timeline = document.querySelector<HTMLElement>('[data-timeline]');
const timelineInk = document.querySelector<HTMLElement>('[data-timeline-ink]');
const timelineItems = [...document.querySelectorAll<HTMLElement>('[data-tl-item]')];
const railFill = document.querySelector<HTMLElement>('[data-rail-fill]');
const railYear = document.querySelector<HTMLElement>('[data-rail-year]');
const railLabel = document.querySelector<HTMLElement>('[data-rail-label]');

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** 0 when the element's top reaches 85% of the viewport, 1 once its bottom reaches 55%. */
function segmentProgress(el: HTMLElement, vh: number): number {
  const r = el.getBoundingClientRect();
  const start = vh * 0.85;
  const end = vh * 0.55;
  return clamp((start - r.top) / (r.height + start - end));
}

function update(): void {
  const active = desktop.matches && !reduced.matches;
  root.classList.toggle('js-progress', active);

  const vh = window.innerHeight;
  const scroller = document.scrollingElement ?? root;
  const max = scroller.scrollHeight - vh;
  const pageProgress = max > 0 ? clamp(scroller.scrollTop / max) : 0;

  if (railFill) railFill.style.height = `${(pageProgress * 100).toFixed(1)}%`;

  if (!active) {
    segments.forEach((s) => s.ink?.style.removeProperty('stroke-dashoffset'));
    timelineInk?.style.removeProperty('height');
    serviceDots.forEach((d) => d.classList.add('is-on'));
    timelineItems.forEach((i) => i.classList.add('is-on'));
    if (railYear) railYear.textContent = 'Today';
    if (railLabel) railLabel.textContent = 'now';
    return;
  }

  let progressB = 0;
  for (const s of segments) {
    const p = segmentProgress(s.el, vh);
    if (s.id === 'B') progressB = p;
    if (s.ink) s.ink.style.strokeDashoffset = (1 - p).toFixed(3);
  }

  serviceDots.forEach((dot, i) => dot.classList.toggle('is-on', progressB >= 0.2 + i * 0.16));

  let year = 'Today';
  let label = 'now';
  if (timeline && timelineItems.length) {
    const r = timeline.getBoundingClientRect();
    const fill = clamp((vh * 0.6 - r.top) / r.height);
    if (timelineInk) timelineInk.style.height = `${(fill * 100).toFixed(1)}%`;

    const n = timelineItems.length;
    timelineItems.forEach((item, i) => item.classList.toggle('is-on', fill >= (i + 0.3) / n));

    // While the timeline is on screen, show the year of the entry nearest the middle of the viewport
    if (r.top < vh * 0.6 && r.bottom > vh * 0.4) {
      let nearest = timelineItems[0];
      let best = Infinity;
      for (const item of timelineItems) {
        const ir = item.getBoundingClientRect();
        const d = Math.abs(ir.top + ir.height / 2 - vh / 2);
        if (d < best) {
          best = d;
          nearest = item;
        }
      }
      year = nearest.dataset.year ?? year;
      label = 'reading';
    }
  }
  if (railYear) railYear.textContent = year;
  if (railLabel) railLabel.textContent = label;
}

let queued = false;
function schedule(): void {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
desktop.addEventListener('change', schedule);
reduced.addEventListener('change', schedule);
update();
