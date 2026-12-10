const serviceCarousel = document.querySelector('[data-service-carousel]');

if (serviceCarousel) {
  const controls = serviceCarousel.querySelector('[data-service-controls]');
  const picker = controls.querySelector('select');
  const count = controls.querySelector('[data-service-count]');
  const status = controls.querySelector('[data-service-status]');
  const slides = [...serviceCarousel.querySelectorAll('[data-service-slide]')];
  let active = 0;

  function showService(index) {
    const next = (index + slides.length) % slides.length;
    if (next === active) return;

    slides[active].hidden = true;
    slides[next].hidden = false;
    active = next;
    picker.value = String(active);
    count.textContent = `${String(active + 1).padStart(2, '0')} / ${slides.length}`;
    status.textContent = `${picker.selectedOptions[0].textContent}, service ${active + 1} of ${slides.length}.`;
  }

  controls.querySelector('[data-service-prev]').addEventListener('click', () => showService(active - 1));
  controls.querySelector('[data-service-next]').addEventListener('click', () => showService(active + 1));
  picker.addEventListener('change', () => showService(Number(picker.value)));
  controls.addEventListener('keydown', event => {
    if (event.target.closest('select')) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showService(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  for (const scene of serviceCarousel.querySelectorAll('.service-scene')) {
    let touchStart;

    scene.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
      scene.setPointerCapture(event.pointerId);
    });

    scene.addEventListener('pointerup', event => {
      if (!touchStart || touchStart.id !== event.pointerId) return;
      const horizontal = event.clientX - touchStart.x;
      const vertical = event.clientY - touchStart.y;
      touchStart = undefined;
      if (Math.abs(horizontal) > 44 && Math.abs(horizontal) > 1.5 * Math.abs(vertical)) {
        showService(active + (horizontal < 0 ? 1 : -1));
      }
    });

    scene.addEventListener('pointercancel', () => { touchStart = undefined; });

  }

  controls.hidden = false;
}
