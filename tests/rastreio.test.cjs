const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const TAG = '<script defer src="https://whatsia.estudiodadebbypiercing.com.br/rastreio/v1.js" data-org="brulezzi-transportes" data-google-whatsapp="5519992445953" referrerpolicy="no-referrer"></script>';
function pages(dir = root, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['node_modules', 'tests', 'scripts', 'assets', 'auditoria-competitiva'].includes(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) pages(p, out);
    else if (e.name.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(e.name)) out.push(p);
  }
  return out;
}

test('every indexable page loads the Deskcomm tracking script once, right before </head>', () => {
  const files = pages().filter(f => !fs.readFileSync(f, 'utf8').includes('noindex'));
  assert.ok(files.length >= 28, 'expected the 28 site pages');
  for (const f of files) {
    const html = fs.readFileSync(f, 'utf8');
    assert.equal(html.split('/rastreio/v1.js').length - 1, 1, f + ': script count');
    assert.ok(html.replace(/\r\n/g, '\n').includes(TAG + '\n</head>'), f + ': tag position or attributes');
  }
});

test('GA4 contact click still counts after the tracking script rewrites a WhatsApp link', () => {
  const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
  assert.ok(/_whatsapp\$\/\.test\(buttonId/.test(js), 'button id fallback');
  assert.ok(js.includes('https://whatsia.estudiodadebbypiercing.com.br/api/v1/anuncios/'), 'rewritten link prefix');
});
