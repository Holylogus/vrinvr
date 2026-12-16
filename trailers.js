'use strict';

let closeCurrent = null;
for (const button of document.querySelectorAll('.trailer-start')) {
  button.addEventListener('click', () => {
    closeCurrent?.();
    const { mp4, webm, title } = button.dataset;
    const player = document.createElement('video');
    player.className = 'trailer-player';
    player.controls = true;
    player.playsInline = true;
    player.preload = 'none';
    player.tabIndex = 0;
    player.setAttribute('aria-label', title + ' bemutatója');

    const details = button.closest('details');
    const container = button.parentElement;
    let remaining = 0;
    let restored = false;
    function restore(failed = false) {
      if (restored) return;
      restored = true;
      details?.removeEventListener('toggle', onToggle);
      player.pause();
      player.replaceWith(button);
      player.replaceChildren();
      player.load();
      closeCurrent = null;
      if (failed) {
        const notice = document.createElement('p');
        notice.className = 'trailer-notice';
        notice.setAttribute('role', 'status');
        notice.textContent = 'A bemutató most nem tölthető be. Próbáld újra később.';
        container.append(notice);
        if (details?.open) button.focus({ preventScroll: true });
      }
    }
    function onToggle() {
      if (!details.open) restore();
    }
    for (const [url, type] of [[mp4, 'video/mp4'], [webm, 'video/webm']]) {
      if (!url || !url.startsWith('https://cdn.synthesisvr.com/')) continue;
      const source = document.createElement('source');
      source.src = url;
      source.type = type;
      remaining++;
      source.addEventListener('error', () => {
        if (--remaining === 0) restore(true);
      }, { once: true });
      player.append(source);
    }

    container.querySelector('.trailer-notice')?.remove();
    button.replaceWith(player);
    closeCurrent = restore;
    details?.addEventListener('toggle', onToggle);
    player.addEventListener('error', () => restore(true), { once: true });
    player.focus({ preventScroll: true });
    player.play().catch(() => {
      // If the browser blocks autoplay, the native play button remains available.
    });
  });
}
