// Run with: node --test tests/gallery-data.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const text = fs.readFileSync(path.join(root,'gallery/gallery-data.js'),'utf8');
const data = JSON.parse(text.slice(text.indexOf(' = ')+3).trim().replace(/;$/, ''));
test('every gallery entry has alt text and a usable image path; captioned galleries keep their labels', () => {
  for (const [key, rows] of Object.entries(data)) {
    assert.equal(new Set(rows.map(r => r.src)).size, rows.length);
    for (const row of rows) {
      assert.ok(row.alt?.trim());
      if (key !== 'indus-prime-rush') assert.ok(row.caption?.trim());
      for (const src of [row.src, row.thumb].filter(Boolean)) {
        if (/^https:\/\/shared\.akamai\.steamstatic\.com\/store_item_assets\/steam\/apps\/4828830\//.test(src)) continue;
        assert.match(src,/^gallery\/(?:[a-z0-9_-]+\/)+[a-z0-9_.-]+\.(?:webp|jpe?g|png)$/i);
        assert.ok(fs.statSync(path.join(root,src)).size>0,src);
      }
    }
  }
});

test('artwork and shot review use separate full images and previews', () => {
  for (const [key, count] of [['selected-art', 3], ['maskgun', 3], ['blyss', 3], ['videogen-flows', 9]]) {
    assert.equal(data[key].length, count);
    for (const row of data[key]) assert.ok(row.thumb.startsWith(`gallery/${key}/thumbs/`));
  }
});
