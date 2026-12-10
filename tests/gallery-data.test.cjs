// Run with: node --test tests/gallery-data.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const text = fs.readFileSync(path.join(root,'gallery/gallery-data.js'),'utf8');
const data = JSON.parse(text.slice(text.indexOf(' = ')+3).trim().replace(/;$/, ''));
test('every gallery entry has a unique source, display text and a usable image path', () => {
  for (const rows of Object.values(data)) {
    assert.equal(new Set(rows.map(r => r.src)).size, rows.length);
    for (const row of rows) {
      assert.ok(row.alt?.trim() && row.caption?.trim());
      for (const src of [row.src, row.thumb].filter(Boolean)) {
        if (/^https:\/\/shared\.akamai\.steamstatic\.com\/store_item_assets\/steam\/apps\/4828830\//.test(src)) continue;
        assert.match(src,/^gallery\/(?:[a-z0-9_-]+\/)+[a-z0-9_.-]+\.(?:webp|jpe?g|png)$/i);
        assert.ok(fs.statSync(path.join(root,src)).size>0,src);
      }
    }
  }
});
