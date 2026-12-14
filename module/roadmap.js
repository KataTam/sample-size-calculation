// The same SVG is used in the chapter reader and the standalone HTML download.
(() => {
  const chapter = target => target.closest?.('.tutorial-roadmap .map-link[aria-description]');
  let tip, active, dismiss, touchTarget, previewTap;

  function close() {
    clearTimeout(dismiss);
    if (tip) tip.hidden = true;
    active?.removeAttribute('aria-describedby');
    active = previewTap = null;
  }

  function position() {
    if (!active) return;
    const box = active.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= innerHeight || !active.isConnected) return close();
    const gap = 9, edge = 12;
    const width = tip.offsetWidth, height = tip.offsetHeight;
    const clamp = (n, max) => Math.max(edge, Math.min(n, max - edge));
    const left = clamp(box.left + (box.width - width) / 2, innerWidth - width);
    // On small touchscreens keep the entire diagram available for the next tap.
    const svg = active.closest('svg');
    const map = svg.getBoundingClientRect();
    const outside = previewTap && Math.max(map.top, innerHeight - map.bottom) >= height + gap + edge;
    const anchor = outside ? map : box;
    const above = anchor.top - height - gap;
    const below = anchor.bottom + gap;
    const preferBelow = above < edge || (outside && box.top > map.top + map.height / 2);
    let top = preferBelow && below + height <= innerHeight - edge ? below : above;
    if (!outside) {
      // Pick the nearest open space in this column, leaving adjacent links usable.
      const boxes = Array.from(svg.querySelectorAll('.map-link'), a => a.getBoundingClientRect())
        .filter(r => r.right > left && r.left < left + width);
      const slots = boxes.flatMap(r => [r.top - height - gap, r.bottom + gap])
        .filter(y => y >= edge && y + height <= innerHeight - edge)
        .filter(y => boxes.every(r => y + height <= r.top || y >= r.bottom));
      const distance = y => Math.abs(y + height / 2 - (box.top + box.bottom) / 2);
      if (slots.length) top = slots.sort((a, b) => distance(a) - distance(b))[0];
    }
    tip.style.left = left + 'px';
    tip.style.top = clamp(top, innerHeight - height) + 'px';
  }

  function show(link, tapped = false) {
    close();
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'roadmap-tooltip';
      tip.className = 'glossary-tooltip';
      tip.setAttribute('role', 'tooltip');
      document.body.append(tip);
    }
    active = link;
    tip.classList.toggle('extension', link.classList.contains('map-extension'));
    tip.textContent = link.getAttribute('aria-description');
    const label = 'Chapter ' + link.textContent.trim().split('.')[0];
    if (tapped) {
      previewTap = link;
      delete tip.dataset.chapter;
      const hint = document.createElement('span');
      hint.className = 'tap-hint';
      hint.textContent = 'Tap ' + label + ' again to open it.';
      tip.append(hint);
    } else tip.dataset.chapter = label;
    link.setAttribute('aria-describedby', tip.id);
    tip.hidden = false;
    position();
  }

  // Delegate events because GitBook can replace the chapter without a page load.
  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const link = chapter(event.target);
    if (link || tip?.contains(event.target)) clearTimeout(dismiss);
    if (link && active !== link) show(link);
  });
  document.addEventListener('pointerout', event => {
    if (!active || event.pointerType === 'touch' || previewTap) return;
    if (!active.contains(event.target) && !tip.contains(event.target)) return;
    if (active.contains(event.relatedTarget) || tip.contains(event.relatedTarget)) return;
    // Give the pointer time to cross the gap between the box and its preview.
    dismiss = setTimeout(close, 200);
  });
  document.addEventListener('focusin', event => {
    const link = chapter(event.target);
    if (link && active !== link) show(link);
  });
  document.addEventListener('focusout', event => {
    if (active === event.target) close();
  });
  document.addEventListener('pointerdown', event => {
    const link = chapter(event.target);
    touchTarget = event.pointerType === 'touch' ? link : null;
    if (active && link !== active && !tip.contains(event.target)) close();
  }, true);
  document.addEventListener('click', event => {
    const link = chapter(event.target);
    // Touch can synthesize focus before click. Only a previous tap arms the link.
    const touch = event.pointerType === 'touch' || (event.detail > 0 && touchTarget === link);
    touchTarget = null;
    if (!link) return;
    if (touch && previewTap !== link) {
      event.preventDefault();
      event.stopPropagation();
      show(link, true);
    } else close();
  }, true);
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  window.addEventListener('scroll', position, true);
  window.addEventListener('resize', position);
  window.addEventListener('pagehide', close);
})();
