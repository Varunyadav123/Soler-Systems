const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const frontendDir = path.resolve(__dirname, '../frontend');
const pages = [
  'index.html',
  'services.html',
  'solar.html',
  'about.html',
  'faq.html',
  'hiring.html',
  'enquiry.html',
  'contact.html'
];

test('all frontend pages are compact, valid, and configured for mobile-first layout', () => {
  for (const file of pages) {
    const html = fs.readFileSync(path.join(frontendDir, file), 'utf8');
    assert.ok(html.length < 60_000, `${file} should stay compact (<60 KB), got ${html.length} bytes`);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1\.0">/i, `${file} missing viewport meta`);
    assert.match(html, /href="site-polish\.css\?v=\d+"/i, `${file} missing site-polish.css`);
    assert.match(html, /src="api\.js"/i, `${file} should reference api.js relative to frontend root`);
    assert.doesNotMatch(html, /src="frontend\/api\.js"/i, `${file} must not use broken frontend/api.js path`);
    assert.match(html, /src="site\.js\?v=\d+"/i, `${file} missing site.js`);
    assert.match(html, /class="mobile-contact-bar"/, `${file} missing sticky mobile contact bar`);
    assert.match(html, /id="hamburgerBtn"/, `${file} missing mobile drawer toggle`);
    assert.match(html, /id="slideMenu"/, `${file} missing mobile slide drawer`);
    assert.doesNotMatch(html, /href="#hiring"/, `${file} must link hiring.html instead of missing #hiring anchor`);

    const openDivs = (html.match(/<div\b/g) || []).length;
    const closeDivs = (html.match(/<\/div>/g) || []).length;
    assert.equal(openDivs, closeDivs, `${file} has unbalanced <div> tags`);

    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
    for (const href of links) {
      if (href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:') || href === '#') continue;
      if (href.startsWith('#')) {
        assert.ok(html.includes(`id="${href.slice(1)}"`), `${file} missing anchor target ${href}`);
        continue;
      }
      const [fileAndQuery, hash] = href.split('#');
      const targetFile = fileAndQuery.split('?')[0];
      const targetPath = path.join(frontendDir, targetFile);
      assert.ok(fs.existsSync(targetPath), `${file} references missing file ${href}`);
      if (hash) {
        const targetHtml = fs.readFileSync(targetPath, 'utf8');
        assert.ok(targetHtml.includes(`id="${hash}"`), `${file} references missing hash ${href}`);
      }
    }

    if (file !== 'index.html') {
      assert.doesNotMatch(html, /three\.min\.js/i, `${file} should not load Three.js when #solarScene is absent`);
    }
  }
});

test('all frontend pages link to the electrician and jobs WhatsApp group', () => {
  for (const file of pages) {
    const html = fs.readFileSync(path.join(frontendDir, file), 'utf8');
    const groupHref = 'href="https://chat.whatsapp.com/KWFigSh4HVp0xQiSTqfZXT?s=sh&amp;p=a&amp;iam=2"';
    const groupHrefPattern = groupHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const groupLink = /<a\b[^>]*href="https:\/\/chat\.whatsapp\.com\/KWFigSh4HVp0xQiSTqfZXT\?s=sh&amp;p=a&amp;iam=2"[^>]*>/g;
    const links = html.match(groupLink) || [];

    assert.equal(links.length, 3, `${file} should show the group link in both menus and the footer`);
    for (const link of links) {
      assert.match(link, /target="_blank"/, `${file} should open the invite in a new tab`);
      assert.match(link, /rel="noopener noreferrer"/, `${file} should protect new-tab links`);
    }

    assert.match(html, new RegExp(`<nav class="header-nav"[\\s\\S]*?${groupHrefPattern}[^>]*>Electrician Jobs Group<\\/a>[\\s\\S]*?<\\/nav>`), `${file} missing header group link`);
    assert.match(html, new RegExp(`<nav class="slide-nav"[\\s\\S]*?${groupHrefPattern}[^>]*>[\\s\\S]*?Join Electrician \\/ Job WhatsApp Group[\\s\\S]*?<\\/a>[\\s\\S]*?<\\/nav>`), `${file} missing mobile menu group link`);
    assert.match(html, new RegExp(`<div class="footer-col footer-col-useful">[\\s\\S]*?${groupHrefPattern}[^>]*>[\\s\\S]*?Electrician \\/ Job WhatsApp Group[\\s\\S]*?<\\/a>`), `${file} missing footer group link`);
  }
});

test('site-polish.css uses mobile-first progressive min-width breakpoints', () => {
  const css = fs.readFileSync(path.join(frontendDir, 'site-polish.css'), 'utf8');
  assert.match(css, /@media\s*\(min-width:\s*400px\)/);
  assert.match(css, /@media\s*\(min-width:\s*640px\)/);
  assert.match(css, /@media\s*\(min-width:\s*900px\)/);
  assert.doesNotMatch(css, /@media\s*\(max-width:/, 'mobile-first stylesheet should avoid desktop-first max-width overrides');
  const cssWithoutReducedMotion = css.replace(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[\s\S]*$/m, '');
  assert.doesNotMatch(cssWithoutReducedMotion, /!important/, 'mobile-first stylesheet should avoid !important specificity wars');
  const openBraces = (css.match(/\{/g) || []).length;
  const closeBraces = (css.match(/\}/g) || []).length;
  assert.equal(openBraces, closeBraces, 'site-polish.css has unbalanced curly braces');
});

test('server-rendered blog pages include mobile viewport and mobile-first breakpoints', () => {
  const serverSource = fs.readFileSync(path.resolve(__dirname, '../backend/server.js'), 'utf8');
  assert.match(serverSource, /name="viewport" content="width=device-width, initial-scale=1\.0"/);
  assert.match(serverSource, /@media \(min-width: 640px\)/);
});
