const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const origin = 'https://phantomclown7.github.io';

test('no chooser; each HTML page links only to its own CV document on this site', () => {
  const files = fs.readdirSync(root);
  assert.ok(!files.some(n => /^index\./i.test(n)), 'Remove the landing page');
  for (const page of files.filter(n => n.endsWith('.html'))) {
    const role = page.replace(/(?:-cv)?\.html$/, '');
    const pdf = files.find(n => n.toLowerCase() === `saurabh-bhavsar-${role}-cv-v6.pdf`);
    assert.ok(pdf, page);
    const links = [...fs.readFileSync(path.join(root, page), 'utf8').matchAll(/<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1/gi)].map(m => m[2]);
    assert.ok(links.includes(pdf), `${page}: missing CV`);
    for (const href of links) {
      const url = new URL(href, `${origin}/CV-JD/${page}`);
      if (!href.startsWith('#') && url.origin === origin) assert.equal(url.pathname, `/CV-JD/${pdf}`, `${page}: ${href}`);
    }
  }
});
