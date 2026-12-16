const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const key = 'indus-prime-rush';

test('all portfolios mount one shared map gallery, with official credits and no galleries on CVs', () => {
  const source = fs.readFileSync(path.join(root, 'gallery/gallery-data.js'), 'utf8');
  const galleries = JSON.parse(source.slice(source.indexOf(' = ') + 3).trim().replace(/;$/, ''));
  assert.ok(!('indus' in galleries) && !('prime-rush' in galleries));
  assert.ok(galleries[key].length > 1);
  for (const r of galleries[key]) {
    assert.ok(r.src.startsWith(`gallery/${key}/`) && r.thumb.startsWith(`gallery/${key}/thumbs/`));
    assert.deepEqual(Object.keys(r).sort(), ['alt', 'src', 'thumb']);
    assert.ok(r.alt.trim());
  }
  for (const page of fs.readdirSync(root).filter(n => n.endsWith('.html'))) {
    const h = fs.readFileSync(path.join(root, page), 'utf8');
    const wanted = !page.endsWith('-cv.html');
    assert.equal(h.split(`data-project-gallery="${key}"`).length - 1, wanted ? 1 : 0, page);
    assert.doesNotMatch(h, /data-project-gallery="(?:indus|prime-rush)"/);
    if (wanted) {
      assert.equal(h.split(`id="gallery-${key}"`).length - 1, 1, page);
      if (['art-director.html', 'head-of-production.html'].includes(page)) {
        for (const id of ['indus', 'prime-rush']) assert.equal(h.split(`id="gallery-${id}"`).length - 1, 1, page);
      }
      assert.ok(h.includes(`href="#gallery-${key}"`));
      const block = h.match(/<article class="project-group" id="gallery-indus-prime-rush">[\s\S]*?<\/article>/)[0];
      for (const url of ['https://www.indusgame.com/', 'https://primerush.gg/en']) assert.ok(block.includes(`href="${url}"`));
      assert.match(block, /SuperGaming team/);
    }
  }
});
