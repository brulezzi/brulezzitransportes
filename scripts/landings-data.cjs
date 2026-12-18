// Textos das landings (uma por serviço e uma por cidade). Edite aqui e rode: node scripts/build-landings.cjs
// Regras: sempre B2B; nada de vaga de motoboy, mototáxi, comida ou flores; sem preço; sem "&" ou aspas nas perguntas (vão para o JSON-LD).

const IMG = {
  aeroportos: ['aeroportos.webp', 'Utilitário branco ao lado de um terminal de carga de aeroporto à noite'],
  amostras: ['amostras.webp', 'Mãos enluvadas colocando tubos de amostra em uma maleta térmica'],
  avenida: ['avenida-noite.webp', 'Avenida movimentada à noite com rastros de luz do trânsito'],
  medicas: ['cargas-medicas.webp', 'Entrega de maleta térmica de transporte na recepção de uma clínica'],
  central: ['central-operacao.webp', 'Mesa de operação com dois monitores mostrando rotas no mapa e fone de atendimento'],
  deposito: ['deposito-frota.webp', 'Moto, van e caminhão baú estacionados na doca de um galpão ao amanhecer'],
  empresas: ['empresas.webp', 'Motoboy com baú na entrada de um edifício comercial ao anoitecer'],
  frota: ['frota.webp', 'Moto e utilitário estacionados em uma rua ao amanhecer'],
  malote: ['malote-cartorio.webp', 'Envelopes lacrados e pasta de documentos sobre o balcão de um cartório'],
  mapa: ['mapa-rota.webp', 'Mapa de cidade com uma rota traçada em dourado'],
  semaforo: ['semaforo-noite.webp', 'Motoboy parado em um semáforo em rua molhada à noite'],
  utilitario: ['veiculo-utilitario.webp', 'Utilitário branco sendo carregado com caixas em uma doca ao entardecer']
};

const FAQ = {
  como: { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página. O assistente automático pergunta o que vai ser levado, o peso, os endereços e o horário. Depois, a equipe indica moto ou utilitário, confere a rota e envia o valor antes da coleta.' },
  horario: { q: 'Atendem de madrugada, fim de semana e feriado?', a: 'Sim. O pedido entra 24 horas, todos os dias, inclusive à noite e em feriados, e o assistente do WhatsApp responde a qualquer hora. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
  nf: { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' },
  comprovante: { q: 'Como sei que a entrega chegou?', a: 'Na entrega, o motoboy ou o motorista do utilitário registra nome, documento e setor de quem recebeu. Esse registro é o seu comprovante. Para saber como está a entrega, pergunte pelo WhatsApp.' },
  contrato: { q: 'Preciso de contrato?', a: 'Não. O pedido avulso dispensa contrato. O contrato mensal é para empresas com entregas recorrentes.' }
};

// Cidades: [slug, nome, imagem, título SEO, descrição, h1, lead, casos, texto local, pergunta da cidade]
const CITY_CASES = (cidade, extra) => [
  { h: 'Documento com hora marcada', p: `Contrato, nota fiscal ou malote que precisa chegar hoje a um escritório, cartório ou unidade em ${cidade}. Vai de moto.` },
  { h: 'Peça parada na operação', p: 'Falta uma peça e a linha está parada. Se cabe na moto, vai de moto. Se não cabe, vai de utilitário.' },
  extra,
  { h: 'Caixas, lotes e equipamentos', p: 'O que não cabe na moto vai de utilitário: Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir. A equipe indica o veículo pelo peso e pelas medidas.' }
];

// Conteúdo local por cidade: bairros e distritos (b), cidades da região (r), texto próprio (html), pergunta local (faq) e páginas vizinhas (near; '/' = Campinas).
const LOCAL = {
  'motoboy-sao-paulo': {
    html: '<h2>Em quais bairros de São Paulo e cidades da Grande SP a Brulezzi coleta?</h2><p>Na capital, as coletas saem de empresas no Centro, no Brás e no Bom Retiro, onde ficam confecções e lojas de atacado, na Avenida Paulista, na Zona Leste (Tatuapé e Mooca), na Zona Sul e na Zona Oeste. Amostra de produto, documento, peça e mercadoria de empresa para empresa seguem de moto; caixas e lotes vão de <a href="/veiculo-utilitario/">utilitário</a>.</p><p>Na Grande São Paulo, o atendimento inclui o ABC (Santo André, São Bernardo do Campo e São Caetano do Sul), Cotia e a Granja Viana, Osasco, Barueri e Alphaville, além de Guarulhos. Informe o endereço com número, e a equipe confirma rota, valor e previsão antes da coleta.</p>',
    faq: { q: 'Tem motoboy para empresas no Brás, no Bom Retiro e na Zona Leste de São Paulo?', a: 'Tem. A Brulezzi Transportes coleta em empresas do Brás, do Bom Retiro, do Centro, da Avenida Paulista e da Zona Leste, e também no ABC, em Cotia, Osasco e Barueri. O atendimento é para empresas, 24 horas, todos os dias, e a equipe confirma valor e previsão pelo WhatsApp antes da coleta.' },
    near: ['motoboy-guarulhos', 'motoboy-jundiai', 'motoboy-santos', '/']
  },
  'motoboy-guarulhos': { near: ['motoboy-sao-paulo', 'motoboy-jundiai', '/'] },
  'motoboy-hortolandia': { b: 'Jardim Amanda, Jardim Rosolém, Remanso Campineiro, Jardim Nova Hortolândia e Centro', near: ['motoboy-sumare', 'motoboy-paulinia', '/'] },
  'motoboy-paulinia': { b: 'Betel, João Aranha, Morumbi, Monte Alegre e Centro', near: ['motoboy-sumare', 'motoboy-hortolandia', '/'] },
  'motoboy-rio-claro': { b: 'Distrito Industrial, Cidade Jardim e Centro', r: 'Santa Gertrudes, Cordeirópolis, Limeira e Piracicaba', near: ['/', 'motoboy-sumare', 'motoboy-sao-paulo'] },
  'motoboy-jundiai': {
    b: 'Distrito Industrial, Eloy Chaves, Vila Arens, Anhangabaú e Centro', r: 'Várzea Paulista, Campo Limpo Paulista, Itupeva, Louveira e Cabreúva',
    faq: { q: 'Vocês atendem Itupeva, Louveira e Várzea Paulista a partir de Jundiaí?', a: 'Sim. Além de Jundiaí, a Brulezzi Transportes coleta em empresas de Itupeva, Louveira, Várzea Paulista, Campo Limpo Paulista e Cabreúva, de moto ou de utilitário, com pedido 24 horas, todos os dias. A equipe confirma rota, valor e previsão pelo WhatsApp, e a nota fiscal vai para a empresa contratante.' },
    near: ['motoboy-vinhedo', 'motoboy-valinhos', 'motoboy-sao-paulo', '/']
  },
  'motoboy-indaiatuba': {
    html: '<h2>Em quais bairros e distritos de Indaiatuba a Brulezzi coleta?</h2><p>As coletas saem de empresas em toda a cidade: Distrito Industrial Domingos Giomi, Recreio Campestre Jóia, American Park Empresarial, Cidade Nova, Jardim Morada do Sol, Itaici, Helvetia e Centro. Mande o endereço com número, e a equipe responde com valor e previsão.</p><p>Além de Campinas e Viracopos, as rotas seguem para Salto, Itu e São Paulo. Peça de reposição, contrato, nota fiscal e malote vão de moto; caixas, lotes e equipamentos vão de utilitário, da Fiorino ao Iveco.</p><h2>Fazem entregas rápidas dentro de Indaiatuba?</h2><p>Fazem. O pedido pode começar e terminar na própria cidade: contrato que vai do Distrito Industrial ao escritório no Centro, peça que sai do fornecedor direto para a linha de produção, nota fiscal que precisa chegar ao cliente antes do fechamento. Você informa os dois endereços e o horário-limite no WhatsApp e recebe o valor por escrito.</p>',
    faq: { q: 'Tem moto boy em Indaiatuba para empresa, com nota fiscal?', a: 'Tem. A Brulezzi Transportes faz o serviço de motoboy para empresas em Indaiatuba e manda utilitário quando a carga não cabe na moto, com nota fiscal para a empresa contratante e comprovante de quem recebeu. As coletas saem dos distritos industriais, do Centro e dos demais bairros, com rotas para Campinas, Viracopos, Salto, Itu e São Paulo.' },
    near: ['/', 'motoboy-valinhos', 'motoboy-vinhedo', 'motoboy-jundiai']
  },
  'motoboy-santos': { b: 'Centro, Valongo, Paquetá, Macuco, Alemoa, Gonzaga e Ponta da Praia', r: 'São Vicente, Guarujá, Cubatão e Praia Grande', near: ['motoboy-sao-paulo', 'motoboy-guarulhos', '/'] },
  'motoboy-sumare': { b: 'Nova Veneza, Matão, Área Cura, Jardim Picerno e Centro', near: ['motoboy-hortolandia', 'motoboy-paulinia', '/'] },
  'motoboy-valinhos': { b: 'Capuava, Joapiranga, Vila Santana, Dois Córregos e Centro', near: ['motoboy-vinhedo', 'motoboy-jundiai', '/'] },
  'motoboy-vinhedo': { b: 'o Distrito Industrial, Capela, Pinheirinho e o Centro', near: ['motoboy-valinhos', 'motoboy-jundiai', '/'] }
};
// Polos (SP capital e Grande SP, Guarulhos, Santos, ABC): textos em landings-polos.cjs
const POLOS = require('./landings-polos.cjs');
Object.assign(LOCAL, POLOS.LOCAL);
function withPolos(list) {
  const polos = POLOS.cities.map(({ imgKey, ...c }) => ({ ...c, img: IMG[imgKey] }));
  const out = list.map(c => polos.find(p => p.slug === c.slug) || c);
  return [...polos.filter(p => !out.includes(p)), ...out];
}
const joinE = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
function localExtra(c, all) {
  const x = LOCAL[c.slug] || {};
  const name = s => s === '/' ? 'Campinas' : all.find(o => o.slug === s).cidade;
  let out = x.html || '';
  const fecho = ['Mande o endereço com número, e a equipe responde com valor e previsão.', 'Com o endereço completo, a equipe já passa valor e previsão na conversa.', 'Mande o endereço com número e receba o valor na conversa.'][c.cidade.length % 3];
  if (x.b) out += `<h2>Em quais bairros de ${c.cidade} a Brulezzi coleta?</h2><p>As coletas saem de empresas de toda a cidade, como ${x.b}.${x.r ? ` Também atendemos ${x.r}.` : ''} ${fecho}</p>`;
  if (x.near) out += `<h2>Quais outras cidades a Brulezzi atende?</h2><p>Veja também ${joinE(x.near.map(s => `<a href="${s === '/' ? '/' : '/' + s + '/'}">motoboy em ${name(s)}</a>`))}. A mesma equipe atende todas essas cidades, com um contato e um faturamento para as unidades da empresa. O atendimento cobre o estado de São Paulo inteiro.</p>`;
  return out;
}

const cities = withPolos([
  {
    slug: 'motoboy-hortolandia', cidade: 'Hortolândia', img: IMG.deposito,
    title: 'Motoboy em Hortolândia para Empresas 24h',
    description: 'Motoboy e utilitário em Hortolândia para empresas: peça, documento e malote de moto; caixas e lotes de utilitário. Pedido 24h; valor antes da coleta.',
    h1: 'Motoboy e utilitário para empresas em Hortolândia',
    lead: 'O fornecedor de Sumaré separou a peça, e a fábrica em Hortolândia espera por ela antes do próximo turno. A Brulezzi Transportes coleta de moto e entrega na portaria. Caixas, lotes e equipamentos vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Indústrias e galpões', p: 'Ferramenta que ficou na outra unidade, documento para assinar na fábrica vizinha. Vai de moto no mesmo dia.' },
    local: '<h2>Como funcionam as coletas entre as indústrias de Hortolândia e Campinas?</h2><p>Hortolândia faz divisa com Campinas e Sumaré e concentra indústrias e galpões. A SP-101 liga a cidade a Campinas, e é por ela que passam as coletas entre as fábricas e os escritórios da região. A chegada à coleta fica em geral entre 15 e 40 minutos.</p><p>Peça avulsa, ferramenta e documento vão de moto. Lote de peças, caixas e equipamento vão de <a href="/veiculo-utilitario/">utilitário</a>, com ajudante quando a empresa pedir. Na conversa, informe peso, medidas, regras de acesso e horário de recebimento da portaria. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Do outro lado da divisa, a mesma equipe atende <a href="/motoboy-sumare/">Sumaré</a>.</p>',
    faq: { q: 'Quanto custa um motoboy em Hortolândia?', a: 'Não há tabela fixa. Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio e o horário. Uma peça entre dois bairros de Hortolândia custa menos que uma rota até São Paulo. O valor chega por escrito no WhatsApp antes da coleta.' },
    faq2: { q: 'Tem motoboy 24 horas em Hortolândia para peça urgente?', a: 'Tem. O pedido entra 24 horas, todos os dias. Informe na conversa a peça, o endereço e o horário de recebimento. De madrugada, o horário da coleta é combinado à parte.' },
    answer: { q: 'Tem motoboy para indústria e galpão em Hortolândia?', a: 'Tem. A Brulezzi Transportes leva peça, ferramenta e documento entre indústrias e galpões de Hortolândia, Campinas e Sumaré, com pedido 24 horas, todos os dias. O que cabe na moto vai de moto; caixas e lotes vão de utilitário, da Fiorino ao Iveco. O valor sai antes da coleta, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Dá para combinar rota fixa entre fábricas de Hortolândia e Campinas?', a: 'Dá. Quem leva peça ou documento toda semana pode combinar rota fixa ou sob demanda no contrato mensal, que é opcional. Informe na conversa o dia, o horário e as regras da portaria. O pedido avulso continua sem contrato.' }
  },
  {
    slug: 'motoboy-paulinia', cidade: 'Paulínia', img: IMG.central,
    title: 'Motoboy e Utilitário em Paulínia 24h para Empresas',
    description: 'Motoboy e utilitário em Paulínia para empresas: documentos, peças, caixas e lotes entre o polo industrial, Campinas e SP. 24h; valor antes da coleta.',
    h1: 'Motoboy e utilitário para empresas em Paulínia',
    lead: 'Laudo para o laboratório, peça de reposição para a planta, lote de embalagem para o depósito. Em Paulínia, a Brulezzi Transportes leva o laudo e a peça de moto, e o lote de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias, avulso ou em rota fixa.',
    extra: { h: 'Polo industrial', p: 'Laudos, contratos, malotes e peças de reposição entre empresas do polo industrial e Campinas.' },
    local: '<h2>Como funciona a entrega empresarial no polo de Paulínia?</h2><p>Paulínia abriga um polo industrial e fica ao lado de Campinas pela SP-332. É uma cidade de empresas grandes, fornecedores e prestadores de serviço, com rotina de contrato, laudo e peça de reposição que muda de endereço no mesmo dia. Documento e peça vão de moto; caixas e material em volume vão de <a href="/veiculo-utilitario/">utilitário</a>.</p><p>A chegada à coleta fica em geral entre 15 e 40 minutos. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Para malote com protocolo, veja <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faq: { q: 'Atendem empresas em área industrial de Paulínia?', a: 'Sim, conforme as regras de acesso de cada local. Área industrial exige autorização, então informe na conversa a portaria, os documentos exigidos para entrar e o horário de recebimento.' },
    faq2: { q: 'Como funciona o serviço de motoboy entre Paulínia e Campinas para uma empresa?', a: 'Você pede a cotação pelo WhatsApp, o assistente reúne carga, endereços e horário, e a equipe indica moto ou utilitário e confirma valor e previsão antes da coleta. Para rota que se repete, existe o contrato mensal opcional.' },
    answer: { q: 'Qual empresa de motoboy atende empresas do polo industrial de Paulínia?', a: 'A Brulezzi Transportes leva laudo, contrato, peça de reposição e malote entre empresas de Paulínia e Campinas, com pedido 24 horas, todos os dias. Documento vai de moto; caixas e lotes vão de utilitário. O valor sai antes da coleta.' },
    faqExtra: { q: 'Dá para enviar laudo e contrato com protocolo entre Paulínia e Campinas?', a: 'Dá. Laudo, contrato e documento com protocolo seguem entre Paulínia e Campinas, com registro de nome, documento e setor de quem recebeu. Informe o destino e o horário-limite na conversa, e a equipe confirma o valor.' }
  },
  {
    slug: 'motoboy-rio-claro', cidade: 'Rio Claro', img: IMG.mapa,
    title: 'Motoboy e Utilitário em Rio Claro 24h para Empresas',
    description: 'Motoboy e utilitário em Rio Claro para empresas: documentos, peças e material técnico, com rota para Campinas. Pedido 24h; valor antes da coleta.',
    h1: 'Motoboy e utilitário para empresas em Rio Claro',
    lead: 'O documento precisa estar em Campinas hoje. O lote de material vai para outra unidade amanhã cedo. Em Rio Claro, a Brulezzi Transportes leva o primeiro de moto e o segundo de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Material cirúrgico e laboratorial', p: 'Documento e instrumental entre empresas do setor em Rio Claro e Campinas. O que pede cuidado especial é avaliado antes.' },
    local: '<h2>Como a Brulezzi atende Rio Claro?</h2><p>Rio Claro fica na Washington Luís (SP-310), que liga a cidade à Anhanguera e a Campinas. A coleta é feita por um parceiro que já está na cidade, e a chegada fica em geral entre 15 e 40 minutos, confirmada por endereço.</p><p>Indústrias, comércio e empresas de material cirúrgico e laboratorial pedem o serviço com mais frequência. Documento e instrumental vão de moto; caixas maiores vão de <a href="/veiculo-utilitario/">utilitário</a>. Veja também <a href="/transporte-cargas-medicas/">cargas de laboratório</a>. Quem tem rota semanal pode fechar o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Atendem empresas de material cirúrgico e laboratorial em Rio Claro?', a: 'Sim, para documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga. Itens com exigência especial, como temperatura controlada, só são aceitos depois dessa avaliação.' },
    faq2: { q: 'Vocês atendem Rio Claro todos os dias ou só em dia marcado?', a: 'Todos os dias. O pedido entra 24 horas, e a equipe confirma rota, valor e previsão antes da coleta. De madrugada, o horário é combinado à parte.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Rio Claro?', a: 'A Brulezzi Transportes atende empresas em Rio Claro com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. Documento e peça vão de moto; caixas e material em volume vão de utilitário, com rota para Campinas. O valor chega antes da coleta.' },
    faqExtra: { q: 'Qual o prazo para entregar em Rio Claro?', a: 'Depende do destino. A equipe confere o endereço e informa a previsão de entrega junto com o valor. Você aprova, e só então a coleta sai.' }
  },
  {
    slug: 'motoboy-jundiai', cidade: 'Jundiaí', img: IMG.deposito,
    title: 'Motoboy em Jundiaí 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em Jundiaí para empresas, 24h: entregas rápidas, coleta programada e rota para Campinas e São Paulo, de moto ou utilitário. Valor antes da coleta.',
    h1: 'Motoboy e utilitário para empresas em Jundiaí',
    lead: 'O lote sai de um centro de distribuição na Anhanguera e precisa chegar à loja da capital até o fim da tarde. O contrato vai para a matriz em Campinas. Em Jundiaí, a Brulezzi Transportes leva o contrato de moto e o lote de utilitário, da Fiorino ao Iveco, em entrega rápida ou coleta programada. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Centros de distribuição', p: 'Lote que troca de unidade, reposição para a loja, documento urgente para a matriz.' },
    local: '<h2>Como funcionam as entregas em Jundiaí, entre a capital e Campinas?</h2><p>Jundiaí fica no meio do caminho entre São Paulo e Campinas, com acesso à Anhanguera e à Bandeirantes. Centros de distribuição, indústrias e transportadoras da cidade pedem coleta programada, lote maior e entrega entre unidades.</p><p>Documento e peça vão de moto. Caixas e lotes vão de <a href="/veiculo-utilitario/">utilitário</a>. Para coleta que se repete toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Na mesma rodovia, veja também <a href="/motoboy-vinhedo/">Vinhedo</a> e <a href="/motoboy-sao-paulo/">São Paulo</a>.</p><h2>Como funcionam as entregas rápidas dentro de Jundiaí?</h2><p>Nem toda coleta sai da cidade. O motoboy leva contrato ao escritório de contabilidade, nota fiscal ao cliente, peça de reposição à unidade do outro lado da cidade ou documento ao cartório no mesmo dia. O pedido dentro de Jundiaí segue o mesmo fluxo: você chama no WhatsApp, informa os dois endereços e o horário-limite, e recebe o valor antes da coleta.</p><p>Para fora da cidade, as rotas seguem para Campinas e para a capital. A <a href="/">sede da Brulezzi fica em Campinas</a>, e o mesmo contato atende as duas pontas, com uma nota fiscal para a empresa contratante.</p>',
    faq: { q: 'Atendem empresas de logística e centros de distribuição em Jundiaí?', a: 'Sim. Atendemos coleta programada entre unidades, lotes e documento urgente, de moto ou de utilitário conforme o volume.' },
    faq2: { q: 'Conseguem fazer entrega rápida em Jundiaí fora do horário comercial?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive à noite e em feriados. A equipe confirma valor e previsão antes da coleta, pelo WhatsApp.' },
    answer: { q: 'Qual empresa de motoboy atende empresas e centros de distribuição em Jundiaí?', a: 'A Brulezzi Transportes atende empresas de Jundiaí com moto para documento e peça, e com utilitário para caixas e lotes. A chegada à coleta fica em geral entre 15 e 40 minutos, e a coleta pode ser programada entre unidades. Os pedidos entram 24 horas, e a equipe confirma o valor antes.' },
    faqPrice: { q: 'Quanto custa um motoboy em Jundiaí?', a: 'Cada rota tem o seu valor. Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio da Anhanguera ou da Bandeirantes e o horário. Um documento entre dois bairros de Jundiaí sai mais barato que uma coleta até Campinas ou a capital. Você manda os endereços pelo WhatsApp e recebe o valor por escrito antes da coleta.' },
    faqExtra: { q: 'Como combinar uma coleta programada entre unidades em Jundiaí?', a: 'Informe pelo WhatsApp as unidades de origem e destino, o dia, o horário e o volume. A equipe indica moto ou utilitário pelo peso e pelas medidas e confirma o valor antes da coleta. Quem repete a rota toda semana pode fechar o contrato mensal, opcional.' }
  },
  {
    slug: 'motoboy-indaiatuba', cidade: 'Indaiatuba', img: IMG.frota,
    title: 'Motoboy em Indaiatuba 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy e utilitário em Indaiatuba para empresas, 24h: entregas rápidas de documento, peça e caixas para Campinas e Viracopos. Valor antes da coleta.',
    h1: 'Motoboy e utilitário em Indaiatuba para empresas',
    lead: 'O documento de embarque precisa chegar a Viracopos antes do fechamento. A peça de reposição vai para uma fábrica em Campinas. Em Indaiatuba, a Brulezzi Transportes leva documento e peça de motoboy; caixas e lotes vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Distritos industriais e Viracopos', p: 'Documentos e peças entre os distritos industriais, Campinas e a região do Aeroporto de Viracopos.' },
    local: '<h2>Como funcionam as entregas rápidas em Indaiatuba e região?</h2><p>Ao longo da SP-75, que liga Indaiatuba a Campinas e passa perto de Viracopos, ficam os distritos industriais da cidade, com fábricas, fornecedores e operações de logística que pedem peça, contrato e malote no mesmo dia.</p><p>Na conversa, informe as regras de acesso do local e o horário de recebimento. Quem despacha carga ou documento pelo aeroporto pode ver a página de <a href="/despacho-aeroportos/">despacho em aeroportos</a>. Para volume maior, veja o <a href="/veiculo-utilitario/">utilitário</a>. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Como contratar motoboy em Indaiatuba para minha empresa?', a: 'Clique em Cotar no WhatsApp e informe carga, endereços e horário. A equipe indica moto ou utilitário, confere a rota e confirma valor e previsão antes da coleta. O pedido avulso dispensa contrato.' },
    faq2: { q: 'Levam documento e peça de Indaiatuba até Campinas e Viracopos?', a: 'Sim. Levamos documentos e peças entre Indaiatuba, Campinas e a região de Viracopos, e também para São Paulo. A entrada em áreas restritas do aeroporto depende de autorização do local.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Indaiatuba?', a: 'A Brulezzi Transportes atende empresas em Indaiatuba com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. A chegada à coleta fica em geral entre 15 e 40 minutos, confirmada caso a caso. As rotas seguem para Campinas, Viracopos e São Paulo. O pedido avulso não exige contrato.' },
    faqPrice: { q: 'Quanto custa um motoboy em Indaiatuba?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. Uma entrega dentro de Indaiatuba custa menos que uma rota até Campinas ou São Paulo. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Dá para combinar rota fixa entre Indaiatuba e Campinas?', a: 'Dá. Para envio toda semana, o contrato mensal fixa dia, horário e paradas, com uma nota fiscal por mês. É opcional: o pedido avulso segue sem contrato.' }
  },
  {
    slug: 'motoboy-sumare', cidade: 'Sumaré', img: IMG.frota,
    title: 'Motoboy em Sumaré: Empresa de Entrega 24h',
    description: 'Empresa de motoboy e utilitário em Sumaré: peça e documento de moto, caixas e lotes de utilitário, com rota para Campinas e Hortolândia. Pedido 24h.',
    h1: 'Motoboy e utilitário para empresas em Sumaré',
    lead: 'A nota fiscal precisa chegar ao cliente em Campinas antes do fechamento, e três caixas de reposição vão para a unidade de Hortolândia. Em Sumaré, a nota vai de motoboy e as caixas vão de utilitário, da Fiorino ao Iveco, com a Brulezzi Transportes. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Coletas entre indústrias', p: 'Peça de linha, nota fiscal e contrato entre indústrias e galpões de Sumaré, Campinas e Hortolândia.' },
    local: '<h2>Como a Brulezzi atende Sumaré, que fica colada em Campinas?</h2><p>A Anhanguera corta Sumaré, e a cidade faz divisa com Campinas e Hortolândia. As indústrias e os galpões daqui trocam material com as vizinhas várias vezes por dia. A chegada à coleta fica em geral entre 15 e 40 minutos.</p><p>Peça e documento vão de moto; lote e equipamento vão de <a href="/veiculo-utilitario/">utilitário</a>, com ajudante quando a empresa pedir. Informe na conversa o endereço, o setor que recebe e o horário. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Quem opera também em <a href="/motoboy-hortolandia/">Hortolândia</a> usa o mesmo contato.</p>',
    faq: { q: 'Levam documentos e peças entre Sumaré e Campinas?', a: 'Sim. Documento e peça vão de moto, e caixas vão de utilitário, entre Sumaré, Campinas e Hortolândia, em entrega avulsa ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Qual empresa de motoboy atende Sumaré todos os dias, inclusive de madrugada?', a: 'A Brulezzi Transportes recebe pedidos 24 horas, todos os dias, inclusive à noite e em feriados. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Sumaré?', a: 'A Brulezzi Transportes manda moto ou utilitário para indústrias e galpões de Sumaré, com pedido 24 horas, todos os dias. Documento e peça vão de moto; caixas e lotes vão de utilitário. O valor chega pelo WhatsApp antes da coleta.' },
    faqExtra: { q: 'Dá para pedir motoboy em Sumaré sem contrato?', a: 'Dá. O pedido avulso não exige contrato: a empresa chama no WhatsApp, recebe o valor e aprova. Quem envia toda semana pode combinar o contrato mensal, que é opcional. A nota fiscal sai para a empresa contratante.' }
  },
  {
    slug: 'motoboy-valinhos', cidade: 'Valinhos', img: IMG.semaforo,
    title: 'Motoboy e Utilitário em Valinhos 24h para Empresas',
    description: 'Motoboy e utilitário em Valinhos para empresas: documentos, malotes e caixas entre Valinhos, Campinas e Vinhedo, avulso ou em rota fixa. Pedido 24h.',
    h1: 'Motoboy e utilitário para empresas em Valinhos',
    lead: 'O malote sai de Valinhos para Campinas toda manhã. As caixas precisam chegar a Vinhedo à tarde. A Brulezzi Transportes leva o malote de moto e as caixas de utilitário, da Fiorino ao Iveco, avulso ou em rota fixa. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Rotina entre unidades', p: 'Documentos e malotes entre unidades de Valinhos, Campinas e Vinhedo, em horário combinado.' },
    local: '<h2>Como funcionam as coletas entre Campinas, Valinhos e Vinhedo?</h2><p>Valinhos fica entre Campinas e Vinhedo, com acesso pela Anhanguera e pela Rodovia Flávio de Carvalho, onde ficam indústrias e comércio da cidade. Para a empresa daqui, quase tudo é rotina curta: o documento do dia, o malote da unidade vizinha, a peça que sai de manhã. Quando a carga não cabe na moto, vai de <a href="/veiculo-utilitario/">utilitário</a>. A chegada à coleta fica em geral entre 15 e 40 minutos.</p><p>Combine frequência, paradas e janela de coleta na conversa. Para rota repetida, o <a href="/motoboy-para-empresas/">contrato mensal</a> evita pedir toda vez. Veja também <a href="/motoboy-vinhedo/">Vinhedo</a> e a <a href="/motoboy-24h/">coleta urgente</a>.</p>',
    faq: { q: 'Dá para combinar rota fixa entre Valinhos, Campinas e Vinhedo?', a: 'Sim. Para demanda recorrente, combinamos rota fixa ou sob demanda, ajustada à rotina da sua empresa.' },
    faq2: { q: 'Tem motoboy em Valinhos para entrega urgente fora do horário comercial?', a: 'Tem. O pedido entra 24 horas, todos os dias. A equipe confirma valor e previsão antes da coleta. De madrugada, o horário é combinado à parte.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Valinhos?', a: 'Malote e documento entre Valinhos, Campinas e Vinhedo saem com a Brulezzi Transportes, que atende empresas com pedido 24 horas, todos os dias, em rota fixa ou sob demanda. Caixas e lotes vão de utilitário, e a equipe envia o valor pelo WhatsApp antes da coleta.' },
    faqExtra: { q: 'Qual veículo leva uma caixa de Valinhos para Campinas?', a: 'Depende de peso e medidas. A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, vai utilitário: Fiorino ou pickup até 550 kg, van ou HR até 1.500 kg e Iveco até 2.000 kg. A equipe indica o veículo pelo WhatsApp antes de confirmar o valor.' }
  },
  {
    slug: 'motoboy-vinhedo', cidade: 'Vinhedo', img: IMG.empresas,
    title: 'Motoboy e Utilitário em Vinhedo 24h para Empresas',
    description: 'Motoboy e utilitário em Vinhedo para empresas: documentos, peças e caixas entre Vinhedo, Valinhos, Campinas e Jundiaí. Pedido 24h; valor antes da coleta.',
    h1: 'Motoboy e utilitário para empresas em Vinhedo',
    lead: 'A fábrica na beira da Anhanguera precisa mandar uma peça para Jundiaí e um contrato para Campinas antes das cinco. Em Vinhedo, a Brulezzi Transportes leva o envelope e a peça pequena de moto, e caixas e lotes de utilitário, da Fiorino ao Iveco. O pedido entra a qualquer hora; de madrugada, o horário da coleta é combinado.',
    extra: { h: 'Indústrias nas rodovias', p: 'Documentos e peças entre empresas da Anhanguera e da Bandeirantes e as cidades de Valinhos e Campinas.' },
    local: '<h2>Como a Brulezzi coleta em empresas na beira da rodovia em Vinhedo?</h2><p>Vinhedo fica na Anhanguera, entre Valinhos e Jundiaí, com acesso à Bandeirantes. Muitas empresas ficam à beira da pista, com saída para Campinas de um lado e para Jundiaí e a capital do outro. A chegada à coleta fica em geral entre 15 e 40 minutos.</p><p>Documento e peça avulsa vão de moto. Caixas, lotes e equipamentos vão de <a href="/veiculo-utilitario/">utilitário</a>, com ajudante quando a empresa pedir. Informe o volume e as regras de recebimento na conversa. Para as cidades vizinhas, veja <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-valinhos/">Valinhos</a>.</p>',
    faq: { q: 'Levam documentos entre Vinhedo, Valinhos e Campinas?', a: 'Sim. Documento e peça vão de moto, e caixas vão de utilitário, em entrega avulsa ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Quanto custa o serviço de motoboy em Vinhedo?', a: 'O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe o confirma por escrito na conversa, antes da coleta, e a Brulezzi emite nota fiscal para a empresa contratante.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Vinhedo?', a: 'A Brulezzi Transportes atende empresas de Vinhedo todos os dias, com pedido a qualquer hora; de madrugada, o horário da coleta é combinado. Documento e peça vão de moto para Valinhos, Campinas ou Jundiaí. Carga mais pesada vai de utilitário. Você recebe o valor antes da coleta.' },
    faqExtra: { q: 'Dá para pedir uma coleta de Vinhedo para a capital?', a: 'Dá. A Brulezzi atende todo o estado de São Paulo, e a rota para a capital segue pela Anhanguera ou pela Bandeirantes. A equipe confirma rota, valor e previsão por endereço antes da coleta.' }
  }
]).map((c, i, all) => ({
  path: '/' + c.slug + '/',
  code: 'site-cidade-' + c.slug.replace('motoboy-', ''),
  waText: `Olá! Quero cotar um motoboy para minha empresa em ${c.cidade}.`,
  title: c.title, description: c.description,
  crumb: 'Motoboy para empresas em ' + c.cidade,
  eyebrow: 'Coletas para empresas · ' + c.cidade,
  h1: c.h1, lead: c.lead, img: c.img,
  casesTitle: 'O que a Brulezzi leva em ' + c.cidade + '?',
  howTitle: 'Como cotar um motoboy em ' + c.cidade + ' pelo WhatsApp?',
  faqTitle: 'Quais as dúvidas mais comuns sobre motoboy em ' + c.cidade + '?',
  answer: c.answer,
  cases: CITY_CASES(c.cidade, c.extra),
  local: c.local + localExtra(c, all),
  faqs: [c.faq, c.faq2, c.faqPrice, c.faqExtra, (LOCAL[c.slug] || {}).faq, FAQ.como, FAQ.horario, FAQ.comprovante].filter(Boolean),
  finalTitle: 'Coleta em ' + c.cidade + ' hoje?',
  serviceType: 'Motoboy e utilitário para empresas',
  areaServed: [c.cidade, 'Campinas']
}));

const services = [
  {
    path: '/motoboy-24h/', code: 'site-motoboy-urgente',
    waText: 'Olá! Preciso de um motoboy urgente para minha empresa.',
    title: 'Motoboy e Utilitário Urgentes 24h para Empresas',
    description: 'Motoboy e utilitário urgentes para empresas em Campinas e SP: documento, peça, caixas e lotes que precisam sair hoje. Pedido 24h, valor antes da coleta.',
    crumb: 'Motoboy urgente em Campinas', eyebrow: 'Coleta urgente · Campinas e todo o estado de SP',
    h1: 'Motoboy e utilitário urgentes 24 horas para empresas em Campinas',
    lead: 'Documento, peça ou lote de caixas que não pode esperar. O envelope sai de moto, e a carga maior sai de utilitário, da Fiorino ao Iveco. O pedido entra a qualquer hora, todos os dias; de madrugada, o horário da coleta é combinado. O valor chega antes da coleta.',
    answer: { q: 'Qual empresa de motoboy atende empresas em Campinas 24 horas?', a: 'A Brulezzi Transportes recebe pedidos de empresas 24 horas, todos os dias, de moto e de utilitário. Em Campinas, a chegada à coleta fica entre 15 e 30 minutos; nas outras cidades do corredor, em geral entre 15 e 40. De madrugada, o horário é combinado à parte. O assistente do WhatsApp responde a qualquer hora, e a equipe manda o valor antes da coleta.' },
    howTitle: 'Como pedir uma coleta urgente pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre coleta urgente?',
    img: IMG.semaforo,
    casesTitle: 'O que as empresas costumam mandar com urgência?',
    cases: [
      { h: 'Peça parada na operação', p: 'Componente ou ferramenta que precisa chegar hoje para a produção não parar. Se cabe na moto, vai de moto.' },
      { h: 'Documento com horário-limite', p: 'Contrato, nota fiscal ou malote que precisa chegar antes do fechamento do destino. Vai de moto.' },
      { h: 'Lote para hoje', p: 'Caixas, estoque ou equipamento que precisa trocar de unidade no mesmo dia. Vai de Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir. Para HR e Iveco, a equipe confirma a disponibilidade e o horário junto com o valor.' },
      { h: 'Pedido fora do expediente', p: 'À noite, no sábado, no domingo ou no feriado, o assistente do WhatsApp recebe o pedido. De madrugada, a equipe combina o horário da coleta.' }
    ],
    local: '<h2>O que evita atraso na portaria?</h2><p>Urgência para na portaria. Se o prédio pede cadastro, se a doca fecha às 17h ou se só um setor pode receber, avise na conversa. Assim o motoboy ou o motorista não perde tempo na porta.</p><p>Para conhecer cada veículo, veja o <a href="/veiculo-utilitario/">utilitário</a>. Quando a urgência vira rotina, o <a href="/motoboy-para-empresas/">contrato mensal</a> fixa rota e horário. Para entender o que entra no valor, leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy em Campinas</a>.</p>',
    faqs: [
      { q: 'Preciso de uma coleta urgente agora. Como peço?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página, e o assistente pergunta carga, peso, endereços e horário. A equipe confere a rota e envia o valor.' },
      { q: 'O motoboy 24 horas atende de madrugada, fim de semana e feriado?', a: 'Sim. O pedido entra todos os dias, a qualquer hora. De madrugada, o horário da coleta é combinado à parte, antes de ela sair.' },
      { q: 'Quanto tempo leva a entrega?', a: 'Depende da rota. A equipe informa a previsão de entrega junto com o valor, antes da coleta.' },
      { q: 'Carga grande também sai com urgência?', a: 'Sai, de utilitário: Fiorino, pickup, van, HR ou Iveco. Informe peso e medidas, e a equipe indica o veículo. Caminhão não entra na coleta urgente: só com frete agendado, com data e valor combinados antes.' },
      { q: 'Como sei que a entrega chegou?', a: 'Na entrega, o motoboy ou o motorista do utilitário registra nome, documento e setor de quem recebeu. Esse registro é o seu comprovante. Para saber como está a entrega, pergunte pelo WhatsApp.' },
      { q: 'Preciso de contrato para pedir com urgência?', a: 'Não. O pedido avulso não exige contrato. Quem tem urgência recorrente pode combinar o contrato mensal, que é opcional, com rota e horário fixos.' }
    ],
    finalTitle: 'Tem uma coleta urgente agora?',
    serviceType: 'Motoboy e utilitário urgente para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/veiculo-utilitario/', code: 'site-utilitario',
    waText: 'Olá! Quero cotar um utilitário para minha empresa.',
    title: 'Frete com Utilitário em Campinas e SP: Fiorino a Iveco',
    description: 'Frete com utilitário para empresas em Campinas e todo o estado de SP: Fiorino, pickup, van, HR e Iveco, com ajudante se precisar. Valor antes da coleta.',
    crumb: 'Veículo utilitário', eyebrow: 'Fiorino · pickup · van · HR · Iveco',
    h1: 'Frete com Fiorino, van e utilitário para empresas em Campinas e SP',
    lead: 'Quando a carga não cabe na moto, vai de utilitário. A Brulezzi Transportes manda Fiorino, pickup, van, HR ou Iveco para caixas, lotes e equipamentos, com ajudante quando a empresa pedir. Atende Campinas e todo o estado de São Paulo, com pedido 24 horas e valor antes da coleta.',
    answer: { q: 'Qual empresa faz frete com utilitário para empresas em Campinas?', a: 'A Brulezzi Transportes faz frete com Fiorino, pickup, van, HR e Iveco para empresas em Campinas e no estado de SP. A equipe indica o veículo pelo peso e pelas medidas e confirma o valor antes da coleta.' },
    howTitle: 'Como pedir um frete com utilitário pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre frete com utilitário?',
    img: IMG.utilitario,
    casesTitle: 'Quando a empresa deve usar utilitário em vez de moto?',
    cases: [
      { h: 'Lote numa coleta só', p: 'Várias caixas que sairiam em muitas viagens de moto vão juntas numa Fiorino, pickup ou van.' },
      { h: 'Caixas e equipamentos', p: 'Carga que não cabe na moto ou que precisa ir com cuidado, com ajudante quando a empresa pedir.' },
      { h: 'Transferência entre unidades', p: 'Estoque e material entre filiais, depósitos e fornecedores, de van, HR ou Iveco conforme o volume.' },
      { h: 'Coleta programada', p: 'Rota com dia e horário fixos, no contrato mensal ou pedido a pedido.' }
    ],
    local: '<h2>Quanto cada utilitário carrega?</h2><p>Peso e medidas definem o veículo. A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, vai utilitário:</p><ul><li>Fiorino ou pickup: até 550 kg, para algumas caixas ou um equipamento.</li><li>Van ou HR: até 1.500 kg, para lote de mercadoria e transferência entre unidades.</li><li>Iveco: até 2.000 kg, para a carga maior do dia a dia.</li></ul><p>Fiorino, picape (pickup) e van atendem caixas e lotes menores; HR e Iveco entram quando o lote é maior. Passou do Iveco, a Brulezzi faz caminhão com frete agendado. Data, rota e valor são combinados antes, e esse frete não sai como coleta na hora. O guia <a href="/blog/motoboy-utilitario-ou-caminhao/">moto ou utilitário: qual escolher</a> explica a diferença, incluindo quando a carga já pede caminhão.</p><h2>O que informar para cotar o utilitário?</h2><p>Na conversa, diga o peso aproximado, as medidas, o número de volumes, os dois endereços com número, o horário de recebimento e se há escada, doca ou portaria. Avise também se precisa de ajudante. Com isso, a equipe escolhe o veículo e envia o valor antes da coleta.</p><p>A coleta é feita por um parceiro que já está na cidade. Em Campinas, a chegada fica em geral entre 15 e 30 minutos; nas outras cidades do corredor, entre 15 e 40, sempre confirmada conforme o veículo. De madrugada, o horário é combinado à parte. O utilitário atende o estado de São Paulo inteiro, como <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-indaiatuba/">Indaiatuba</a>. Se a empresa carrega toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faqs: [
      { q: 'Qual a diferença entre frete de Fiorino e frete de van?', a: 'O tamanho do lote. A Fiorino serve para algumas caixas ou um equipamento. A van vai fechada e leva um lote com muitas caixas. Mande peso e medidas, e a equipe indica o veículo.' },
      { q: 'O frete com utilitário tem ajudante para carregar?', a: 'Tem, quando a empresa pede. Diga na conversa que precisa de ajudante, e a equipe confirma junto com o valor.' },
      { q: 'Vocês fazem carreto para empresa?', a: 'Fazem. Carreto de caixas, mercadoria, equipamento e estoque entre unidades, de Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir. O atendimento é só para empresas, com nota fiscal para o CNPJ.' },
      { q: 'Vocês fazem frete com caminhão?', a: 'Fazem, com frete agendado. Para carga maior que a do Iveco, a equipe combina data, rota e valor antes. O caminhão não sai como coleta na hora; para o dia a dia, a Brulezzi trabalha com moto e utilitário.' },
      { q: 'Fazem transferência entre filiais e depósitos?', a: 'Sim. Levamos mercadoria e material entre filiais, depósitos e fornecedores, pedido a pedido ou em rota programada.' },
      { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' }
    ],
    finalTitle: 'Carga grande para hoje?',
    serviceType: 'Frete com veículo utilitário para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/transporte-cargas-medicas/', code: 'site-laboratorio',
    waText: 'Olá! Quero cotar o transporte de material de laboratório ou clínica.',
    title: 'Transporte de Material de Laboratório e Clínica',
    description: 'Documentos e material de laboratório, cirúrgico e hospitalar em Campinas e no estado de SP. Amostra, exame e carga especial passam por avaliação antes.',
    crumb: 'Cargas de laboratório e clínica', eyebrow: 'Laboratórios e clínicas · Campinas e todo o estado de SP',
    h1: 'Transporte de material de laboratório e clínica em Campinas',
    lead: 'Documentos, instrumentais e material comum entre clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar. Volume pequeno vai de moto; caixas de material vão de utilitário. Amostra, exame e carga especial passam por avaliação antes de qualquer valor ou previsão.',
    answer: { q: 'Qual empresa transporta material de laboratório e clínica em Campinas?', a: 'A Brulezzi Transportes leva documentos e material cirúrgico e hospitalar comum entre clínicas, laboratórios, centros de diagnóstico e fornecedores de material hospitalar, em Campinas e no estado de SP. Amostra, exame e carga refrigerada, biológica ou especial passam por avaliação antes. Os pedidos chegam 24 horas, todos os dias, e valor e previsão saem depois da avaliação.' },
    howTitle: 'Como pedir o transporte de material de laboratório pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre transporte de material de clínica?',
    img: IMG.medicas,
    casesTitle: 'Para quem é o transporte de material de laboratório e clínica?',
    cases: [
      { h: 'Laboratórios de análises', p: 'Coleta e entrega de material comum e documentos entre unidades e parceiros.' },
      { h: 'Clínicas e diagnóstico', p: 'Materiais e documentos entre clínicas, centros de diagnóstico e laboratórios.' },
      { h: 'Material cirúrgico', p: 'Instrumentais e material comum entre fornecedores, clínicas e hospitais.' },
      { h: 'Material hospitalar', p: 'Caixas de material hospitalar comum e documentos para clínicas e hospitais, de moto ou de utilitário conforme o volume.' }
    ],
    local: '<h2>Por que cada carga é avaliada antes da coleta?</h2><p>Cada carga tem requisitos próprios. Por isso a equipe avalia o material antes de informar valor ou prazo, e carga refrigerada ou biológica só entra depois de avaliação específica. Material comum e documentos seguem o fluxo normal, de moto ou de utilitário conforme o volume.</p><p>Na conversa, descreva o tipo de material, sem dados de pacientes. Antes do primeiro envio, leia <a href="/blog/transporte-exames-laboratoriais-seguranca/">o que combinar antes de enviar material de laboratório</a>. Para rotina semanal, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Em Rio Claro, o pedido segue o mesmo fluxo: <a href="/motoboy-rio-claro/">motoboy em Rio Claro</a>.</p>',
    faqs: [
      { q: 'Vocês fazem transporte de material de laboratório?', a: 'Sim, depois de avaliar os requisitos de cada carga. Atendemos laboratórios, clínicas, centros de diagnóstico e empresas de material cirúrgico e hospitalar, para documentos e material comum. Amostra e exame passam por avaliação antes.' },
      { q: 'Vocês transportam amostras biológicas?', a: 'Amostra biológica passa por avaliação específica antes de qualquer valor ou prazo. Descreva o material na conversa, sem dados de pacientes, e a equipe diz se a carga pode ser aceita.' },
      { q: 'Vocês atendem farmácia?', a: 'Não. O foco são clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar.' },
      { q: 'Como peço a cotação do transporte de material de laboratório e clínica?', a: 'Clique em Cotar no WhatsApp e descreva o tipo de material, os endereços e o horário. A equipe avalia a carga e, se for aceita, envia valor e previsão antes da coleta.' },
      { q: 'Atendem fora do horário comercial?', a: 'Recebemos pedidos 24 horas, todos os dias. Carga que exige avaliação só tem valor e prazo confirmados depois dela.' },
      { q: 'Posso mandar dados de pacientes na conversa do WhatsApp?', a: 'Não. Descreva só o tipo de material, os endereços e o horário. A conversa não precisa de nome nem de dado de paciente. A equipe avalia a carga e informa se ela pode ser aceita.' }
    ],
    finalTitle: 'Material para levar hoje?',
    serviceType: 'Transporte de material de laboratório e clínica', areaServed: ['Campinas', 'Rio Claro', 'São Paulo']
  },
  {
    path: '/malote-cartorio/', code: 'site-malote-cartorio',
    waText: 'Olá! Quero cotar malote ou entrega em cartório para minha empresa.',
    title: 'Malote e Motoboy para Cartório em Campinas',
    description: 'Malote e entrega de documentos em cartório, entre Campinas e São Paulo, para escritórios de advocacia e contabilidade. Comprovante de quem recebeu.',
    crumb: 'Malote e cartório', eyebrow: 'Malote e cartório · Campinas e São Paulo',
    h1: 'Malote e motoboy para cartório, com comprovante de entrega',
    lead: 'Petições, procurações e contratos vão de moto; caixas de arquivo e documentação em volume vão de utilitário. Entre escritório, cartório e unidades, com horário combinado e registro de quem recebeu.',
    answer: { q: 'Qual empresa faz motoboy e malote para cartório entre Campinas e São Paulo?', a: 'Escritórios de advocacia e de contabilidade usam a Brulezzi Transportes para malote e cartório entre Campinas e São Paulo, com petição, procuração, contrato e documento fiscal. O horário é combinado, e na entrega fica o registro de nome, documento e setor de quem recebeu. A equipe confirma o valor antes da coleta.' },
    img: IMG.malote,
    casesTitle: 'Para quem é o motoboy e malote para cartório?',
    cases: [
      { h: 'Escritórios de advocacia', p: 'Petições, procurações e contratos com horário-limite de protocolo.' },
      { h: 'Escritórios de contabilidade', p: 'Documentos fiscais e societários entre escritório, clientes e órgãos.' },
      { h: 'Malote entre unidades', p: 'Documentos que vão e voltam entre Campinas e São Paulo toda semana.' },
      { h: 'Rota fixa de cartório', p: 'Demanda diária com contrato mensal e uma nota fiscal por mês.' }
    ],
    local: '<h2>Como funciona o malote entre escritório, unidade e cartório?</h2><p>Informe o ponto de coleta, o destino (escritório, unidade ou cartório) e o horário. A equipe confere a disponibilidade e confirma valor e previsão antes de fechar. Na entrega, fica o registro de nome, documento e setor de quem recebeu. Para saber como está a entrega, pergunte pelo WhatsApp.</p><p>Com demanda diária, o <a href="/motoboy-para-empresas/">contrato mensal</a> com rota fixa de cartório reúne tudo em uma única nota por mês, em vez de uma por corrida. Para caixas de arquivo, veja o <a href="/veiculo-utilitario/">utilitário</a>. Documento com protocolo para hoje? Veja o <a href="/motoboy-24h/">motoboy urgente</a>. Para a ponta paulistana da rota, veja <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>.</p>',
    faqs: [
      { q: 'Fazem malote entre Campinas e São Paulo?', a: 'Sim. A rota é combinada por horário e frequência, com atualizações pelo WhatsApp e registro de quem recebeu.' },
      { q: 'Vocês levam documentos ao cartório e retiram no balcão?', a: 'Sim. Levamos o documento ao cartório e trazemos de volta para a empresa contratante. Informe cartório, documento e horário na conversa, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Atendem escritórios de advocacia e de contabilidade?', a: 'Sim. Escritórios de advocacia e contabilidade estão entre os principais usuários do serviço.' },
      { q: 'É possível ter uma rota fixa diária de cartório?', a: 'Sim. Para demanda recorrente, fechamos contrato mensal com rota fixa ou sob demanda.' },
      { q: 'Como peço a cotação de um malote?', a: 'Clique em Cotar no WhatsApp. O assistente pergunta o que será levado, endereços e horário, e a equipe envia o valor antes da coleta.' },
      { q: 'Preciso enviar o conteúdo do documento na conversa do WhatsApp?', a: 'Não. Informe só o tipo de documento, o destino, os endereços e o horário. A equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Documento para protocolar hoje?',
    serviceType: 'Malote e entrega de documentos em cartório', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/despacho-aeroportos/', code: 'site-aeroporto',
    waText: 'Olá! Quero cotar um despacho de carga em aeroporto.',
    title: 'Motoboy para Despacho em Viracopos, Congonhas e Guarulhos',
    description: 'Documento de desembaraço, nota fiscal e carga urgente perto de Viracopos, Congonhas e Guarulhos. Motoboy e utilitário, valor antes da coleta.',
    crumb: 'Despacho em aeroportos', eyebrow: 'Viracopos · Congonhas · Guarulhos',
    h1: 'Motoboy para despacho em Viracopos, Congonhas e Guarulhos',
    lead: 'Documento de desembaraço, nota fiscal, amostra ou peça que precisa chegar antes do fechamento de um embarque. O que cabe na moto vai de moto; volume maior vai de utilitário, da Fiorino ao Iveco, até o terminal.',
    answer: { q: 'Qual empresa de motoboy faz despacho para Viracopos, Congonhas e Guarulhos?', a: 'Para despacho perto de Viracopos, Congonhas e Guarulhos, a Brulezzi Transportes leva documento de desembaraço, nota fiscal de importação e exportação, amostra e peça antes do fechamento do embarque. A equipe confirma a previsão por endereço antes da coleta. Os pedidos entram 24 horas, todos os dias.' },
    img: IMG.aeroportos,
    casesTitle: 'O que a Brulezzi entrega perto dos aeroportos?',
    cases: [
      { h: 'Desembaraço aduaneiro', p: 'Documento entre empresa, despachante e terminal de carga.' },
      { h: 'Nota fiscal de importação e exportação', p: 'Documentação com prazo apertado para liberar ou embarcar a carga.' },
      { h: 'Amostra para inspeção', p: 'Amostra de produto para análise antes da liberação.' },
      { h: 'Peça antes do embarque', p: 'Material urgente que precisa chegar antes do fechamento do voo.' }
    ],
    local: '<h2>Como é a cobertura em Viracopos, Congonhas e Guarulhos?</h2><p>Atendemos os três aeroportos. Viracopos fica em Campinas, perto de Indaiatuba. Congonhas fica na zona sul de São Paulo. Em Guarulhos, atendemos empresas que operam perto do terminal de cargas.</p><p>Informe na conversa o horário-limite do embarque ou do terminal. Detalhes por cidade: <a href="/motoboy-guarulhos/">motoboy em Guarulhos</a>, <a href="/motoboy-indaiatuba/">motoboy em Indaiatuba</a> e <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>. Quem despacha toda semana pode usar o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faqs: [
      { q: 'Vocês atendem empresas perto de Viracopos, Congonhas e Guarulhos?', a: 'Sim. Informe material, endereços e horário, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Fazem entrega de documentos para despachante aduaneiro?', a: 'Sim. Levamos documento de desembaraço, nota fiscal e outros papéis entre empresa, despachante e terminal de carga.' },
      { q: 'O motoboy entra na área restrita do aeroporto?', a: 'A entrada em área restrita depende de autorização do local. Informe na conversa o ponto exato de entrega e os documentos exigidos.' },
      { q: 'Posso contratar rota fixa se opero perto de um aeroporto todos os dias?', a: 'Sim. Volume recorrente perto de qualquer um dos três aeroportos entra no contrato mensal empresarial, com uma nota fiscal por mês.' },
      { q: 'Atendem fora do horário comercial, perto do horário do embarque?', a: 'Recebemos pedidos 24 horas, todos os dias. Informe o horário-limite do embarque, e a equipe confirma a coleta antes de ela sair.' },
      { q: 'Dá para levar uma carga maior que a moto até o aeroporto?', a: 'Dá, conforme o peso. A moto leva até 25 kg. Acima disso, Fiorino ou pickup levam até 550 kg, van ou HR até 1.500 kg e o Iveco até 2.000 kg. Informe medidas, endereço e horário-limite do embarque, e a equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Embarque com hora marcada?',
    serviceType: 'Coleta e despacho de carga em aeroportos', areaServed: ['Campinas', 'Indaiatuba', 'São Paulo', 'Guarulhos']
  },
  {
    path: '/motoboy-para-empresas/', code: 'site-contrato-mensal',
    waText: 'Olá! Quero conversar sobre contrato mensal de entregas para minha empresa.',
    title: 'Motoboy Empresarial com Contrato Mensal em Campinas',
    description: 'Motoboy empresarial com contrato mensal: rota fixa ou sob demanda, de moto ou utilitário, uma nota fiscal por mês e planilha das entregas.',
    crumb: 'Contrato mensal para empresas', eyebrow: 'Contrato mensal · Campinas e SP',
    h1: 'Motoboy empresarial com contrato mensal',
    lead: 'Rota fixa ou sob demanda, de moto e de utilitário, com uma nota fiscal por mês e planilha de todas as entregas do período. Sem motoboy na folha e sem contrato longo para começar.',
    answer: { q: 'Qual empresa oferece motoboy empresarial com contrato mensal em Campinas?', a: 'A Brulezzi Transportes oferece contrato mensal de motoboy e utilitário em Campinas e no estado de SP. É opcional: o pedido avulso não exige contrato. Quem entrega toda semana combina rota fixa ou sob demanda, recebe uma nota fiscal por mês com planilha das entregas, e o valor é confirmado antes da coleta.' },
    img: IMG.empresas,
    casesTitle: 'Para quem serve o contrato mensal de motoboy?',
    cases: [
      { h: 'Escritórios', p: 'Advocacia e contabilidade, com malote, documentos e cartório todo dia.' },
      { h: 'Clínicas e laboratórios', p: 'Documentos e material cirúrgico e hospitalar; amostra e exame com avaliação prévia.' },
      { h: 'Indústria e comércio', p: 'Coletas e distribuição recorrente entre unidades e fornecedores, de moto ou de utilitário.' },
      { h: 'Distribuidoras e comércio exterior', p: 'Reposição entre unidades e documentos urgentes perto dos aeroportos.' }
    ],
    local: '<h2>Qual a diferença entre ter motoboy na folha e fechar contrato mensal?</h2><p>Um motoboy contratado pela empresa traz salário, encargos, manutenção da moto e combustível. Um utilitário próprio soma motorista, veículo parado e manutenção. No contrato mensal, esse custo sai da sua folha, e a Brulezzi organiza a operação com a rede de parceiros. Se a entrega é todo dia no mesmo horário, fechamos uma rota fixa. Se varia, a corrida sai sob demanda, quando a empresa chama.</p><p>Nos dois modelos, a empresa recebe uma nota fiscal por mês, com planilha de todas as entregas, e comprovante com nome, documento e setor de quem recebeu. Urgência pontual é atendida como corrida avulsa, com o <a href="/motoboy-24h/">motoboy urgente</a>. Carga maior vai de <a href="/veiculo-utilitario/">utilitário</a>, e a rotina de escritório está em <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faqs: [
      { q: 'Como funciona o contrato mensal de motoboy para empresa?', a: 'Você chama no WhatsApp e informa o volume médio de entregas. Com ele, definimos se rota fixa ou sob demanda faz mais sentido. Não tem contrato longo para assinar antes de começar.' },
      { q: 'Qual o volume mínimo para fechar contrato mensal?', a: 'Não há volume mínimo fixo. A equipe faz a conta com o seu volume real e mostra se o mensal sai mais em conta que o avulso.' },
      { q: 'Posso trocar de modalidade depois?', a: 'Pode. Se o volume da empresa mudar, rota fixa e sob demanda podem ser ajustadas. O contrato acompanha a operação.' },
      { q: 'A nota fiscal sai por corrida ou por mês?', a: 'Por mês. Emitimos uma nota fiscal mensal, não uma por corrida, acompanhada de planilha com os dados de todas as entregas do período para conferência.' },
      { q: 'O contrato mensal inclui utilitário?', a: 'Inclui. A mesma rotina pode usar moto para documento e utilitário para caixas e lotes, e tudo entra na nota fiscal do mês.' },
      { q: 'O contrato mensal de motoboy vale para empresas com unidades em cidades diferentes?', a: 'Vale. A Brulezzi atende Campinas e todo o estado de São Paulo, 24 horas, todos os dias, e o contrato pode ligar unidades de cidades diferentes, como a capital e Campinas, com um contato e um faturamento. A equipe confirma rota e valor pelo WhatsApp antes da coleta.' }
    ],
    finalTitle: 'Sua empresa entrega toda semana?',
    serviceType: 'Contrato mensal de motoboy e utilitário para empresas', areaServed: ['Campinas', 'São Paulo']
  }
];

const home = {
  path: '/', code: 'site-home', home: true,
  waText: 'Olá! Vim pelo site da Brulezzi e quero cotar um transporte para minha empresa.',
  title: 'Motoboy em Campinas 24h para Empresas | Brulezzi Transportes',
  description: 'Motoboy e utilitário em Campinas para empresas, 24h: documento e peça de moto; caixas e lotes de Fiorino, pickup, van, HR ou Iveco. Valor antes da coleta.',
  h1: 'Motoboy e utilitário em Campinas para empresas,<br><span class="text-gold">pedido a qualquer hora.</span>',
  lead: 'Do envelope que vai de moto à carga que enche um Iveco. A Brulezzi Transportes atende empresas de Campinas e de todo o estado de São Paulo com motoboy e utilitário: Fiorino, pickup, van, HR e Iveco. O pedido entra a qualquer hora; de madrugada, o horário da coleta é combinado. O valor chega pelo WhatsApp antes da coleta.',
  answer: { q: 'Quem faz motoboy e utilitário para empresas em Campinas a qualquer hora?', a: 'A Brulezzi Transportes. Atendemos empresas de Campinas e de todo o estado de São Paulo desde 2018 e já passamos de 500 empresas atendidas. Documento, malote e peça pequena vão de moto. Caixas, lotes e equipamentos vão de utilitário. O pedido entra 24 horas, todos os dias, e de madrugada o horário da coleta é combinado. O valor vem pelo WhatsApp (19) 99244-5953 antes da coleta.' },
  howTitle: 'Como pedir motoboy ou utilitário pelo WhatsApp?',
  faqTitle: 'Quais as dúvidas mais comuns antes de pedir uma coleta?',
  casesTitle: 'O que as empresas mandam no dia a dia?',
  cases: [
    { h: 'Documento com horário-limite', p: 'Contrato, nota fiscal ou malote que precisa chegar antes do fechamento do destino. Vai de moto.' },
    { h: 'Peça parada na operação', p: 'Componente ou ferramenta que precisa chegar hoje para a produção não parar. Se cabe na moto, vai de moto.' },
    { h: 'Caixas e lotes numa coleta só', p: 'Mercadoria que sairia em várias viagens de moto vai de uma vez, numa Fiorino, pickup ou van.' },
    { h: 'Equipamento e transferência', p: 'Equipamento e estoque entre filial, depósito e fornecedor vão de HR ou Iveco, com ajudante quando a empresa pedir.' }
  ],
  local: '<h2>Quando a carga vai de moto e quando vai de utilitário?</h2><p>Vai de moto o que pesa até 25 kg e cabe numa caixa de até 45 x 30 x 70 cm: documento, envelope, malote, peça pequena, amostra. É a escolha para o que tem horário-limite e pouco volume. Veja o <a href="/motoboy-24h/">motoboy urgente</a>.</p><p>Vai de utilitário o que passa disso. Fiorino e pickup levam até 550 kg; van e HR, até 1.500 kg; o Iveco, até 2.000 kg. É o caso de caixas, lotes, equipamentos e transferência entre unidades, com ajudante quando a empresa pedir. Para carga maior que a do Iveco, há caminhão com frete agendado, com data e valor combinados antes. Detalhes na página do <a href="/veiculo-utilitario/">utilitário</a>.</p><h2>Quem faz a coleta?</h2><p>Um parceiro que já está na cidade da coleta. A Brulezzi Transportes trabalha com uma rede de mais de 5.000 parceiros cadastrados, de moto e de utilitário, e a equipe escolhe quem sai pelo endereço e pelo tipo de carga.</p><p>Quem envia toda semana pode fechar o <a href="/motoboy-para-empresas/">contrato mensal</a>, com uma nota fiscal por mês. Quem pede de vez em quando chama no WhatsApp, sem contrato. Para entender o que entra no valor, leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy em Campinas</a>.</p><h2>Em quais bairros e cidades a Brulezzi coleta?</h2><p>Em Campinas, as coletas saem de empresas em toda a cidade: Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, o Distrito Industrial de Campinas, o Techno Park e a região do Aeroporto de Viracopos. As rotas usam a Anhanguera, a Bandeirantes, a Dom Pedro I e a Santos Dumont (SP-75).</p><p>Na região de Campinas, há página própria para <a href="/motoboy-indaiatuba/">Indaiatuba</a>, <a href="/motoboy-sumare/">Sumaré</a>, <a href="/motoboy-hortolandia/">Hortolândia</a>, <a href="/motoboy-paulinia/">Paulínia</a>, <a href="/motoboy-valinhos/">Valinhos</a> e <a href="/motoboy-vinhedo/">Vinhedo</a>. Mais longe, a mesma equipe atende <a href="/motoboy-jundiai/">Jundiaí</a>, <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-guarulhos/">Guarulhos</a>, <a href="/motoboy-barueri/">Barueri</a>, <a href="/motoboy-osasco/">Osasco</a>, <a href="/motoboy-santo-andre/">Santo André</a>, <a href="/motoboy-sao-bernardo-do-campo/">São Bernardo do Campo</a>, <a href="/motoboy-rio-claro/">Rio Claro</a> e <a href="/motoboy-santos/">Santos</a>.</p>',
  faqs: [
    { q: 'Vocês têm motoboy e utilitário em Campinas 24 horas?', a: 'Temos. O pedido entra 24 horas, todos os dias, inclusive à noite, no fim de semana e em feriados, de moto ou de utilitário. O assistente do WhatsApp responde a qualquer hora. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
    { q: 'Como contratar motoboy ou utilitário em Campinas?', a: 'Clique em Cotar no WhatsApp. O assistente pergunta o que vai ser levado, o peso, os endereços e o horário. A equipe indica moto ou utilitário, confere a rota e envia o valor antes da coleta. Pedido avulso não exige contrato.' },
    { q: 'Fazem entregas rápidas em Campinas no mesmo dia?', a: 'Fazem. Documento, peça e malote saem de moto; caixas e lotes saem de utilitário, no mesmo dia. De madrugada, o horário da coleta é combinado à parte. O valor chega pelo WhatsApp antes da coleta.' },
    { q: 'Vocês fazem frete com Fiorino ou van em Campinas?', a: 'Fazem. Quando a carga não cabe na moto, a Brulezzi manda Fiorino, pickup, van, HR ou Iveco. Fiorino e pickup levam até 550 kg; van e HR, até 1.500 kg. Mande peso e medidas pelo WhatsApp, e o valor chega antes da coleta.' },
    { q: 'Moto boy, motoboy e motofrete são o mesmo serviço?', a: 'São. Os três nomes descrevem a entrega de moto. A Brulezzi Transportes usa a moto para o que cabe nela e o utilitário para o resto, sempre para empresas.' },
    { q: 'Como é calculado o valor da entrega?', a: 'Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio e o horário. Um envelope de moto custa menos que um lote de Iveco. Não há tabela: a equipe confere a rota e envia o valor pelo WhatsApp antes da coleta.' },
    { q: 'O utilitário tem ajudante para carregar?', a: 'Tem, quando a empresa pede. Avise na conversa, junto com peso, medidas e número de volumes, e a equipe confirma o ajudante com o valor.' },
    { q: 'Vocês atendem fora de Campinas?', a: 'Atendem. A Brulezzi cobre o estado de São Paulo inteiro, com coleta feita por um parceiro que já está na cidade. Rio de Janeiro, Paraná e Santa Catarina são combinados à parte.' },
    { q: 'Vocês emitem nota fiscal e comprovante de entrega?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Na entrega, o motoboy ou o motorista do utilitário registra nome, documento e setor de quem recebeu.' },
    { q: 'Qual a previsão de chegada à coleta?', a: 'Em Campinas, de 15 a 30 minutos. Nas outras cidades do corredor, como São Paulo, Guarulhos, Santos, Jundiaí, Limeira e Rio Claro, em geral de 15 a 40 minutos. De madrugada, em cidade distante ou fora de rota, o horário é combinado à parte. O tempo de entrega depende da rota.' },
    { q: 'Onde fica a Brulezzi Transportes e qual é o CNPJ?', a: 'A Brulezzi Transportes fica na Avenida Andrade Neves, 365, Centro, Campinas-SP, e atende empresas. O CNPJ é 40.767.846/0001-76. A nota fiscal é emitida para a empresa contratante, e a cotação sai pelo WhatsApp (19) 99244-5953, com valor confirmado antes da coleta.' }
  ],
  finalTitle: 'Tem uma coleta para hoje?'
};

// Páginas de conteúdo: mantêm o texto, trocam só cabeçalho, chamada final, rodapé e barra do celular.
const content = [
  ['blog/index.html', 'site-blog', 'blog'],
  ['blog/motoboy-utilitario-ou-caminhao/index.html', 'site-blog-utilitario-ou-caminhao', 'artigo sobre moto ou utilitário'],
  ['blog/quanto-custa-motoboy-campinas/index.html', 'site-blog-quanto-custa', 'artigo sobre quanto custa motoboy'],
  ['blog/transporte-exames-laboratoriais-seguranca/index.html', 'site-blog-exames-laboratoriais', 'artigo sobre material de laboratório'],
  ['centro-de-conhecimento/index.html', 'site-conhecimento', 'centro de conhecimento'],
  ['centro-de-conhecimento/bastidores/index.html', 'site-conhecimento-bastidores', 'bastidores'],
  ['centro-de-conhecimento/glossario/index.html', 'site-conhecimento-glossario', 'glossário'],
  ['perguntas-frequentes/index.html', 'site-perguntas', 'perguntas frequentes'],
  ['sobre/index.html', 'site-sobre', 'página sobre a empresa'],
  ['privacidade/index.html', 'site-privacidade', 'página de privacidade']
].map(([file, code, label]) => ({ file, code, waText: `Olá! Vim pelo site da Brulezzi (${label}) e quero cotar um transporte para minha empresa.` }));

// Página B: site de uma página só, servido em www.motoboyexpressocampinas.com (pasta expresso/). Texto próprio, sem copiar a home.
const expresso = {
  code: 'site-expresso',
  waText: 'Olá! Vim pelo site Motoboy Expresso Campinas e quero cotar uma coleta para minha empresa.',
  title: 'Motoboy Expresso em Campinas 24h para Empresas | Brulezzi',
  description: 'Motoboy expresso em Campinas para empresas, 24h: documento, peça e malote de moto; carga maior de utilitário. Valor pelo WhatsApp antes da coleta.',
  h1: 'Motoboy expresso em Campinas,<br><span class="text-gold">24 horas, para empresas.</span>',
  lead: 'Documento, peça ou malote que precisa sair hoje vai de moto. Se a carga não couber, vai de utilitário, da Fiorino ao Iveco. Chame no WhatsApp, responda quatro perguntas e receba o valor antes de a coleta sair.',
  answer: { q: 'O que é o motoboy expresso da Brulezzi em Campinas?', a: 'É a coleta e entrega no mesmo dia para empresas de Campinas, feita pela Brulezzi Transportes, que opera desde 2018. Vai de moto, ou de utilitário quando a carga não cabe na moto. O pedido entra pelo WhatsApp (19) 99244-5953, 24 horas, todos os dias. A chegada à coleta em Campinas fica entre 15 e 30 minutos, confirmada caso a caso, e o valor é enviado antes da coleta.' },
  steps: [
    ['Chame no WhatsApp', 'O pedido entra a qualquer hora, inclusive à noite, no fim de semana e em feriado. De madrugada, o horário da coleta é combinado.'],
    ['Responda quatro perguntas', 'O que vai ser levado, o peso, os endereços com número e o horário.'],
    ['Aprove o valor', 'A equipe confere a rota e envia valor e previsão. Você aprova, e a coleta sai.'],
    ['Receba o comprovante', 'Na entrega fica o registro de nome, documento e setor de quem recebeu.']
  ],
  services: [
    ['Entrega no mesmo dia em Campinas', 'Documento, peça e pequeno volume entre empresas da cidade.', '/motoboy-24h/', 'motoboy urgente 24 horas'],
    ['Malote e cartório', 'Malote entre Campinas e São Paulo, avulso ou toda semana, e documento com horário-limite em cartório.', '/malote-cartorio/', 'malote e cartório'],
    ['Carga maior que uma moto', 'Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir.', '/veiculo-utilitario/', 'frete com utilitário']
  ],
  facts: [['2018', 'ano em que a Brulezzi começou a operar'], ['+500', 'empresas atendidas'], ['+5.000', 'parceiros cadastrados']],
  coverage: 'Em Campinas, as coletas saem de empresas no Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, no Distrito Industrial e na região de Viracopos. Fora da cidade, a mesma equipe atende todo o estado de São Paulo, com coleta feita por um parceiro que já está na cidade. Rio de Janeiro, Paraná e Santa Catarina são combinados à parte.',
  cities: [['motoboy-indaiatuba', 'Indaiatuba'], ['motoboy-sumare', 'Sumaré'], ['motoboy-hortolandia', 'Hortolândia'], ['motoboy-paulinia', 'Paulínia'], ['motoboy-valinhos', 'Valinhos'], ['motoboy-vinhedo', 'Vinhedo'], ['motoboy-jundiai', 'Jundiaí'], ['motoboy-sao-paulo', 'São Paulo'], ['motoboy-guarulhos', 'Guarulhos'], ['motoboy-barueri', 'Barueri'], ['motoboy-osasco', 'Osasco'], ['motoboy-santo-andre', 'Santo André'], ['motoboy-sao-bernardo-do-campo', 'São Bernardo do Campo'], ['motoboy-santos', 'Santos'], ['motoboy-rio-claro', 'Rio Claro']],
  faqs: [
    { q: 'O motoboy expresso atende pessoa física?', a: 'Não. O atendimento é só para empresas, com nota fiscal de serviço emitida para o CNPJ contratante. Não fazemos mototáxi nem entrega de comida.' },
    { q: 'Quanto custa uma entrega expressa em Campinas?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta, e você decide.' },
    { q: 'Em quanto tempo o motoboy chega para coletar?', a: 'Em Campinas, a chegada à coleta fica entre 15 e 30 minutos, confirmada caso a caso conforme endereço e horário. Nas outras cidades do corredor, em geral entre 15 e 40. De madrugada, o horário é combinado à parte, e o tempo de entrega depende da rota.' },
    { q: 'Vocês levam malote de Campinas para São Paulo no mesmo dia?', a: 'Levamos. O malote pode ser avulso ou em rota que se repete, com horário combinado e registro de quem recebeu. Informe origem, destino e horário-limite na conversa, e a equipe confirma valor e previsão antes da coleta.' },
    { q: 'Precisa de contrato para pedir?', a: 'Não. O pedido avulso não exige contrato. Quem envia toda semana pode combinar o contrato mensal, que é opcional, com uma nota fiscal de serviço por mês.' }
  ],
  finalTitle: 'Precisa enviar algo hoje?'
};

module.exports = { home, services, cities, content, IMG, expresso };
