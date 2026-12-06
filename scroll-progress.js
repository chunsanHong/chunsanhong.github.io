const page = document.scrollingElement;
const header = document.querySelector('.site-header');
const indicator = header.querySelector('.scroll-progress');

function updateProgress() {
  const scrollable = page.scrollHeight - page.clientHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, page.scrollTop / scrollable)) : 0;
  indicator.style.transform = `scaleX(${progress})`;
}

function updateLayout() {
  page.style.setProperty('--header-height', `${header.offsetHeight}px`);
  updateProgress();
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateLayout);
window.addEventListener('pageshow', updateLayout);

const resizeObserver = new ResizeObserver(updateLayout);
resizeObserver.observe(header);
resizeObserver.observe(document.body);
updateLayout();
