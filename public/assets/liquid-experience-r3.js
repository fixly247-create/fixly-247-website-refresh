/* Native scrolling. CSS owns the card stack; JavaScript moves only visible decoration. */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactScreen = window.matchMedia('(max-width: 767px)');
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
let surfaces = [], illustrations = [], phone = null, hero = null, header = null;
let targetY = window.scrollY, frame = 0, collectFrame = 0;
let pageHeight = 1, viewportHeight = window.innerHeight, lastMain = null, lastProgress = -1;
const visibleItems = new WeakMap();
const visibilityObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const item = visibleItems.get(entry.target);
    if (item) item.visible = entry.isIntersecting;
  }
  requestDraw();
}, {rootMargin: '120px 0px'});

function draw() {
  frame = 0;
  if (document.hidden) return;
  const progress = Math.round(clamp(targetY / pageHeight, 0, 1) * 1000) / 1000;
  if (header && progress !== lastProgress) {
    header.style.setProperty('--reading-progress', String(progress));
    lastProgress = progress;
  }
  if (reduceMotion.matches || compactScreen.matches) return;
  for (const item of surfaces) {
    if (!item.visible) continue;
    const travel = clamp((targetY + viewportHeight * .5 - item.top) / (item.height + viewportHeight), -.5, 1.5);
    item.element.style.setProperty('--fx-light-y', `${((travel - .25) * 60).toFixed(1)}px`);
    item.element.style.setProperty('--fx-light-x', `${((travel - .25) * 45).toFixed(1)}px`);
    item.element.style.setProperty('--fx-orbit-turn', `${((travel - .25) * 18).toFixed(1)}deg`);
  }
  if (phone && hero?.visible) {
    const travel = clamp((targetY - hero.top) / hero.height, 0, 1);
    phone.style.setProperty('--fx-phone-y', `${(-travel * 40).toFixed(1)}px`);
    phone.style.setProperty('--fx-phone-roll', `${(-travel * 2).toFixed(2)}deg`);
  }
  for (const item of illustrations) {
    if (!item.visible) continue;
    const travel = clamp((targetY + viewportHeight * .5 - item.top) / viewportHeight, -1, 1);
    item.element.style.setProperty('--fx-image-y', `${(travel * -16).toFixed(1)}px`);
  }
}
function requestDraw() {
  if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
}
function measure() {
  collectFrame = 0;
  viewportHeight = window.innerHeight;
  pageHeight = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
  targetY = window.scrollY;
  visibilityObserver.disconnect();
  const measureElement = element => {
    const rect = element.getBoundingClientRect();
    const item = {element, top: rect.top + targetY, height: rect.height, visible: rect.bottom > -120 && rect.top < viewportHeight + 120};
    visibleItems.set(element, item);
    visibilityObserver.observe(element);
    return item;
  };
  surfaces = [...document.querySelectorAll('main .bg-hero, .fx-services-section, footer.bg-navy')].map(measureElement);
  hero = surfaces.find(item => item.element.classList.contains('bg-hero')) ?? null;
  phone = document.querySelector('.phone-wrap');
  header = document.querySelector('.site-header');
  lastProgress = -1;
  illustrations = [...document.querySelectorAll('img[src*="customer-service-illustration"]')].map(measureElement);
  const main = document.querySelector('main');
  if (main !== lastMain) {
    if (lastMain) resizeObserver.unobserve(lastMain);
    lastMain = main;
    if (main) resizeObserver.observe(main);
  }
  requestDraw();
}
function requestMeasure() {
  if (!collectFrame && !document.hidden) collectFrame = requestAnimationFrame(measure);
}
const resizeObserver = new ResizeObserver(requestMeasure);
const mutationObserver = new MutationObserver(records => {
  if (records.some(record => [...record.addedNodes].some(node => node.nodeType === 1 && (node.matches?.('main,section,.site-header') || node.querySelector?.('main,section'))))) requestMeasure();
});
function start() {
  mutationObserver.observe(document.documentElement, {childList: true, subtree: true});
  requestMeasure();
  document.fonts?.ready.then(requestMeasure);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
window.addEventListener('scroll', () => {targetY = window.scrollY; requestDraw();}, {passive: true});
window.addEventListener('resize', requestMeasure, {passive: true});
window.addEventListener('pageshow', requestMeasure);
window.addEventListener('load', requestMeasure);
reduceMotion.addEventListener('change', requestMeasure);
compactScreen.addEventListener('change', requestMeasure);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(frame);
    cancelAnimationFrame(collectFrame);
    frame = collectFrame = 0;
  } else requestMeasure();
});
