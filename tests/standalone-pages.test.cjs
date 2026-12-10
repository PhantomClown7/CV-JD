const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const origin = 'https://phantomclown7.github.io';

test('every CV names the held position directly below the candidate’s name', () => {
  for (const file of fs.readdirSync(root).filter(n => n.endsWith('-cv.html'))) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const person = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(person.jobTitle, 'Art Development Director', file);
    assert.equal(person.worksFor.name, 'SuperGaming', file);
    const position = `${person.jobTitle}, ${person.worksFor.name}`;
    assert.ok(html.includes(`<h1>${person.name}</h1><p class="current-position">${position}</p>`), file);
    assert.ok(html.includes(`<title>${person.name} | ${position} | CV</title>`), file);
  }
});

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
