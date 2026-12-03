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

test('every page with analytics carries the Deskcomm origin tracking tag, always on', () => {
  const tag = 'src="https://whatsia.estudiodadebbypiercing.com.br/rastreio/v1.js"';
  let n = 0;
  for (const f of pages()) {
    const s = fs.readFileSync(f, 'utf8');
    if (!s.includes('analytics.js') ) continue;
    n++;
    assert.ok(s.includes(tag), f + ': tag missing');
    assert.ok(s.includes('data-org="brulezzi-transportes"') && s.includes('data-google-whatsapp="5519992445953"') && s.includes('referrerpolicy="no-referrer"'), f + ': attributes');
    assert.equal(s.split('/rastreio/v1.js').length - 1, 1, f + ': once');
  }
  assert.ok(n >= 25, 'pages covered: ' + n);
});

test('analytics.js does not gate or inject the tracking script', () => {
  const js = fs.readFileSync(path.join(root, 'analytics.js'), 'utf8');
  assert.ok(!js.includes('rastreio/v1.js'));
});

test('GA4 contact click still counts after the tracking script rewrites a WhatsApp link', () => {
  const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
  assert.ok(js.includes('_whatsapp$/.test(buttonId'), 'button id fallback');
  assert.ok(js.includes('https://whatsia.estudiodadebbypiercing.com.br/api/v1/anuncios/'), 'rewritten link prefix');
});
