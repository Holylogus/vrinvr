'use strict';
(() => {
  const track = document.querySelector('.game-shelf-track');
  if (track) {
    const controls = document.querySelector('.game-shelf-controls');
    const prev = controls.querySelector('[data-step="-1"]');
    const next = controls.querySelector('[data-step="1"]');
    const cards = [...track.children];
    function refresh() {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft >= max - 4;
    }
    function advance(direction) {
      const distance = cards[1].offsetLeft - cards[0].offsetLeft;
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      track.scrollBy({ left: distance * direction, behavior });
    }
    prev.addEventListener('click', () => advance(-1));
    next.addEventListener('click', () => advance(1));
    track.addEventListener('scroll', refresh, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(track);
    else window.addEventListener('resize', refresh);
    controls.hidden = false;
    refresh();
    for (const img of track.querySelectorAll('img')) {
      img.addEventListener('error', () => { img.hidden = true; });
      if (img.complete && !img.naturalWidth) img.hidden = true;
    }
  }

  function showLinkedGame() {
    const id = location.hash.slice(1);
    if (!id.startsWith('jatek-')) return;
    const game = document.getElementById(id);
    const menu = game?.closest('details.game-menu');
    if (!menu) return;
    menu.open = true;
    requestAnimationFrame(() => {
      game.scrollIntoView({ block: 'start', behavior: 'instant' });
      game.focus({ preventScroll: true });
    });
  }
  window.addEventListener('hashchange', showLinkedGame);
  showLinkedGame();
})();
