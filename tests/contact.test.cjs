const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('Analytics tracks by default (opt-out), omits URL query data, and stops after refusal', () => {
  const nodes = new Map(), scripts = [];
  function element() {
    return { children: [], listeners: {}, hidden: false, setAttribute() {},
      appendChild(child) { this.children.push(child); if (child.id) nodes.set(child.id, child); },
      addEventListener(name, fn) { this.listeners[name] = fn; },
      querySelector() { return this.children.find(child => child.type === 'button'); }, focus() {} };
  }
  const settings = element(); nodes.set('privacySettings', settings);
  const document = { cookie: '', createElement: element,
    getElementById: id => nodes.get(id), body: element(),
    head: { appendChild: script => scripts.push(script) },
    addEventListener(name, fn) { if (name === 'DOMContentLoaded') fn(); } };
  const storage = new Map(), window = {};
  vm.runInNewContext(fs.readFileSync('analytics.js','utf8'), {
    URL, URLSearchParams, window, document, location: { origin:'https://example.com', pathname:'/', hostname:'example.com', search:'?nome=private' },
    localStorage: { getItem: key => storage.get(key), setItem: (key,value) => storage.set(key,value) }
  });
  // Tracks immediately, before any interaction with the notice.
  assert.equal(scripts.length,1);
  window.trackContact('contato_whatsapp','formulario');
  assert.ok(!JSON.stringify(window.dataLayer).includes('private'));
  assert.ok(!JSON.stringify(window.dataLayer).includes('link_url'));
  const buttons = nodes.get('privacyChoice').children.filter(child => child.type === 'button');
  buttons[1].listeners.click(); // Recusar
  const count = window.dataLayer.length;
  window.trackContact('contato_whatsapp','formulario');
  assert.equal(window.dataLayer.length,count);
  assert.equal(window['ga-disable-G-CENYXB4MYP'],true);
});

test('contact clicks keep event names and origem_contato "link" and add where on the page they happened', () => {
  const clicks = {}, events = [];
  const document = { getElementById: () => null, addEventListener: (name, fn) => { if (name === 'DOMContentLoaded') fn(); else clicks[name] = fn; } };
  vm.runInNewContext(fs.readFileSync('script.js', 'utf8'), { document, window: { trackContact: (...args) => events.push(args) } });
  const linkIn = (href, ...areas) => { const link = { id: '', href, closest: sel => areas.includes(sel) ? link : null }; return { closest: sel => sel === 'a' ? link : null }; };
  clicks.click({ target: linkIn('https://wa.me/5519992445953?text=x', '.site-header') });
  clicks.click({ target: linkIn('https://wa.me/5519992445953', '.whatsapp-float') });
  clicks.click({ target: linkIn('/#contactForm', '.mobile-bar') });
  clicks.click({ target: linkIn('https://wa.me/5519992445953', '.site-footer') });
  clicks.click({ target: linkIn('https://wa.me/5519992445953') });
  clicks.click({ target: linkIn('https://example.com/other', '.site-header') });
  assert.deepEqual(events, [
    ['contato_whatsapp', 'link', 'cabecalho'],
    ['contato_whatsapp', 'link', 'botao_flutuante'],
    ['contato_whatsapp', 'link', 'rodape'],
    ['contato_whatsapp', 'link', 'conteudo']
  ]);
});

test('analytics sends local_contato only when given and never form values', () => {
  const nodes = new Map(), scripts = [];
  function element() { return { children: [], listeners: {}, hidden: false, setAttribute() {}, appendChild(c) { this.children.push(c); if (c.id) nodes.set(c.id, c); }, addEventListener(n, f) { this.listeners[n] = f; }, querySelector() { return this.children.find(c => c.type === 'button'); }, focus() {} }; }
  const document = { cookie: '', createElement: element, getElementById: id => nodes.get(id), body: element(), head: { appendChild: s => scripts.push(s) }, addEventListener(n, f) { if (n === 'DOMContentLoaded') f(); } };
  const window = {};
  vm.runInNewContext(fs.readFileSync('analytics.js', 'utf8'), { URL, URLSearchParams, window, document, location: { origin: 'https://example.com', pathname: '/x/', hostname: 'example.com', search: '?nome=private' }, localStorage: { getItem: () => null, setItem() {} } });
  window.trackContact('contato_whatsapp', 'link', 'cabecalho');
  window.trackContact('contato_whatsapp', 'formulario');
  const sent = window.dataLayer.map(a => Array.from(a)).filter(a => a[0] === 'event' && a[1] === 'contato_whatsapp').map(a => a[2]);
  assert.equal(sent.length, 2);
  assert.equal(sent[0].local_contato, 'cabecalho'); assert.equal(sent[0].origem_contato, 'link');
  assert.equal('local_contato' in sent[1], false); assert.equal(sent[1].origem_contato, 'formulario');
  assert.ok(!JSON.stringify(window.dataLayer).includes('private'));
});

test('analytics preserves approved ad identifiers but strips personal query and referrer details', () => {
  const nodes = new Map();
  function element() { return { children: [], setAttribute() {}, appendChild(c) { this.children.push(c); if(c.id) nodes.set(c.id,c); }, addEventListener() {}, querySelector() { return this.children[0]; } }; }
  const document = { referrer:'https://www.google.com/search?q=private-person&email=private@example.com', cookie:'', createElement:element, getElementById:id=>nodes.get(id), body:element(), head:element(), addEventListener(n,fn) { if(n==='DOMContentLoaded') fn(); } };
  const window = {};
  vm.runInNewContext(fs.readFileSync('analytics.js','utf8'), {
    URL, URLSearchParams, window, document,
    location:{origin:'https://motoboycampinas24h.com',pathname:'/motoboy-santos/',hostname:'motoboycampinas24h.com',search:'?gclid=Abcdef12345_-&nome=private-person&email=private@example.com&arbitrary=secret&gbraid=invalid@email'},
    localStorage:{getItem(){return null;}}
  });
  window.trackContact('contato_whatsapp','formulario');
  const events = window.dataLayer.map(a=>Array.from(a)).filter(a=>a[0]==='event');
  assert.equal(events.length,2);
  for (const event of events) {
    assert.equal(event[2].page_location,'https://motoboycampinas24h.com/motoboy-santos/?gclid=Abcdef12345_-');
    assert.equal(event[2].page_referrer,'https://www.google.com/');
  }
  const sent=JSON.stringify(window.dataLayer);
  for(const forbidden of ['private-person','private@example.com','arbitrary','secret','invalid@email','/search']) assert.ok(!sent.includes(forbidden));
});

test('landing WhatsApp buttons report their stable ID and where they sit, never the message text', () => {
  const clicks = {}, events = [];
  const document = { getElementById: () => null, addEventListener: (name, fn) => { if (name === 'DOMContentLoaded') fn(); else clicks[name] = fn; } };
  vm.runInNewContext(fs.readFileSync('script.js', 'utf8'), { document, window: { trackContact: (...args) => events.push(args) } });
  const button = (id, ...areas) => { const link = { id: '', href: 'https://wa.me/5519992445953?text=Ol%C3%A1%20%5Bsite-utilitario%5D', getAttribute: n => n === 'data-track-id' ? id : null, closest: sel => areas.includes(sel) ? link : null }; return { closest: sel => sel === 'a' ? link : null }; };
  clicks.click({ target: button('topo_whatsapp', '.page-hero') });
  clicks.click({ target: button('final_whatsapp', '.final') });
  clicks.click({ target: button('barra_celular_whatsapp', '.mobile-bar') });
  assert.deepEqual(events, [
    ['contato_whatsapp', 'link', 'topo', 'topo_whatsapp'],
    ['contato_whatsapp', 'link', 'chamada_final', 'final_whatsapp'],
    ['contato_whatsapp', 'link', 'barra_celular', 'barra_celular_whatsapp']
  ]);
  assert.ok(!JSON.stringify(events).includes('site-utilitario'));
});
