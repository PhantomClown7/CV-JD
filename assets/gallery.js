// The project notes and source links remain visible even when an image is unavailable.
for (const host of document.querySelectorAll('[data-project-gallery]')) {
  const rows = window.portfolioGallery?.[host.dataset.projectGallery] || [];
  for (const row of rows) {
    const local = /^gallery\/(?:[a-z0-9_-]+\/)+[a-z0-9_.-]+\.(webp|jpg|jpeg|png)$/i.test(row.src);
    const store = /^https:\/\/shared\.akamai\.steamstatic\.com\/store_item_assets\/steam\/apps\/4828830\//.test(row.src);
    if ((!local && !store) || !row.alt || !row.caption) continue;
    const fig = document.createElement('figure'), a = document.createElement('a'), image = document.createElement('img'), caption = document.createElement('figcaption');
    a.href = row.src; image.alt = row.alt; image.loading = 'lazy'; image.decoding = 'async'; caption.textContent = row.caption;
    image.addEventListener('error', () => fig.remove(), {once:true});
    a.append(image); fig.append(a, caption); host.append(fig); image.src = row.src;
  }
}
