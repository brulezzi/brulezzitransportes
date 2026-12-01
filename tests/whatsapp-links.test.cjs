const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const routes = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const fileOf = route => route === '/' ? 'index.html' : route.slice(1) + 'index.html';
const waLinks = html => [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map(m => new URL(m[1].replace(/&amp;/g, '&')));

test('every page has the single "Cotar no WhatsApp" action, with one origin code per page', () => {
  const codes = new Map();
  for (const route of routes) {
    const html = fs.readFileSync(fileOf(route), 'utf8');
    const links = waLinks(html);
    assert.ok(links.length >= 3, route + ': header, final and mobile bar buttons');
    const texts = new Set(links.map(u => u.searchParams.get('text')));
    assert.equal(texts.size, 1, route + ': all buttons on a page carry the same message');
    for (const u of links) assert.equal(u.pathname, '/5519992445953', route + ': WhatsApp number');
    const code = [...texts][0].match(/\[(site-[a-z0-9-]+)\]$/)?.[1];
    assert.ok(code, route + ': message ends with the origin code');
    assert.ok(!codes.has(code), route + ': origin code repeated from ' + codes.get(code));
    codes.set(code, route);
    assert.ok(!/href="tel:/.test(html), route + ': tel: link');
  }
});

test('no form or quiz is left on the site', () => {
  assert.ok(!fs.existsSync('quote-quiz.js'));
  for (const route of routes) {
    const html = fs.readFileSync(fileOf(route), 'utf8');
    assert.ok(!/<form\b|contactForm|data-start-quiz|quote-quiz|#cotacao/.test(html), route + ': leftover form');
  }
});

test('landings put the WhatsApp button in the opening screen and in the mobile bar', () => {
  const landings = routes.filter(r => r === '/' || /^\/(motoboy-|veiculo-|transporte-|malote-|despacho-)/.test(r));
  assert.equal(landings.length, 18);
  for (const route of landings) {
    const html = fs.readFileSync(fileOf(route), 'utf8');
    const hero = html.slice(html.indexOf('<main'), html.indexOf('id="como-funciona"'));
    assert.ok(hero.includes('data-track-id="topo_whatsapp"'), route + ': button in the opening screen');
    assert.match(html, /class="mobile-bar"[^]*?wa\.me/, route + ': mobile bar button');
  }
});

test('every tracked button has a safe stable ID', () => {
  for (const route of routes) {
    const html = fs.readFileSync(fileOf(route), 'utf8');
    for (const m of html.matchAll(/data-track-id="([^"]*)"/g)) assert.match(m[1], /^[a-z][a-z0-9_]{0,63}$/, route);
  }
});
