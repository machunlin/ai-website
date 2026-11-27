/* GUANGXIANG WEBSITE REDESIGN — lightweight interactions */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (reduceMotion.matches || !finePointer.matches) return;

  // Spotlight: only cards marked by the design layer; no layout reads on every frame.
  const spotlightCards = document.querySelectorAll('.value-card, .scenario-item, .tech-card, .contact-card');
  spotlightCards.forEach((card) => {
    card.dataset.spotlight = 'true';
    let frame = 0;
    card.addEventListener('pointermove', (event) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', ((event.clientX - rect.left) / rect.width * 100) + '%');
        card.style.setProperty('--spot-y', ((event.clientY - rect.top) / rect.height * 100) + '%');
        frame = 0;
      });
    }, { passive: true });
  });

  // Magnetic CTA: restrained displacement, desktop only.
  const magneticTargets = document.querySelectorAll('.hero-actions .btn-primary, .nav-cta, .cta-strip .btn-light');
  magneticTargets.forEach((button) => {
    let frame = 0;
    const strength = 5;
    button.addEventListener('pointermove', (event) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = button.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const dy = (event.clientY - rect.top - rect.height / 2) / rect.height;
        button.style.transform = 'translate3d(' + (dx * strength) + 'px,' + (dy * strength) + 'px,0)';
        frame = 0;
      });
    }, { passive: true });
    button.addEventListener('pointerleave', () => {
      if (frame) cancelAnimationFrame(frame);
      button.style.transform = '';
    });
  });
})();
