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

test('no chooser or cross-role links; published CVs link back to their own portfolio', () => {
  const files = fs.readdirSync(root);
  assert.ok(!files.some(n => /^index\./i.test(n)), 'Remove the landing page');
  for (const n of ['a-d-d.html', 'a-d-d-cv.html', 'a-d-d-cv.pdf']) assert.ok(files.includes(n), n);
  for (const n of ['head-of-production.html', 'head-of-production-cv.html', 'Saurabh-Bhavsar-Head-of-Production-CV-V6.pdf']) assert.ok(!files.includes(n), n);
  for (const page of files.filter(n => n.endsWith('.html'))) {
    const role = page.replace(/(?:-cv)?\.html$/, '');
    const pdf = files.find(n => n.toLowerCase() === (role === 'a-d-d' ? 'a-d-d-cv.pdf' : `saurabh-bhavsar-${role}-cv-v6.pdf`));
    assert.ok(pdf, page);
    const links = [...fs.readFileSync(path.join(root, page), 'utf8').matchAll(/<a\b[^>]*?\bhref\s*=\s*(["'])(.*?)\1/gi)].map(m => m[2]);
    assert.ok(links.includes(pdf), `${page}: missing CV`);
    const publishedCV = ['studio-lead-ai-video-cv.html', 'a-d-d-cv.html'].includes(page);
    const portfolio = `${origin}/CV-JD/${role}.html`;
    if (publishedCV) assert.equal(links.filter(href => href === portfolio).length, 1, `${page}: missing or duplicate portfolio URL`);
    for (const href of links) {
      if (publishedCV && href === portfolio) continue;
      const url = new URL(href, `${origin}/CV-JD/${page}`);
      if (!href.startsWith('#') && url.origin === origin) assert.equal(url.pathname, `/CV-JD/${pdf}`, `${page}: ${href}`);
    }
  }
});
