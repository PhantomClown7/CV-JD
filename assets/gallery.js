(() => {
  'use strict';
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const button = (text, label, click, cls) => {
    const b = el('button', cls, text);
    b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', click);
    return b;
  };
  const media = s => typeof s === 'string' && (/^gallery\/(?:[a-z0-9_-]+\/)+[a-z0-9_.-]+\.(webp|jpe?g|png)$/i.test(s) || /^https:\/\/shared\.akamai\.steamstatic\.com\/store_item_assets\/steam\/apps\/4828830\/[a-z0-9_./-]+\.jpg$/i.test(s));
  function picture(row, preview = true) {
    const img = el('img'); img.alt = row.alt; img.decoding = 'async';
    if (preview) img.loading = 'lazy';
    img.addEventListener('error', () => {
      if (img.getAttribute('src') !== row.src) { img.src = row.src; return; }
      img.replaceWith(el('span', 'gb-missing', 'Image unavailable: ' + row.alt));
    });
    img.src = preview && media(row.thumb) ? row.thumb : row.src;
    return img;
  }
  function modal(kind, title, showHeading) {
    const d = el('dialog', 'gb-modal gb-' + kind), head = el('div', 'gb-head');
    d.setAttribute('aria-label', title);
    const close = button('×  Close', 'Close ' + (kind === 'viewer' ? 'image viewer' : 'gallery'), () => d.close(), 'gb-control');
    if (showHeading) head.append(el('h2', '', title));
    close.autofocus = true; head.append(close); d.append(head); document.body.append(d);
    d.addEventListener('close', () => d.remove(), { once: true });
    return d;
  }
  function tile(row, i, open) {
    const b = button('', 'Enlarge ' + (row.caption || `image ${i+1}: ${row.alt}`), () => open(i), 'gb-tile');
    b.setAttribute('aria-haspopup','dialog'); b.append(picture(row));
    if (row.caption) b.append(el('span', 'gb-label', row.caption));
    return b;
  }
  function view(name, rows, start) {
    const labeled = Boolean(rows[start].caption);
    const d = modal('viewer', name, labeled), stage = el('div', 'gb-stage'), frame = el('div', 'gb-frame');
    const caption = el('p', labeled ? 'gb-current' : 'gb-sr-only'), strip = el('div', 'gb-strip');
    caption.setAttribute('aria-live', 'polite'); caption.setAttribute('aria-atomic', 'true');
    strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', 'Choose an image');
    let current = start;
    const move = delta => show((current + delta + rows.length) % rows.length);
    const prev = button('‹', 'Previous image', () => move(-1), 'gb-prev gb-control');
    const next = button('›', 'Next image', () => move(1), 'gb-next gb-control');
    prev.hidden = next.hidden = rows.length === 1;
    const minis = rows.map((r,i) => {
      const b = button('', 'View ' + (r.caption || `image ${i+1}: ${r.alt}`), () => show(i), 'gb-mini');
      b.append(picture(r)); strip.append(b); return b;
    });
    function show(i) {
      current = i; const r = rows[i]; frame.replaceChildren(picture(r, false));
      caption.textContent = labeled ? `${i+1} / ${rows.length}  ·  ${r.category || 'Selected work'}  ·  ${r.caption}` : `Image ${i+1} of ${rows.length}: ${r.alt}`;
      minis.forEach((b,k) => { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
      const b = minis[i]; strip.scrollLeft += b.getBoundingClientRect().left - strip.getBoundingClientRect().left - (strip.clientWidth-b.offsetWidth)/2;
    }
    stage.append(prev, frame, next); d.append(stage, caption, strip);
    d.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1); }
    });
    d.showModal(); show(start);
  }
  function browse(name, rows) {
    const labeled = Boolean(rows[0].caption);
    const d = modal('browser', name + ' gallery', labeled), body = el('div', 'gb-scroll');
    const groups = new Map();
    rows.forEach((r,i) => { const key = r.category || 'Selected work'; if (!groups.has(key)) groups.set(key, []); groups.get(key).push(i); });
    for (const [cat, indices] of groups) {
      const section = labeled ? el('section', 'gb-category') : el('div'), grid = el('div', 'gb-grid');
      if (labeled) section.append(el('h3', '', `${cat} (${indices.length})`));
      section.append(grid);
      indices.forEach(i => grid.append(tile(rows[i], i, k => view(name, rows, k)))); body.append(section);
    }
    d.append(body); d.showModal();
  }
  for (const host of document.querySelectorAll('[data-project-gallery]')) {
    const key = host.dataset.projectGallery, imagesOnly = key === 'indus-prime-rush';
    const rows = (window.portfolioGallery?.[key] || []).filter(r => r && media(r.src) && r.alt && (imagesOnly || r.caption));
    if (!rows.length) continue;
    const name = host.closest('.project-group')?.querySelector('h3')?.textContent || host.dataset.projectGallery;
    const track = el('div', 'gb-track'), bar = el('div', 'gb-bar'), actions = el('div', 'gb-actions');
    host.classList.add('gb-carousel'); host.setAttribute('role','region'); host.setAttribute('aria-roledescription','carousel');host.setAttribute('aria-label',name+' images');
    const step = dir => track.scrollBy({left: dir * (track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap)), behavior:'instant'});
    const prev = button('‹', 'Previous previews: ' + name, () => step(-1), 'gb-control');
    const next = button('›', 'Next previews: ' + name, () => step(1), 'gb-control');
    const more = button('Show more', 'Show more: ' + name, () => browse(name, rows), 'gb-more gb-control');
    actions.append(prev, next, more); bar.append(el('span', imagesOnly ? 'gb-sr-only' : 'gb-total', `${rows.length} ${rows.length===1?'image':'images'}`), actions);
    more.setAttribute('aria-haspopup','dialog');
    // Preview each category once before continuing through the series.
    const first = new Set(), lead = [], rest = [];
    rows.forEach((r,i) => { (first.has(r.category) ? rest : lead).push(i); first.add(r.category); });
    for (const i of [...lead,...rest]) track.append(tile(rows[i],i,k => view(name, rows, k)));
    host.append(bar, track);
    function limits() {
      const max = track.scrollWidth-track.clientWidth; prev.hidden = next.hidden = max <= 2;
      prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max-2;
    }
    track.addEventListener('scroll', limits, {passive:true}); new ResizeObserver(limits).observe(track);limits();
  }
})();
