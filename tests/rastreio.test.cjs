const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
function pages(dir = root, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['node_modules', 'tests', 'scripts', 'assets', 'auditoria-competitiva'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) pages(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

test('no page loads the Deskcomm origin tracking script on its own', () => {
  for (const f of pages()) assert.ok(!fs.readFileSync(f, 'utf8').includes('/rastreio/v1.js'), f + ': static tag');
});

test('the origin tracking script is injected only after an explicit acceptance', () => {
  const js = fs.readFileSync(path.join(root, 'analytics.js'), 'utf8').replace(/\r\n/g, '\n');
  assert.equal(js.split('rastreio/v1.js').length - 1, 1, 'one reference');
  assert.ok(js.includes('data-org') && js.includes('brulezzi-transportes') && js.includes('5519992445953'), 'attributes');
  assert.ok(js.includes('if (value === "accepted") { enable(); loadOriginTracking(); }'), 'loads when the visitor accepts');
  assert.ok(js.includes('if (choice === "accepted") loadOriginTracking();'), 'loads on return visits only if accepted');
  assert.ok(!/rejected[^\n]*loadOriginTracking/.test(js), 'never on rejection');
});

test('GA4 contact click still counts after the tracking script rewrites a WhatsApp link', () => {
  const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
  assert.ok(js.includes('_whatsapp$/.test(buttonId'), 'button id fallback');
  assert.ok(js.includes('https://whatsia.estudiodadebbypiercing.com.br/api/v1/anuncios/'), 'rewritten link prefix');
});
