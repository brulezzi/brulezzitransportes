// Gera as landings (home, serviços e cidades) e troca cabeçalho, chamada final, rodapé e barra do celular
// das páginas de conteúdo. Uso: node scripts/build-landings.cjs  (textos em scripts/landings-data.cjs)
const fs = require('node:fs'), path = require('node:path');
const { home, services, cities, content } = require('./landings-data.cjs');

const root = path.join(__dirname, '..');
const SITE = 'https://motoboycampinas24h.com';
const V = '20261229-limpo';
const PHONE = '5519992445953';
const ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const wa = p => `https://wa.me/${PHONE}?text=${encodeURIComponent(p.waText + ' [' + p.code + ']')}`;
const btn = (p, cls, id, label = 'Cotar no WhatsApp') => `<a class="btn ${cls}" href="${wa(p)}" rel="noopener" data-track-id="${id}">${label}${ARROW}</a>`;

const SERVICE_LINKS = [['/motoboy-24h/', 'Motoboy urgente'], ['/veiculo-utilitario/', 'Utilitário'], ['/transporte-cargas-medicas/', 'Laboratório e clínica'], ['/malote-cartorio/', 'Malote e cartório'], ['/despacho-aeroportos/', 'Despacho em aeroportos'], ['/motoboy-para-empresas/', 'Contrato mensal']];
const CITY_LINKS = [['/', 'Campinas'], ...cities.map(c => [c.path, c.areaServed[0]])];
const LOGOS = [['kazulo.png', 'Kazulo', 222, 74], ['Ecoboxes.png', 'Ecoboxes', 350, 67], ['inbone.jpg', 'Inbone', 150, 150], ['airpro.png', 'Airpro', 260, 54], ['altecs.png', 'Altecs', 222, 74], ['bravo-montagens.png', 'Bravo Montagens', 260, 87], ['greycom.png', 'Greycom', 282, 89], ['indelbrom.png', 'Indelbrom', 299, 270], ['ineck.png', 'Ineck', 222, 78], ['lato.jpg', 'Lato', 150, 150], ['mayara-bozzato.avif', 'Mayara Bozzato', 410, 44], ['qualytec.png', 'Qualytec', 545, 159], ['techtools.png', 'Techtools', 350, 150], ['traumaserv.avif', 'Traumaserv', 290, 55], ['traumec.png', 'Traumec', 268, 62]];
const AREAS = ['Campinas', 'Americana', 'Rio Claro', 'Jundiaí', 'São Paulo', 'Guarulhos', 'Sumaré', 'Hortolândia', 'Paulínia', 'Valinhos', 'Vinhedo', 'Indaiatuba', 'Jaguariúna', 'Limeira', 'Itupeva', 'Louveira', 'Piracicaba', 'São Carlos', 'Santos', 'Cajamar', 'Monte Mor', 'Nova Odessa', 'Barueri', 'Osasco', 'Santo André', 'São Bernardo do Campo'];
const TODAY_BR = '29/12/2026'; // atualizar a cada publicação de conteúdo
const MAPS_URL = 'https://share.google/IIk60kbvGERC0gdDN';
const REVIEW_URL = 'https://g.page/r/CQULWsrKXCCKEBM/review';
const BUSINESS = { '@type': 'LocalBusiness', '@id': SITE + '/#empresa', name: 'Brulezzi Transportes', hasMap: MAPS_URL, sameAs: [MAPS_URL], image: SITE + '/assets/logo.jpg', address: { '@type': 'PostalAddress', streetAddress: 'Avenida Andrade Neves, 365 - Centro', addressLocality: 'Campinas', addressRegion: 'SP', addressCountry: 'BR' }, telephone: '+5519992445953', email: 'comercial@motoboycampinas24h.com', url: SITE + '/', areaServed: [{ '@type': 'State', name: 'São Paulo' }, ...AREAS], openingHours: 'Mo-Su 00:00-23:59' };

function header(p) {
  return `<header class="site-header" id="siteHeader">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Brulezzi Transportes, página inicial"><span class="brand-mark">B|T</span><span class="brand-text"><b>Brulezzi</b><small>Transportes · desde 2018</small></span></a>
    <a class="btn btn-gold header-cta" href="${wa(p)}" rel="noopener" data-track-id="cabecalho_whatsapp">Cotar no WhatsApp</a>
  </div>
</header>`;
}

function finalCta(p, title = 'Tem uma coleta para hoje?') {
  return `<section class="final" id="contato">
  <div class="wrap final-inner">
    <div><h2>${title}</h2><p>${p.finalText || 'Pedido 24 horas, todos os dias. Chame no WhatsApp: a equipe confere a rota, indica moto ou utilitário e envia o valor antes da coleta.'}</p></div>
    ${btn(p, 'btn-dark', 'final_whatsapp')}
  </div>
</section>`;
}

function footer() {
  const links = list => list.map(([href, label]) => `<a href="${href}">${label}</a>`).join('');
  return `<footer class="site-footer">
  <div class="wrap footer-grid footer-grid-lp">
    <div>
      <a class="brand" href="/" aria-label="Brulezzi Transportes"><span class="brand-mark">B|T</span><span class="brand-text"><b>Brulezzi</b><small>Transportes · desde 2018</small></span></a>
      <p class="foot-lead">Motoboy e utilitário (Fiorino, pickup, van, HR e Iveco) para empresas de Campinas e de todo o estado de São Paulo, desde 2018. Pedidos 24 horas, todos os dias.</p>
      <p class="muted" style="font-size:.9rem;margin-top:1rem">CNPJ 40.767.846/0001-76<br>Avenida Andrade Neves, 365, Centro, Campinas-SP<br><a href="mailto:comercial@motoboycampinas24h.com">comercial@motoboycampinas24h.com</a><br><a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer">Ver no Google Maps</a> · <a href="${REVIEW_URL}" target="_blank" rel="noopener noreferrer">Avaliar no Google</a></p>
    </div>
    <div><h4>Serviços</h4>${links(SERVICE_LINKS)}</div>
    <div><h4>Cidades</h4>${links(CITY_LINKS)}</div>
    <div><h4>Conteúdo</h4>${links([['/sobre/', 'Sobre'], ['/blog/', 'Blog'], ['/centro-de-conhecimento/', 'Conhecimento'], ['/perguntas-frequentes/', 'Perguntas frequentes']])}</div>
  </div>
  <div class="wrap footer-bottom">
    <span>&copy; 2026 Brulezzi Transportes. Todos os direitos reservados. Informações atualizadas em ${TODAY_BR}.</span>
    <div class="privacy-links"><a href="/privacidade/">Política de privacidade</a><button type="button" id="privacySettings">Preferências de privacidade</button><button type="button" id="motionToggle" aria-pressed="false">Pausar movimentos</button></div>
  </div>
</footer>`;
}

const mobileBar = p => `<div class="mobile-bar" id="mobileBar"><a href="${wa(p)}" class="mobile-bar-btn" rel="noopener" data-track-id="barra_celular_whatsapp">Cotar no WhatsApp</a></div>`;
const scripts = `<script src="/script.js?v=${V}"></script>
<script src="/site.js?v=${V}" defer></script>`;

const STATS = `<div class="stats"><div class="stat"><strong>24h</strong><span>pedidos todos os dias, inclusive à noite e em feriados</span></div><div class="stat"><strong>+500</strong><span>empresas atendidas desde 2018</span></div><div class="stat"><strong>Comprovante</strong><span>nome, documento e setor de quem recebeu, com nota fiscal</span></div></div>`;

function answerSection(p) {
  if (!p.answer) return '';
  return `<section class="section answer-sec" id="resposta"><div class="wrap split"><h2>${p.answer.q}</h2><p class="answer">${p.answer.a}</p></div></section>`;
}

function how(p) {
  return `<section class="section section-paper" id="como-funciona">
    <div class="wrap how">
      <div class="how-head reveal">
        <span class="eyebrow">COMO FUNCIONA</span>
        <h2>${p.howTitle || 'Como pedir pelo WhatsApp?'}</h2>
        <p class="section-lead">Sem formulário e sem cadastro. Você conversa, recebe o valor e decide.</p>
        <span class="dash-line"></span>
        <div style="margin-top:2rem">${btn(p, 'btn-gold', 'passos_whatsapp')}</div>
      </div>
      <ol class="how-list reveal"><li><span class="how-n">01</span><div><h3>Chame no WhatsApp</h3><p>${p.home ? 'O botão abre a conversa com a mensagem pronta.' : 'O botão abre a conversa já com o serviço desta página.'} O pedido entra 24 horas; de madrugada, o horário da coleta é combinado.</p></div></li><li><span class="how-n">02</span><div><h3>Responda o que o assistente pergunta</h3><p>Um assistente automático pede carga, peso, endereços com número e horário.</p></div></li><li><span class="how-n">03</span><div><h3>Receba o valor antes da coleta</h3><p>A equipe confere a rota e envia o valor. Você aprova, a coleta sai e, na entrega, fica o registro de quem recebeu.</p></div></li></ol>
    </div>
  </section>`;
}

function cases(p) {
  const items = p.cases.map((c, i) => `<article class="case case-plain reveal"><span class="case-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${c.h}</h3><p>${c.p}</p></div></article>`).join('');
  return `<section class="section" id="o-que-levamos">
    <div class="wrap">
      <span class="eyebrow">O QUE LEVAMOS</span>
      <h2>${p.casesTitle}</h2>
      <div class="cases">${items}</div>
    </div>
  </section>`;
}

// Guia de escolha de veículo (moto e utilitário), igual em todas as landings.
const VEHICLES = [
  ['Moto', 'Moto', 'Documento, envelope, malote, amostra e peça ou caixa pequena.'],
  ['Utilitário', 'Fiorino', 'Caixas e volumes que não cabem na moto.'],
  ['Utilitário', 'Pickup', 'Equipamento e peça grande que vão melhor em caçamba.'],
  ['Utilitário', 'Van', 'Lote com muitas caixas ou carga que precisa ir fechada.'],
  ['Utilitário', 'HR', 'Estoque, mercadoria em lote e equipamentos.'],
  ['Utilitário', 'Iveco', 'Volume grande e pesado, até 2.000 kg.'],
  ['Agendado', 'Caminhão', 'Carga maior que um Iveco, com frete combinado e agendado.']
];
function vehicles() {
  const cards = VEHICLES.map(([t, v, d]) => `<article class="veh-card reveal"><span class="veh-tag">${t}</span><h3>${v}</h3><p>${d}</p></article>`).join('');
  return `<section class="section section-paper2" id="veiculos">
    <div class="wrap">
      <span class="eyebrow">MOTO OU UTILITÁRIO</span>
      <h2>Qual veículo leva a sua carga</h2>
      <div class="veh-grid">${cards}<article class="veh-card veh-help reveal"><span class="veh-tag">Na dúvida</span><h3>A equipe indica</h3><p>Mande o peso e as medidas pelo WhatsApp. O veículo e o valor vêm antes da coleta.</p></article></div>
    </div>
  </section>`;
}

function proof() {
  const logo = (l, hidden) => `<div class="logo"${hidden ? ' aria-hidden="true"' : ''}><img src="/assets/clientes/${l[0]}" alt="${l[1]}" loading="lazy" width="${l[2]}" height="${l[3]}" decoding="async"></div>`;
  return `<section class="section section-paper2" id="prova">
    <div class="wrap">
      <span class="eyebrow">QUEM CONFIA NA BRULEZZI</span>
      <h2>Algumas empresas que atendemos</h2>
      <div class="numbers"><div class="number"><strong>2018</strong><span>em operação desde 2018</span></div><div class="number"><strong data-count="500" data-prefix="+" data-suffix="">+500</strong><span>empresas atendidas</span></div><div class="number"><strong>24h</strong><span>todos os dias, no estado de São Paulo inteiro</span></div></div>
      <div class="logo-marquee" role="group" aria-label="Clientes atendidos"><div class="logo-track">${LOGOS.map(l => logo(l)).join('')}${LOGOS.map(l => logo(l, true)).join('')}</div></div>
      <p class="logos-cap">Algumas das empresas atendidas pela Brulezzi Transportes.</p>
      <ul class="checks"><li>Valor confirmado por Kauê Brulezzi, dono da empresa, antes da coleta.</li><li>Acompanhamos cada entrega e avisamos você em tempo real pelo WhatsApp.</li><li>Comprovante com nome, documento e setor de quem recebeu.</li><li>Desde 2018, nenhuma carga foi perdida ou danificada.</li><li>Nota fiscal emitida para a sua empresa.</li><li>Rede de mais de 5.000 profissionais parceiros cadastrados.</li><li>CNPJ e endereço publicados: 40.767.846/0001-76, Avenida Andrade Neves, 365, Centro, Campinas-SP.</li></ul>
    </div>
  </section>`;
}

// Páginas de cidade e de serviço com compact: um bloco curto no lugar dos três blocos iguais (passos, veículos e prova), que ficam na home e em /veiculo-utilitario/.
function cityHow(p) {
  const logo = (l, hidden) => `<div class="logo"${hidden ? ' aria-hidden="true"' : ''}><img src="/assets/clientes/${l[0]}" alt="${l[1]}" loading="lazy" width="${l[2]}" height="${l[3]}" decoding="async"></div>`;
  return `<section class="section section-paper2" id="como-funciona">
    <div class="wrap">
      <h2>${p.howTitle}</h2>
      <p class="section-lead">${p.howText || 'Mande a carga, o peso e os dois endereços. A equipe indica moto ou <a href="/veiculo-utilitario/">utilitário</a> e envia o valor antes da coleta. Na entrega, fica o registro de quem recebeu, e a nota fiscal sai para a empresa.'}</p>
      <div class="logo-marquee" role="group" aria-label="Clientes atendidos"><div class="logo-track">${LOGOS.map(l => logo(l)).join('')}${LOGOS.map(l => logo(l, true)).join('')}</div></div>
      <p class="logos-cap">Algumas das empresas atendidas desde 2018.</p>
    </div>
  </section>`;
}

// Só aparece na cidade que tem entrega real registrada no CRM.
function realJobs(p) {
  if (!p.real) return '';
  const items = p.real.map(([h, t], i) => `<article class="case case-plain reveal"><span class="case-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${h}</h3><p>${t}</p></div></article>`).join('');
  return `<section class="section" id="entregas-feitas">
    <div class="wrap">
      <h2>${p.realTitle}</h2>
      <p class="section-lead">${p.real.length > 1 ? 'Pedidos' : 'Pedido'} de dezembro de 2026, sem o nome do cliente.</p>
      <div class="cases">${items}</div>
    </div>
  </section>`;
}

function prose(html) {
  const rows = html.split(/(?=<h2>)/).filter(Boolean).map(b => {
    const end = b.indexOf('</h2>') + 5;
    const m = b.startsWith('<h2>') ? [b, b.slice(0, end), b.slice(end)] : null;
    return m ? `<div class="prose-row">${m[1]}<div>${m[2]}</div></div>` : `<div class="prose-row"><div>${b}</div></div>`;
  }).join('');
  return `<section class="prose-sec" id="detalhes"><div class="wrap"><div class="prose prose-split">${rows}</div></div></section>`;
}

function faq(p) {
  return `<section class="section section-paper" id="faq">
    <div class="wrap split split-faq">
      <div class="split-head"><span class="eyebrow">PERGUNTAS FREQUENTES</span>
      <h2>${p.faqTitle || 'Dúvidas antes de pedir'}</h2></div>
      <div class="faq-list">${p.faqs.map(f => `<details class="reveal"><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>
    </div>
  </section>`;
}

function homeExtras() {
  const desc = { '/motoboy-24h/': 'Documentos, peças e malotes que precisam sair hoje.', '/veiculo-utilitario/': 'Caixas e equipamentos que não cabem na moto, com ajudante quando a empresa pedir.', '/transporte-cargas-medicas/': 'Material de clínicas e laboratórios, com avaliação de cada carga.', '/malote-cartorio/': 'Documentos com horário-limite e registro de quem recebeu.', '/despacho-aeroportos/': 'Carga e documentos para Viracopos, Congonhas e Guarulhos.', '/motoboy-para-empresas/': 'Rota fixa ou sob demanda, uma nota fiscal por mês.' };
  return `<section class="section section-card" id="servicos">
    <div class="wrap">
      <span class="eyebrow">SERVIÇOS</span>
      <h2>Serviço de motoboy e utilitário para empresas</h2>
      <div class="services">${SERVICE_LINKS.map(([href, label], i) => `<a class="service reveal" href="${href}"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${label}</h3><p>${desc[href]}</p><span class="go">Ver ${label.toLowerCase()} →</span></a>`).join('')}</div>
    </div>
  </section>
  <section class="section" id="cobertura">
    <div class="wrap">
      <span class="eyebrow">COBERTURA</span>
      <h2>Motoboy em outras cidades de SP</h2>
      <p class="section-lead">Atendemos o estado de São Paulo inteiro. Estas cidades têm página própria:</p>
      <div class="cities">${CITY_LINKS.map(([href, label]) => href === '/' ? `<span>${label}</span>` : `<a href="${href}">Motoboy em ${label}</a>`).join('')}<span>Estado de SP inteiro</span></div>
    </div>
  </section>`;
}

function jsonLd(p) {
  const url = SITE + p.path;
  const graph = [];
  if (p.home) graph.push(BUSINESS, { '@type': 'WebSite', '@id': SITE + '/#site', name: 'Brulezzi Transportes', alternateName: 'Brulezzi', url: SITE + '/' });
  else graph.push({ '@type': 'Service', serviceType: p.serviceType, provider: { '@id': SITE + '/#empresa', '@type': 'LocalBusiness', name: 'Brulezzi Transportes', telephone: '+5519992445953', address: BUSINESS.address }, areaServed: p.areaServed.map(name => ({ '@type': 'City', name })), url });
  graph.push({ '@type': 'FAQPage', mainEntity: p.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  if (!p.home) graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Início', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function heroSection(p) {
  const cta = `<div class="lp-cta">${btn(p, 'btn-gold btn-lg', 'topo_whatsapp')}<span class="lp-cta-note">${p.home || p.solto ? '' : 'A conversa abre com o serviço desta página. '}Valor confirmado antes da coleta.</span></div>`;
  if (p.home) return `<section class="hero" id="home">
    <img class="hero-img" src="/assets/hero-dia.webp" srcset="/assets/hero-dia-800.webp 800w, /assets/hero-dia.webp 1280w" sizes="100vw" alt="Motoboy com baú em uma avenida arborizada de cidade do interior, de dia" width="1280" height="720" decoding="async" fetchpriority="high">
    <div class="wrap hero-body">
      <h1>${p.h1}</h1>
      <p class="hero-lead">${p.lead}</p>
      ${cta}
      ${STATS}
      <p class="fine">Atendimento exclusivo para empresas. Valor e previsão confirmados com você antes da coleta.</p>
    </div>
  </section>`;
  return `<section class="page-hero">
    <div class="wrap hero-split hero-split-photo">
      <div>
        <p class="crumbs"><a href="/">Início</a> / <span>${p.crumb}</span></p>
        <span class="eyebrow" style="display:block;margin-top:1.4rem">${p.eyebrow}</span>
        <h1>${p.h1}</h1>
        <p class="page-lead">${p.lead}</p>
        ${cta}
      </div>
      <figure class="page-photo"><img src="/assets/paginas/${p.img[0]}" srcset="/assets/paginas/${p.img[0].replace('.webp', '-720.webp')} 720w, /assets/paginas/${p.img[0]} 1100w" sizes="(max-width: 960px) 92vw, 44vw" alt="${p.img[1]}" width="1100" height="733" decoding="async" fetchpriority="high"></figure>
    </div>
    <div class="wrap">${STATS}</div>
  </section>`;
}

function landing(p) {
  const url = SITE + p.path;
  const ogDesc = p.description;
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${p.title}</title>
<meta name="description" content="${p.description}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/assets/logo.jpg">
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${ogDesc}">
<meta property="og:image" content="${SITE}/assets/og-capa.jpg">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<script type="application/ld+json">
${jsonLd(p)}
</script>
<script defer src="/analytics.js?v=${V}"></script>
<script async src="https://whatsia.estudiodadebbypiercing.com.br/rastreio/v1.js" data-org="brulezzi-transportes" data-google-whatsapp="5519992445953" referrerpolicy="no-referrer"></script>
<link rel="stylesheet" href="/site.css?v=${V}">
</head>
<body>
${header(p)}
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<main id="conteudo">
  ${heroSection(p)}
  ${answerSection(p)}
  ${p.city ? realJobs(p) : p.compact ? cases(p) + '\n  ' + realJobs(p) : how(p) + '\n  ' + cases(p) + '\n  ' + (p.real ? realJobs(p) + '\n  ' : '') + vehicles() + '\n  ' + proof()}
  ${p.home ? (p.local ? prose(p.local) : '') + homeExtras() : prose(p.local)}
  ${p.city || p.compact ? cityHow(p) : ''}
  ${faq(p)}
  ${finalCta(p, p.finalTitle)}
</main>
${footer()}
${mobileBar(p)}
${scripts}
</body>
</html>
`;
}

const fileOf = route => path.join(root, route === '/' ? 'index.html' : route.slice(1) + 'index.html');
for (const p of [home, ...services, ...cities]) fs.writeFileSync(fileOf(p.path), landing(p));

function replaceOnce(html, re, value, file, what) {
  if (!re.test(html)) throw new Error(file + ': não achei ' + what);
  return html.replace(re, () => value);
}
for (const c of content) {
  const file = path.join(root, c.file);
  let html = fs.readFileSync(file, 'utf8');
  html = replaceOnce(html, /<header class="site-header"[\s\S]*?<\/header>/, header(c), c.file, 'cabeçalho');
  html = replaceOnce(html, /<section class="final"[\s\S]*?<\/section>/, finalCta(c), c.file, 'chamada final');
  html = replaceOnce(html, /<footer class="site-footer">[\s\S]*?<\/footer>/, footer(), c.file, 'rodapé');
  html = replaceOnce(html, /<div class="mobile-bar"[\s\S]*?<\/div>/, mobileBar(c), c.file, 'barra do celular');
  html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis[\s\S]*?family=JetBrains[^>]*>/, '<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>');
  html = html.replace(/<script src="\/quote-quiz\.js[^"]*"[^>]*><\/script>\n?/, '');
  html = html.replace(/\/(analytics\.js|site\.css|script\.js|site\.js)\?v=[\w-]+/g, (_, f) => `/${f}?v=${V}`);
  fs.writeFileSync(file, html);
}
console.log(`${1 + services.length + cities.length} landings geradas; ${content.length} páginas de conteúdo atualizadas.`);

// ---- Página B (www.motoboyexpressocampinas.com): uma página só, na pasta expresso/. Os links de serviço e cidade vão para o site principal. ----
{
  const { expresso: x } = require('./landings-data.cjs');
  const B = 'https://www.motoboyexpressocampinas.com';
  const ext = (href, label) => `<a href="${SITE}${href}">${label}</a>`;
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': B + '/#site', name: 'Motoboy Expresso Campinas', url: B + '/', publisher: { '@id': SITE + '/#empresa' } },
    { '@type': 'Service', serviceType: 'Motoboy expresso para empresas', url: B + '/', areaServed: [{ '@type': 'City', name: 'Campinas' }, { '@type': 'State', name: 'São Paulo' }], provider: { '@id': SITE + '/#empresa', '@type': 'LocalBusiness', name: 'Brulezzi Transportes', url: SITE + '/', telephone: '+5519992445953', address: BUSINESS.address } },
    { '@type': 'FAQPage', mainEntity: [x.answer, ...x.faqs].map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ] }, null, 2);
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${x.title}</title>
<meta name="description" content="${x.description}">
<link rel="canonical" href="${B}/">
<link rel="icon" href="/assets/logo.jpg">
<link rel="preload" href="/assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:title" content="${x.title}">
<meta property="og:description" content="${x.description}">
<meta property="og:image" content="${SITE}/assets/og-capa.jpg">
<meta property="og:type" content="website">
<meta property="og:url" content="${B}/">
<script type="application/ld+json">
${ld}
</script>
<script defer src="/analytics.js?v=${V}"></script>
<script async src="https://whatsia.estudiodadebbypiercing.com.br/rastreio/v1.js" data-org="brulezzi-transportes" data-google-whatsapp="5519992445953" referrerpolicy="no-referrer"></script>
<link rel="stylesheet" href="/site.css?v=${V}">
</head>
<body>
${header(x)}
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<main id="conteudo">
  <section class="hero" id="home">
    <img class="hero-img" src="/assets/paginas/motoboy-comeco-noite.webp" alt="Motoboy com baú em um cruzamento no começo da noite" width="1100" height="733" decoding="async" fetchpriority="high">
    <div class="wrap hero-body">
      <h1>${x.h1}</h1>
      <p class="hero-lead">${x.lead}</p>
      <div class="lp-cta">${btn(x, 'btn-gold btn-lg', 'topo_whatsapp')}<span class="lp-cta-note">Só para empresas. Valor confirmado antes da coleta.</span></div>
    </div>
  </section>
  <section class="section answer-sec" id="resposta"><div class="wrap split"><h2>${x.answer.q}</h2><p class="answer">${x.answer.a}</p></div></section>
  <section class="section section-paper" id="como-funciona">
    <div class="wrap how">
      <div class="how-head">
        <span class="eyebrow">QUATRO PASSOS</span>
        <h2>Quatro passos até a coleta</h2>
        <p class="section-lead">Sem formulário e sem cadastro. Tudo pela conversa.</p>
        <div style="margin-top:2rem">${btn(x, 'btn-gold', 'passos_whatsapp')}</div>
      </div>
      <ol class="how-list">${x.steps.map((s, i) => `<li><span class="how-n">${String(i + 1).padStart(2, '0')}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('')}</ol>
    </div>
  </section>
  <section class="section section-card" id="servicos">
    <div class="wrap">
      <span class="eyebrow">O QUE SAI HOJE</span>
      <h2>O que a empresa pode enviar?</h2>
      <div class="services">${x.services.map((s, i) => `<a class="service" href="${SITE}${s[2]}"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${s[0]}</h3><p>${s[1]}</p><span class="go">Ver ${s[3]} →</span></a>`).join('')}</div>
    </div>
  </section>
  <section class="section section-paper2" id="prova">
    <div class="wrap">
      <span class="eyebrow">QUEM ESTÁ POR TRÁS</span>
      <h2>Quem está por trás</h2>
      <div class="numbers">${x.facts.map(f => `<div class="number"><strong>${f[0]}</strong><span>${f[1]}</span></div>`).join('')}</div>
      <ul class="checks"><li>Pedidos confirmados por Kauê Brulezzi, dono da empresa, pelo WhatsApp.</li><li>Brulezzi Transportes, CNPJ 40.767.846/0001-76.</li><li>Avenida Andrade Neves, 365, Centro, Campinas-SP.</li><li>Nota fiscal de serviço emitida para a sua empresa.</li><li>Site completo da empresa: ${ext('/', 'motoboycampinas24h.com')}.</li></ul>
    </div>
  </section>
  <section class="prose-sec" id="cobertura"><div class="wrap"><div class="prose prose-split"><div class="prose-row"><h2>Onde coletamos</h2><div><p>${x.coverage}</p><p>Páginas por cidade no site da Brulezzi: ${x.cities.map(c => ext('/' + c[0] + '/', 'motoboy em ' + c[1])).join(', ')}.</p></div></div></div></div></section>
  <section class="section section-paper" id="faq">
    <div class="wrap split split-faq">
      <div class="split-head"><span class="eyebrow">PERGUNTAS FREQUENTES</span>
      <h2>Dúvidas antes de pedir</h2></div>
      <div class="faq-list">${x.faqs.map(f => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</div>
    </div>
  </section>
  ${finalCta(x, x.finalTitle)}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid footer-grid-lp">
    <div>
      <a class="brand" href="/" aria-label="Brulezzi Transportes"><span class="brand-mark">B|T</span><span class="brand-text"><b>Brulezzi</b><small>Transportes · desde 2018</small></span></a>
      <p class="foot-lead">Motoboy expresso para empresas em Campinas, 24 horas, todos os dias. Um serviço da Brulezzi Transportes.</p>
      <p class="muted" style="font-size:.9rem;margin-top:1rem">CNPJ 40.767.846/0001-76<br>Avenida Andrade Neves, 365, Centro, Campinas-SP<br><a href="mailto:comercial@motoboycampinas24h.com">comercial@motoboycampinas24h.com</a></p>
    </div>
    <div><h4>Serviços</h4>${SERVICE_LINKS.map(([h, l]) => ext(h, l)).join('')}</div>
    <div><h4>Empresa</h4>${ext('/', 'Site da Brulezzi')}${ext('/sobre/', 'Sobre')}${ext('/perguntas-frequentes/', 'Perguntas frequentes')}<a href="${MAPS_URL}" target="_blank" rel="noopener noreferrer">Ver no Google Maps</a></div>
  </div>
  <div class="wrap footer-bottom">
    <span>&copy; 2026 Brulezzi Transportes. Todos os direitos reservados. Informações atualizadas em ${TODAY_BR}.</span>
    <div class="privacy-links"><a href="${SITE}/privacidade/">Política de privacidade</a><button type="button" id="privacySettings">Preferências de privacidade</button><button type="button" id="motionToggle" aria-pressed="false">Pausar movimentos</button></div>
  </div>
</footer>
${mobileBar(x)}
${scripts}
</body>
</html>
`;
  fs.mkdirSync(path.join(root, 'expresso'), { recursive: true });
  fs.writeFileSync(path.join(root, 'expresso', 'index.html'), html);
  fs.writeFileSync(path.join(root, 'expresso', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${B}/sitemap.xml\n`);
  fs.writeFileSync(path.join(root, 'expresso', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${B}/</loc><lastmod>2026-12-04</lastmod></url>\n</urlset>\n`);
  console.log('Página B (expresso/) gerada.');
}
