document.querySelectorAll('[data-animation-toggle]').forEach((button) => {
  const image = document.getElementById(button.getAttribute('aria-controls'));
  if (!image) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  function setPaused(paused) {
    image.src = paused ? image.dataset.poster : image.dataset.animation;
    button.textContent = paused ? 'Play animation' : 'Pause animation';
    button.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} one-hour C-SCOTS comparison`);
    button.dataset.paused = String(paused);
  }
  setPaused(preference.matches);
  button.addEventListener('click', () => setPaused(button.dataset.paused !== 'true'));
  preference.addEventListener('change', (event) => setPaused(event.matches));
  image.closest('[data-project-gallery]')?.addEventListener('project-image-change', () => {
    if (image.closest('figure').hidden) setPaused(true);
  });
});
