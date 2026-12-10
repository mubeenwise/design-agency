const serviceIllustrations = document.querySelectorAll('[data-illustration]');
const illustrationMotion = matchMedia('(prefers-reduced-motion: reduce)');

const artObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('art-in-view', entry.isIntersecting);
      }
    }, { threshold: 0.24 })
  : null;

for (const art of serviceIllustrations) {
  artObserver?.observe(art);
  art.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || illustrationMotion.matches) return;
    const { left, top, width, height } = art.getBoundingClientRect();
    art.style.setProperty('--pointer-x', `${((event.clientX - left) / width - 0.5) * 16}px`);
    art.style.setProperty('--pointer-y', `${((event.clientY - top) / height - 0.5) * 12}px`);
  });
  art.addEventListener('pointerleave', () => {
    art.style.removeProperty('--pointer-x');
    art.style.removeProperty('--pointer-y');
  });
}
