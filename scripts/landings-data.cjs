// Textos das landings (uma por serviço e uma por cidade). Edite aqui e rode: node scripts/build-landings.cjs
// Regras: sempre B2B; nada de vaga de motoboy, mototáxi, comida ou flores; sem preço; sem "&" ou aspas nas perguntas (vão para o JSON-LD).

const IMG = {
  aeroportos: ['aeroportos.webp', 'Utilitário branco ao lado de um terminal de carga de aeroporto à noite'],
  amostras: ['amostras.webp', 'Mãos enluvadas colocando tubos de amostra em uma maleta térmica'],
  avenida: ['avenida-noite.webp', 'Avenida movimentada à noite com rastros de luz do trânsito'],
  medicas: ['cargas-medicas.webp', 'Entrega de maleta térmica de transporte na recepção de uma clínica'],
  central: ['central-operacao.webp', 'Atendimento da operação pelo computador'],
  deposito: ['deposito-frota.webp', 'Moto e utilitário em um depósito'],
  empresas: ['empresas.webp', 'Motoboy com baú na entrada de um edifício comercial ao anoitecer'],
  frota: ['frota.webp', 'Moto e utilitário estacionados em uma rua ao amanhecer'],
  malote: ['malote-cartorio.webp', 'Envelopes lacrados e pasta de documentos sobre o balcão de um cartório'],
  mapa: ['mapa-rota.webp', 'Mapa de cidade com uma rota traçada em dourado'],
  semaforo: ['semaforo-noite.webp', 'Motoboy parado em um semáforo em rua molhada à noite'],
  utilitario: ['veiculo-utilitario.webp', 'Utilitário branco sendo carregado com caixas em uma doca ao entardecer']
};

const FAQ = {
  como: { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página. Um assistente automático pergunta carga, peso, endereços e horário, e a equipe confere a rota e envia o valor antes da coleta.' },
  horario: { q: 'Atendem de madrugada, fim de semana e feriado?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive à noite e em feriados. O assistente do WhatsApp responde a qualquer hora, e a equipe confirma valor e coleta com você antes de ela sair.' },
  nf: { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' },
  comprovante: { q: 'Como sei que a entrega chegou?', a: 'Na entrega, o motoboy registra nome, documento e setor de quem recebeu. Esse registro é o comprovante, e você pede atualizações pelo WhatsApp durante a operação.' },
  contrato: { q: 'Preciso de contrato?', a: 'Não. O pedido avulso dispensa contrato. O contrato mensal é para empresas com entregas recorrentes.' }
};

// Cidades: [slug, nome, imagem, título SEO, descrição, h1, lead, casos, texto local, pergunta da cidade]
const CITY_CASES = (cidade, extra) => [
  { h: 'Documento com hora marcada', p: `Contrato, nota ou malote que precisa chegar hoje a um escritório, cartório ou unidade em ${cidade}.` },
  { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar antes de a linha ou o atendimento parar.' },
  extra,
  { h: 'Volume maior que uma moto', p: 'Caixas e equipamentos vão de utilitário, com ajudante quando a empresa pedir. A equipe indica o veículo pelo peso e pelas medidas.' }
];

// Conteúdo local por cidade: bairros e distritos (b), cidades da região (r), texto próprio (html), pergunta local (faq) e páginas vizinhas (near; '/' = Campinas).
const LOCAL = {
  'motoboy-sao-paulo': {
    html: '<h2>Em quais bairros de São Paulo e cidades da Grande SP a Brulezzi coleta?</h2><p>Na capital, as coletas saem de empresas no Centro, no Brás e no Bom Retiro, onde ficam confecções e lojas de atacado, na Avenida Paulista, na Zona Leste (Tatuapé e Mooca), na Zona Sul e na Zona Oeste. Amostra de produto, documento, peça e mercadoria de empresa para empresa seguem de moto; caixas e lotes vão de <a href="/veiculo-utilitario/">utilitário</a>.</p><p>Na Grande São Paulo, o atendimento inclui o ABC (Santo André, São Bernardo do Campo e São Caetano do Sul), Cotia e a Granja Viana, Osasco, Barueri e Alphaville, além de Guarulhos. Informe o endereço com número, e a equipe confirma rota, valor e previsão antes da coleta.</p>',
    faq: { q: 'Tem motoboy para empresas no Brás, no Bom Retiro e na Zona Leste de São Paulo?', a: 'Tem. A Brulezzi Transportes coleta em empresas do Brás, do Bom Retiro, do Centro, da Avenida Paulista e da Zona Leste, e também no ABC, em Cotia, Osasco e Barueri. O atendimento é para empresas, 24 horas por dia, e a equipe confirma valor e previsão pelo WhatsApp antes de a coleta sair.' },
    near: ['motoboy-guarulhos', 'motoboy-jundiai', 'motoboy-santos', '/']
  },
  'motoboy-guarulhos': { near: ['motoboy-sao-paulo', 'motoboy-jundiai', '/'] },
  'motoboy-hortolandia': { b: 'Jardim Amanda, Jardim Rosolém, Remanso Campineiro, Jardim Nova Hortolândia e Centro', near: ['motoboy-sumare', 'motoboy-paulinia', '/'] },
  'motoboy-paulinia': { b: 'Betel, João Aranha, Morumbi, Monte Alegre e Centro', near: ['motoboy-sumare', 'motoboy-hortolandia', '/'] },
  'motoboy-rio-claro': { b: 'Distrito Industrial, Cidade Jardim e Centro', r: 'Santa Gertrudes, Cordeirópolis, Limeira e Piracicaba', near: ['/', 'motoboy-sumare', 'motoboy-sao-paulo'] },
  'motoboy-jundiai': {
    b: 'Distrito Industrial, Eloy Chaves, Vila Arens, Anhangabaú e Centro', r: 'Várzea Paulista, Campo Limpo Paulista, Itupeva, Louveira e Cabreúva',
    faq: { q: 'Vocês atendem Itupeva, Louveira e Várzea Paulista a partir de Jundiaí?', a: 'Sim. Além de Jundiaí, a Brulezzi Transportes coleta em empresas de Itupeva, Louveira, Várzea Paulista, Campo Limpo Paulista e Cabreúva, de moto ou utilitário, 24 horas por dia. A equipe confirma rota, valor e previsão pelo WhatsApp antes de a coleta sair, e a nota fiscal vai para a empresa contratante.' },
    near: ['motoboy-vinhedo', 'motoboy-valinhos', 'motoboy-sao-paulo', '/']
  },
  'motoboy-indaiatuba': {
    html: '<h2>Em quais bairros e distritos de Indaiatuba a Brulezzi coleta?</h2><p>As coletas saem de empresas em toda a cidade: Distrito Industrial Domingos Giomi, Recreio Campestre Jóia, American Park Empresarial, Cidade Nova, Jardim Morada do Sol, Itaici, Helvetia e Centro. Informe o endereço com número, e a equipe confirma rota, valor e previsão antes de a coleta sair.</p><p>De Indaiatuba, as rotas seguem para Campinas e Viracopos pela SP-75, e também para Salto, Itu e São Paulo. Peça de reposição, contrato, nota fiscal e malote vão de moto; caixas e lotes vão de utilitário.</p><h2>Fazem entregas rápidas dentro de Indaiatuba?</h2><p>Fazem. O pedido pode começar e terminar na própria cidade: contrato que vai do Distrito Industrial ao escritório no Centro, peça que sai do fornecedor direto para a linha de produção, nota fiscal que precisa chegar ao cliente antes do fechamento. Você informa os dois endereços e o horário-limite no WhatsApp e recebe o valor antes de a coleta sair.</p>',
    faq: { q: 'Tem moto boy em Indaiatuba para empresa, com nota fiscal?', a: 'Tem. A Brulezzi Transportes faz o serviço de moto boy (motoboy) para empresas em Indaiatuba, 24 horas por dia, com nota fiscal para a empresa contratante e comprovante de quem recebeu. As coletas saem dos distritos industriais, do Centro e dos demais bairros, com rotas para Campinas, Viracopos, Salto, Itu e São Paulo.' },
    near: ['/', 'motoboy-valinhos', 'motoboy-vinhedo', 'motoboy-jundiai']
  },
  'motoboy-santos': { b: 'Centro, Valongo, Paquetá, Macuco, Alemoa, Gonzaga e Ponta da Praia', r: 'São Vicente, Guarujá, Cubatão e Praia Grande', near: ['motoboy-sao-paulo', 'motoboy-guarulhos', '/'] },
  'motoboy-sumare': { b: 'Nova Veneza, Matão, Área Cura, Jardim Picerno e Centro', near: ['motoboy-hortolandia', 'motoboy-paulinia', '/'] },
  'motoboy-valinhos': { b: 'Capuava, Macuco, Joapiranga, Vila Santana, Dois Córregos e Centro', near: ['motoboy-vinhedo', 'motoboy-jundiai', '/'] },
  'motoboy-vinhedo': { b: 'Capela, Pinheirinho, Marambaia, Distrito Industrial e Centro', near: ['motoboy-valinhos', 'motoboy-jundiai', '/'] }
};
const joinE = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
function localExtra(c, all) {
  const x = LOCAL[c.slug] || {};
  const name = s => s === '/' ? 'Campinas' : all.find(o => o.slug === s).cidade;
  let out = x.html || '';
  if (x.b) out += `<h2>Em quais bairros de ${c.cidade} a Brulezzi coleta?</h2><p>As coletas saem de empresas em toda a cidade, como ${x.b}.${x.r ? ` Na região, o atendimento inclui ${x.r}.` : ''} Informe o endereço com número, e a equipe confirma rota, valor e previsão antes de a coleta sair.</p>`;
  if (x.near) out += `<h2>Quais outras cidades a Brulezzi também atende?</h2><p>Veja também ${joinE(x.near.map(s => `<a href="${s === '/' ? '/' : '/' + s + '/'}">motoboy em ${name(s)}</a>`))}. A mesma equipe atende todas essas cidades, com um contato e um faturamento para as unidades da empresa. O atendimento cobre o estado de São Paulo inteiro.</p>`;
  return out;
}

const cities = [
  {
    slug: 'motoboy-sao-paulo', cidade: 'São Paulo', img: IMG.avenida,
    title: 'Motoboy em São Paulo 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em São Paulo para empresas, 24h. Quem coleta já está na capital e costuma chegar em 15 a 40 min. De moto a Iveco, com valor antes e nota fiscal.',
    h1: 'Motoboy para empresas em São Paulo',
    lead: 'Documento, peça e malote entre empresas de São Paulo, 24 horas. Quem coleta é um motoboy parceiro que já está na capital. Quando a carga não cabe na moto, vai de utilitário.',
    extra: { h: 'Rota capital e interior', p: 'Escritório na capital e fábrica em Campinas ou Jundiaí: um fornecedor, um contato e um faturamento para as duas pontas.' },
    local: '<h2>Quem faz a coleta da Brulezzi em São Paulo?</h2><p>A coleta é feita por um motoboy parceiro que já trabalha na capital. Ninguém sai de Campinas para buscar a sua carga. Por isso a chegada para coletar costuma levar de 15 a 40 minutos, conforme o bairro e o trânsito. De madrugada, ou em endereço muito afastado, o horário é combinado à parte. A sede da Brulezzi fica em Campinas e cuida do pedido, da nota fiscal e do acompanhamento pelo WhatsApp.</p><p>Quando a carga não cabe na moto, a mesma equipe envia Fiorino, pickup, van, HR ou Iveco, conforme peso e medidas.</p><h2>Como uma empresa de motoboy atende a capital e o interior?</h2><p>A ligação com Campinas passa pela Anhanguera ou pela Bandeirantes, e na capital as marginais Tietê e Pinheiros distribuem as rotas. Os motoboys parceiros coletam em empresas da Barra Funda, da Avenida Paulista, da Faria Lima, da região da Berrini e de Congonhas, onde ficam sedes, escritórios de serviço e laboratórios.</p><p>Quem despacha perto do aeroporto vê <a href="/motoboy-guarulhos/">motoboy em Guarulhos</a> e <a href="/despacho-aeroportos/">despacho em aeroportos</a>. Para a rota fixa entre as duas cidades, há o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Minha empresa tem operação em São Paulo e em Campinas. Dá para contratar um fornecedor só?', a: 'Sim. A mesma empresa atende as duas regiões, com um único contato e um único faturamento. Você não precisa de um fornecedor para São Paulo e outro para Campinas.' },
    faq2: { q: 'Quanto tempo o motoboy demora para chegar à coleta em São Paulo?', a: 'Em geral, de 15 a 40 minutos, porque a coleta é feita por motoboy parceiro que já está na capital. O bairro e o trânsito mudam esse tempo, e a equipe confirma a previsão pelo WhatsApp antes de a coleta sair. De madrugada ou em endereço muito afastado, o horário é combinado à parte.' },
    faqPrice: { q: 'Quanto custa um motoboy em São Paulo?', a: 'O valor depende da distância, do veículo, das paradas, da espera, do retorno e do horário. Uma entrega entre dois bairros vizinhos custa menos que uma travessia da cidade ou uma rota até Campinas. Você manda os endereços pelo WhatsApp e recebe o valor por escrito antes de a coleta sair, com nota fiscal para a empresa.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em São Paulo 24 horas?', a: 'A Brulezzi Transportes atende empresas da capital 24 horas por dia, com motoboy parceiro que já está em São Paulo. O motoboy costuma chegar à coleta em 15 a 40 minutos, conforme o bairro e o trânsito, e a carga maior vai de Fiorino, pickup, van, HR ou Iveco. O valor é enviado pelo WhatsApp antes da coleta, com nota fiscal para a empresa.' },
    faqExtra: { q: 'A Brulezzi coleta na Avenida Paulista, na Faria Lima e na Berrini?', a: 'Sim. Os motoboys parceiros coletam em empresas da Barra Funda, da Avenida Paulista, da Faria Lima, da região da Berrini e de Congonhas, onde ficam sedes, escritórios de serviço e laboratórios. Informe o endereço com número, e a equipe confirma rota, valor e previsão antes da coleta. O trânsito muda o tempo até a coleta.' }
  },
  {
    slug: 'motoboy-guarulhos', cidade: 'Guarulhos', img: IMG.aeroportos,
    title: 'Motoboy em Guarulhos para Empresas | Despacho no GRU',
    description: 'Empresa de motoboy em Guarulhos: documento de despacho, peça e carga urgente, inclusive perto do GRU. Valor e previsão confirmados antes da coleta.',
    h1: 'Motoboy para empresas em Guarulhos',
    lead: 'Documento de despacho, peça e carga urgente entre Guarulhos, a capital e Campinas, inclusive perto do terminal de cargas do GRU.',
    extra: { h: 'Despacho perto do GRU', p: 'Documento de desembaraço, amostra de produto e carga urgente entre empresa, despachante e terminal de cargas. Área restrita depende de autorização do local.' },
    local: '<h2>Como é o atendimento da Brulezzi em Guarulhos?</h2><p>Guarulhos fica entre a Rodovia Presidente Dutra e a Fernão Dias, na saída da capital para o Vale do Paraíba e Minas, e abriga o Aeroporto Internacional, com terminal de cargas. Despachantes, importadores, indústrias e transportadoras da cidade têm rotina de documento, amostra de produto e peça com hora marcada.</p><p>Atendemos empresas dentro e fora da região do aeroporto. Sede em Campinas e filial ou cliente em Guarulhos? Você tem um contato e um faturamento para as duas pontas. Veja também <a href="/despacho-aeroportos/">despacho em aeroportos</a>.</p><h2>Quem pede motoboy em Guarulhos?</h2><p>Despachantes e importadores levam documento de desembaraço e nota fiscal até o terminal. Clínicas, laboratórios e empresas de material cirúrgico e hospitalar enviam documentos e material comum pelo <a href="/transporte-cargas-medicas/">transporte de material de laboratório</a>. Amostra e exame passam por avaliação antes. Escritórios e indústrias mandam contrato, malote e peça de reposição, e quem precisa de protocolo usa <a href="/malote-cartorio/">malote e cartório com comprovante</a>. Para volume maior que uma moto, há o <a href="/veiculo-utilitario/">utilitário</a>.</p><p>A empresa está em Cumbica, Bonsucesso, Vila Galvão, no Centro ou em outro bairro? Informe o endereço na conversa e a equipe confirma a coleta, o valor e a previsão antes de a rota sair. Para entregas recorrentes, o <a href="/motoboy-para-empresas/">contrato mensal</a> reúne tudo num faturamento só. A base fica em <a href="/motoboy-24h/">Campinas</a>.</p>',
    faq: { q: 'Fazem coleta e despacho perto do aeroporto de cargas GRU?', a: 'Sim. Levamos documento de desembaraço aduaneiro, amostra de produto e carga urgente entre empresa, despachante e o terminal de cargas do GRU. A entrada em áreas restritas depende de autorização do local.' },
    answer: { q: 'Qual empresa de motoboy atende empresas de Guarulhos perto do aeroporto de cargas?', a: 'Perto do terminal de cargas do GRU, a Brulezzi Transportes leva documento de desembaraço, amostra de produto e carga urgente de empresas de Guarulhos para a capital e Campinas, 24 horas por dia. Guarulhos fica entre a Rodovia Presidente Dutra e a Fernão Dias. Área restrita depende de autorização do local, e o valor sai antes da coleta.' },
    faqExtra: { q: 'Quais empresas de Guarulhos mais pedem motoboy?', a: 'Despachantes e importadores levam documento de desembaraço e nota fiscal até o terminal. Clínicas e laboratórios enviam documentos e material comum, e amostra e exame passam por avaliação antes. Escritórios e indústrias mandam contrato, malote e peça de reposição. Cada pedido recebe o valor pelo WhatsApp antes de a coleta sair.' }
  },
  {
    slug: 'motoboy-hortolandia', cidade: 'Hortolândia', img: IMG.deposito,
    title: 'Motoboy em Hortolândia para Empresas 24h',
    description: 'Motoboy em Hortolândia para empresas: peças, documentos e malotes, em entrega dedicada ou rota recorrente. 24h; valor e previsão antes da coleta.',
    h1: 'Motoboy para empresas em Hortolândia',
    lead: 'Peça que não pode esperar, documento com hora marcada e malote entre Hortolândia, Campinas e Sumaré, com atendimento 24 horas.',
    extra: { h: 'Indústrias e galpões', p: 'Peças e documentos entre indústrias e galpões de Hortolândia, Campinas e Sumaré, pela SP-101.' },
    local: '<h2>Como funciona o motoboy entre as indústrias de Hortolândia e Campinas?</h2><p>Hortolândia faz divisa com Campinas e Sumaré e concentra indústrias e galpões. A SP-101 liga a cidade a Campinas, e é por ela que passam as coletas de peça, ferramenta e documento entre as fábricas e os escritórios da região.</p><p>Na conversa, informe dimensões, regras de acesso e horário de recebimento da portaria. Para volume maior, veja o <a href="/veiculo-utilitario/">utilitário</a>. Para rota fixa, o <a href="/motoboy-para-empresas/">contrato mensal</a>. Do outro lado da divisa, <a href="/motoboy-sumare/">motoboy em Sumaré</a>.</p>',
    faq: { q: 'Levam peças entre Hortolândia, Campinas e Sumaré?', a: 'Sim. Levamos peças e documentos entre indústrias e galpões dessas cidades, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Existe serviço de motoboy 24 horas em Hortolândia para peça parada?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias. Informe na conversa a peça, o endereço e o horário de recebimento, e a equipe confirma valor e previsão antes da coleta sair.' },
    answer: { q: 'Existe empresa de motoboy para indústrias e galpões em Hortolândia?', a: 'Sim, a Brulezzi Transportes leva peça, ferramenta e documento entre indústrias e galpões de Hortolândia, Campinas e Sumaré, pela SP-101, a qualquer hora e todos os dias. A coleta sai de moto ou utilitário, conforme peso e medidas. A equipe confirma o valor antes da coleta, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Dá para combinar rota fixa entre fábricas de Hortolândia e Campinas?', a: 'Dá. Quem leva peça ou documento toda semana pode combinar rota fixa ou sob demanda no contrato mensal, que é opcional. Informe na conversa o dia, o horário e as regras da portaria. O pedido avulso continua sem contrato.' }
  },
  {
    slug: 'motoboy-paulinia', cidade: 'Paulínia', img: IMG.central,
    title: 'Motoboy em Paulínia para Empresas 24h',
    description: 'Motoboy em Paulínia para empresas: documentos, malotes e peças entre o polo industrial, Campinas e São Paulo. 24h; valor antes da coleta.',
    h1: 'Motoboy para empresas em Paulínia',
    lead: 'Documento, malote e peça entre empresas de Paulínia, Campinas e São Paulo, com atendimento 24 horas e rota recorrente para o polo industrial.',
    extra: { h: 'Polo industrial', p: 'Documentos e malotes entre empresas do polo industrial e Campinas. Áreas industriais exigem autorização do local.' },
    local: '<h2>Como funciona a entrega empresarial no polo de Paulínia?</h2><p>Paulínia abriga um polo industrial e fica ao lado de Campinas pela SP-332. É uma cidade de empresas grandes, fornecedores e prestadores de serviço, com rotina de contrato, laudo e peça de reposição que muda de endereço no mesmo dia.</p><p>Antes da coleta, informe portaria, documentos exigidos para entrar e horário de recebimento, porque áreas industriais exigem autorização do local. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Para malote com protocolo, o <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faq: { q: 'Atendem empresas em área industrial de Paulínia?', a: 'Sim, conforme as regras de acesso de cada local. Áreas industriais exigem autorização, então informe portaria, documentos exigidos e horário de recebimento na conversa.' },
    faq2: { q: 'Como funciona o serviço de motoboy entre Paulínia e Campinas para uma empresa?', a: 'Você pede a cotação pelo WhatsApp, o assistente reúne carga, endereços e horário, e a equipe confirma valor e previsão antes da coleta. Para rota que se repete, existe o contrato mensal opcional.' },
    answer: { q: 'Qual empresa de motoboy atende empresas do polo industrial de Paulínia?', a: 'Laudo, contrato, peça de reposição e malote entre empresas de Paulínia e Campinas, pela SP-332, saem com a Brulezzi Transportes 24 horas por dia, todos os dias. Em área industrial, a entrada depende da autorização do local, então portaria e documentos exigidos entram na conversa. O valor sai antes da coleta.' },
    faqExtra: { q: 'Dá para enviar laudo e contrato com protocolo entre Paulínia e Campinas?', a: 'Dá. Laudo, contrato e documento com protocolo seguem entre Paulínia e Campinas, com registro de nome, documento e setor de quem recebeu. Informe o destino e o horário-limite na conversa, e a equipe confirma o valor antes de a coleta sair.' }
  },
  {
    slug: 'motoboy-rio-claro', cidade: 'Rio Claro', img: IMG.mapa,
    title: 'Motoboy em Rio Claro: Entrega para Empresas 24h',
    description: 'Motoboy em Rio Claro para empresas: documentos, peças e material técnico, com rota para Campinas. Atendimento 24h; previsão antes da coleta.',
    h1: 'Motoboy para empresas em Rio Claro',
    lead: 'Motoboy e utilitário para documento, peça e material técnico em Rio Claro, com rota recorrente para Campinas e atendimento 24 horas.',
    extra: { h: 'Material cirúrgico e laboratorial', p: 'Documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga.' },
    local: '<h2>Como a Brulezzi atende Rio Claro, a noroeste de Campinas?</h2><p>Rio Claro fica na Washington Luís (SP-310), mais distante que as cidades do eixo da Anhanguera. Por isso a coleta e o ponto de entrega são combinados com antecedência, e a previsão sai por endereço.</p><p>Indústrias, comércio e empresas de material cirúrgico e laboratorial pedem o serviço com mais frequência. Veja <a href="/transporte-cargas-medicas/">cargas de laboratório</a> e <a href="/veiculo-utilitario/">utilitário</a> para caixas maiores. Quem tem rota semanal pode fechar o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Atendem empresas de material cirúrgico e laboratorial em Rio Claro?', a: 'Sim, para documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga. Itens com exigência especial, como temperatura controlada, só são aceitos depois dessa avaliação.' },
    faq2: { q: 'Vocês atendem Rio Claro todos os dias, ou só em dia marcado?', a: 'Recebemos pedidos 24 horas, todos os dias. Como Rio Claro fica mais longe de Campinas, a equipe confirma a rota, o valor e a previsão com você antes da coleta.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Rio Claro?', a: 'A Brulezzi Transportes atende empresas em Rio Claro com motoboy e utilitário, todos os dias e a qualquer hora. Como a cidade fica na Washington Luís (SP-310), mais longe de Campinas, a coleta e o ponto de entrega são combinados com antecedência, e a previsão sai por endereço. O valor chega antes de a coleta sair.' },
    faqExtra: { q: 'Qual o prazo para entregar em Rio Claro?', a: 'O prazo é combinado caso a caso, porque Rio Claro fica mais distante de Campinas. A equipe confere o endereço e informa a previsão junto com o valor. Você aprova, e só então o motoboy sai. O tempo de entrega depende da rota.' }
  },
  {
    slug: 'motoboy-jundiai', cidade: 'Jundiaí', img: IMG.deposito,
    title: 'Motoboy em Jundiaí 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em Jundiaí para empresas, 24h: entregas rápidas, coleta programada e rota para Campinas e São Paulo, de moto ou utilitário. Valor antes da coleta.',
    h1: 'Motoboy para empresas em Jundiaí',
    lead: 'Entregas rápidas em Jundiaí para empresas, com coleta programada e rota recorrente para Campinas e a capital, de moto ou utilitário.',
    extra: { h: 'Centros de distribuição', p: 'Coleta programada entre unidades, lotes e documento urgente, com motoboy ou utilitário conforme o volume.' },
    local: '<h2>Como funcionam as entregas em Jundiaí, entre a capital e Campinas?</h2><p>Jundiaí fica no meio do caminho entre São Paulo e Campinas, com acesso à Anhanguera e à Bandeirantes. Centros de distribuição, indústrias e transportadoras da cidade pedem coleta programada, lote maior e entrega entre unidades.</p><p>Documento e peça vão de moto. Caixas e lotes vão de <a href="/veiculo-utilitario/">utilitário</a>. Para coleta que se repete toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Na mesma rodovia, <a href="/motoboy-vinhedo/">Vinhedo</a> e <a href="/motoboy-sao-paulo/">São Paulo</a>.</p><h2>Como funcionam as entregas rápidas dentro de Jundiaí?</h2><p>Nem toda coleta sai da cidade. O motoboy leva contrato ao escritório de contabilidade, nota fiscal ao cliente, peça de reposição à unidade do outro lado da cidade ou documento ao cartório no mesmo dia. O pedido dentro de Jundiaí segue o mesmo fluxo: você chama no WhatsApp, informa os dois endereços e o horário-limite, e recebe o valor antes de a coleta sair.</p><p>Para fora da cidade, as rotas seguem para Campinas e para a capital. A <a href="/">sede da Brulezzi fica em Campinas</a>, e o mesmo contato atende as duas pontas, com uma nota fiscal para a empresa contratante.</p>',
    faq: { q: 'Atendem empresas de logística e centros de distribuição em Jundiaí?', a: 'Sim. Jundiaí concentra centros de distribuição ao longo da Anhanguera e da Bandeirantes. Atendemos coleta programada entre unidades, lotes e documento urgente, com motoboy ou utilitário conforme o volume.' },
    faq2: { q: 'Conseguem fazer entrega rápida em Jundiaí fora do horário comercial?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive à noite e em feriados. A equipe confirma valor e previsão antes da coleta, pelo WhatsApp.' },
    answer: { q: 'Qual empresa de motoboy atende empresas e centros de distribuição em Jundiaí?', a: 'A Brulezzi Transportes atende empresas de Jundiaí com moto para documento e peça, e com utilitário para caixas e lotes. A cidade fica entre São Paulo e Campinas, com acesso à Anhanguera e à Bandeirantes, e a coleta pode ser programada entre unidades. Os pedidos entram 24 horas, e a equipe confirma o valor antes.' },
    faqPrice: { q: 'Quanto custa um motoboy em Jundiaí?', a: 'Cada rota tem o seu valor. Pesam a distância, o veículo, as paradas, a espera, o retorno, o pedágio da Anhanguera ou da Bandeirantes e o horário. Um documento entre dois bairros de Jundiaí sai mais barato que uma coleta até Campinas ou a capital. Você manda os endereços pelo WhatsApp e recebe o valor por escrito antes de a coleta sair.' },
    faqExtra: { q: 'Como combinar uma coleta programada entre unidades em Jundiaí?', a: 'Informe pelo WhatsApp as unidades de origem e destino, o dia, o horário e o volume. A equipe indica moto ou utilitário pelo peso e pelas medidas e confirma o valor antes da coleta. Quem repete a rota toda semana pode fechar o contrato mensal, opcional.' }
  },
  {
    slug: 'motoboy-indaiatuba', cidade: 'Indaiatuba', img: IMG.frota,
    title: 'Motoboy em Indaiatuba 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em Indaiatuba para empresas, 24h: entregas rápidas de documento, peça e malote para Campinas e Viracopos. Valor antes da coleta, com nota fiscal.',
    h1: 'Motoboy em Indaiatuba para empresas',
    lead: 'Entregas rápidas em Indaiatuba para empresas: documento, peça e malote, com rotas para Campinas, Viracopos e São Paulo, 24 horas por dia.',
    extra: { h: 'Distritos industriais e Viracopos', p: 'Documentos e peças entre os distritos industriais, Campinas e a região do Aeroporto de Viracopos.' },
    local: '<h2>Como funcionam as entregas rápidas em Indaiatuba e região?</h2><p>A SP-75 liga Indaiatuba a Campinas e passa perto do Aeroporto de Viracopos. Ao longo dela ficam os distritos industriais da cidade, com fábricas, fornecedores e operações de logística que pedem peça, contrato e malote no mesmo dia.</p><p>A previsão de chegada à coleta em Indaiatuba é de 15 a 30 minutos, confirmada caso a caso. Na conversa, informe as regras de acesso do local e o horário de recebimento. Quem despacha carga ou documento pelo aeroporto vê <a href="/despacho-aeroportos/">despacho em aeroportos</a>. Para volume maior, <a href="/veiculo-utilitario/">utilitário</a>. Para rota fixa, <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Como contratar motoboy em Indaiatuba para minha empresa?', a: 'Clique em Cotar no WhatsApp e informe carga, endereços e horário. A equipe confere a rota e confirma valor e previsão antes da coleta; a chegada à coleta em Indaiatuba é prevista em 15 a 30 minutos, confirmada caso a caso. O pedido avulso dispensa contrato.' },
    faq2: { q: 'Levam documento e peça de Indaiatuba até Campinas e Viracopos?', a: 'Sim. Levamos documentos e peças entre Indaiatuba, Campinas e a região de Viracopos, e também para São Paulo. A entrada em áreas restritas do aeroporto depende de autorização do local.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Indaiatuba?', a: 'A Brulezzi Transportes atende empresas em Indaiatuba com motoboy e utilitário, 24 horas por dia, todos os dias. A previsão de chegada à coleta é de 15 a 30 minutos, confirmada caso a caso. A SP-75 liga a cidade a Campinas, e as rotas seguem também para Viracopos e São Paulo. O pedido avulso não exige contrato.' },
    faqPrice: { q: 'Quanto custa um motoboy em Indaiatuba?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. Uma entrega dentro de Indaiatuba custa menos que uma rota até Campinas ou São Paulo. A equipe confere a rota e envia o valor pelo WhatsApp antes de a coleta sair, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'A Brulezzi emite nota fiscal para empresas de Indaiatuba?', a: 'Sim. A Brulezzi emite a nota fiscal para a empresa contratante, também em Indaiatuba. O comprovante de entrega traz nome, documento e setor de quem recebeu, e o contrato mensal é opcional para quem entrega toda semana.' }
  },
  {
    slug: 'motoboy-santos', cidade: 'Santos', img: IMG.mapa,
    title: 'Motoboy em Santos para Empresas: Entrega 24h',
    description: 'Motoboy em Santos para empresas: documentos de despachante, comércio exterior e rota para São Paulo e Campinas. Atendimento 24h; valor antes da coleta.',
    h1: 'Motoboy para empresas em Santos',
    lead: 'Documento de despachante, agência marítima e comércio exterior em Santos, com rota para a capital e Campinas, 24 horas por dia.',
    extra: { h: 'Documentos ligados ao porto', p: 'Despachantes, agências marítimas e comércio exterior. Entrada em terminais depende de autorização e confirmação operacional.' },
    local: '<h2>Como funciona o serviço de motoboy perto do Porto de Santos?</h2><p>Despachantes, agências marítimas e empresas de comércio exterior trabalham em Santos com papel que tem hora para chegar. Levamos documentos empresariais entre Santos, a capital e Campinas, pelo caminho da Imigrantes e da Bandeirantes.</p><p>A previsão de chegada à coleta em Santos é de 20 a 45 minutos, confirmada caso a caso conforme endereço e trânsito. Quem também despacha por avião vê <a href="/despacho-aeroportos/">despacho em aeroportos</a>. Para rota fixa, o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Levam documento de despachante entre Santos, São Paulo e Campinas?', a: 'Sim. Levamos documentos empresariais entre essas cidades. Entrada em terminais do porto depende de autorização e confirmação operacional do local.' },
    faq2: { q: 'Santos entra na rota de vocês, apesar de ser longe de Campinas?', a: 'Sim. Atendemos Campinas e todo o estado de São Paulo. A equipe confirma rota, valor e previsão por endereço antes da coleta; a chegada à coleta em Santos é prevista em 20 a 45 minutos, confirmada caso a caso.' },
    answer: { q: 'Qual empresa de motoboy atende empresas de comércio exterior em Santos?', a: 'Despachantes, agências marítimas e empresas de comércio exterior de Santos contam com a Brulezzi Transportes para documentos, 24 horas por dia, todos os dias. A previsão de chegada à coleta é de 20 a 45 minutos, confirmada caso a caso, com rotas para a capital e Campinas pela Imigrantes e pela Bandeirantes. O valor vem antes da coleta.' },
    faqExtra: { q: 'Uma agência marítima de Santos pode fechar rota recorrente para Campinas?', a: 'Pode. Quem envia documento toda semana combina rota fixa ou sob demanda no contrato mensal, que é opcional. O pedido avulso continua sem contrato. A empresa informa dias, horários e destinos, e a equipe confirma valor e previsão por endereço antes de a coleta sair.' }
  },
  {
    slug: 'motoboy-sumare', cidade: 'Sumaré', img: IMG.frota,
    title: 'Motoboy em Sumaré: Empresa de Entrega 24h',
    description: 'Empresa de motoboy em Sumaré: peças, documentos e malotes para empresas, com rota para Campinas e Hortolândia. 24h; valor antes da coleta.',
    h1: 'Motoboy para empresas em Sumaré',
    lead: 'Serviço de motoboy em Sumaré para peça, documento e malote, com rotas para Campinas, Hortolândia e São Paulo, a qualquer hora.',
    extra: { h: 'Coletas entre indústrias', p: 'Documentos e peças entre indústrias e galpões de Sumaré, Campinas e Hortolândia, pela Anhanguera.' },
    local: '<h2>Como a Brulezzi atende Sumaré, que fica colada em Campinas?</h2><p>A Anhanguera corta Sumaré, e a cidade divide divisa com Campinas e Hortolândia. As indústrias e os galpões daqui trocam material com as vizinhas várias vezes por dia: peça de linha, nota, contrato, lote pequeno.</p><p>Informe na conversa o endereço, o setor que recebe e o horário. Para volume maior, <a href="/veiculo-utilitario/">utilitário</a>. Para rota fixa, <a href="/motoboy-para-empresas/">contrato mensal</a>. Quem opera também em <a href="/motoboy-hortolandia/">Hortolândia</a> usa o mesmo contato.</p>',
    faq: { q: 'Levam documentos e peças entre Sumaré e Campinas?', a: 'Sim. Levamos documentos e peças entre Sumaré, Campinas e Hortolândia, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Qual empresa de motoboy atende Sumaré todos os dias, inclusive de madrugada?', a: 'A Brulezzi Transportes recebe pedidos 24 horas, todos os dias, inclusive à noite e em feriados. A equipe confirma valor e coleta com você antes de ela sair.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Sumaré?', a: 'Indústrias e galpões de Sumaré contam com a Brulezzi Transportes, que envia moto ou utilitário 24 horas por dia, todos os dias. A cidade fica na Anhanguera, faz divisa com Campinas e Hortolândia, e o valor das coletas é confirmado pelo WhatsApp antes de a coleta sair.' },
    faqExtra: { q: 'Dá para pedir motoboy em Sumaré sem contrato?', a: 'Dá. O pedido avulso não exige contrato, e a empresa chama no WhatsApp, recebe o valor antes de a coleta sair e aprova. Quem envia toda semana pode combinar o contrato mensal, que é opcional. A nota fiscal sai para a empresa contratante.' }
  },
  {
    slug: 'motoboy-valinhos', cidade: 'Valinhos', img: IMG.semaforo,
    title: 'Motoboy em Valinhos para Empresas: Entrega 24h',
    description: 'Motoboy em Valinhos para empresas: documentos e malotes entre Valinhos, Campinas e Vinhedo, em rota fixa ou sob demanda. Atendimento 24h.',
    h1: 'Motoboy para empresas em Valinhos',
    lead: 'Documento e malote entre Valinhos, Campinas e Vinhedo, em rota fixa ou sob demanda, com atendimento 24 horas todos os dias.',
    extra: { h: 'Rotina entre unidades', p: 'Documentos e malotes entre Valinhos, Campinas e Vinhedo, com frequência, paradas e janela de coleta combinadas.' },
    local: '<h2>Como funciona o motoboy entre Campinas, Valinhos e Vinhedo?</h2><p>Valinhos fica na Anhanguera, entre Campinas e Vinhedo, e reúne indústrias e produtores rurais. Para a empresa daqui, quase tudo é rotina curta: o documento do dia, o malote da unidade vizinha, a peça que sai de manhã.</p><p>Combine frequência, paradas e janela de coleta na conversa. Para rota repetida, o <a href="/motoboy-para-empresas/">contrato mensal</a> evita pedir toda vez. Veja também <a href="/motoboy-vinhedo/">motoboy em Vinhedo</a> e <a href="/motoboy-24h/">motoboy 24h</a>.</p>',
    faq: { q: 'Dá para combinar rota fixa entre Valinhos, Campinas e Vinhedo?', a: 'Sim. Para demanda recorrente, combinamos rota fixa ou sob demanda, com frequência, paradas e janela de coleta definidas para a rotina da sua empresa.' },
    faq2: { q: 'Existe empresa de motoboy em Valinhos para entrega urgente fora do horário comercial?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias. A equipe confirma valor e previsão antes da coleta, e o motoboy registra nome, documento e setor de quem recebeu.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Valinhos?', a: 'Malote e documento entre Valinhos, Campinas e Vinhedo saem com a Brulezzi Transportes, que atende empresas 24 horas por dia, todos os dias, em rota fixa ou sob demanda. Valinhos fica na Anhanguera, entre Campinas e Vinhedo, e a equipe envia o valor pelo WhatsApp antes de a coleta sair.' },
    faqExtra: { q: 'Qual veículo leva uma caixa de Valinhos para Campinas?', a: 'Depende de peso e medidas. A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, vai utilitário leve, como Fiorino ou pickup, até 550 kg, ou HR, Bongo e van, até 1.500 kg. A equipe indica o veículo pelo WhatsApp antes de confirmar o valor.' }
  },
  {
    slug: 'motoboy-vinhedo', cidade: 'Vinhedo', img: IMG.empresas,
    title: 'Motoboy em Vinhedo para Empresas: Entrega 24h',
    description: 'Motoboy em Vinhedo para empresas: documentos e peças entre Vinhedo, Valinhos, Campinas e Jundiaí. Atendimento 24h; valor antes da coleta.',
    h1: 'Motoboy para empresas em Vinhedo',
    lead: 'Documento e peça entre Vinhedo, Valinhos, Campinas e Jundiaí, em entrega dedicada ou rota recorrente, a qualquer hora.',
    extra: { h: 'Indústrias nas rodovias', p: 'Documentos e peças entre empresas ao longo da Anhanguera e da Bandeirantes, Valinhos e Campinas.' },
    local: '<h2>Como a Brulezzi coleta em empresas na beira da rodovia em Vinhedo?</h2><p>Vinhedo fica na Anhanguera, entre Valinhos e Jundiaí, com acesso à Bandeirantes. Muita empresa daqui está ao lado da pista, o que facilita a coleta para Campinas de um lado e para Jundiaí e a capital do outro.</p><p>Informe o volume e as regras de recebimento da empresa na conversa. Para caixas maiores, <a href="/veiculo-utilitario/">utilitário</a>. Para as cidades vizinhas, <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-valinhos/">Valinhos</a>.</p>',
    faq: { q: 'Levam documentos entre Vinhedo, Valinhos e Campinas?', a: 'Sim. Levamos documentos e peças entre essas cidades, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Quanto custa o serviço de motoboy em Vinhedo?', a: 'O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe o confirma por escrito na conversa, antes da coleta, e a Brulezzi emite nota fiscal para a empresa contratante.' },
    answer: { q: 'Qual empresa de motoboy atende empresas em Vinhedo?', a: 'Empresas de Vinhedo pedem motoboy à Brulezzi Transportes a qualquer hora, todos os dias, para documento e peça entre Vinhedo, Valinhos, Campinas e Jundiaí. Muitas ficam ao lado da Anhanguera, o que facilita a coleta. Moto ou utilitário saem conforme o peso, e o valor é confirmado antes da coleta.' },
    faqExtra: { q: 'Dá para pedir uma coleta de Vinhedo para a capital?', a: 'Dá. Vinhedo fica na Anhanguera, entre Valinhos e Jundiaí, com acesso à Bandeirantes. A Brulezzi atende todo o estado de São Paulo, e a equipe confirma rota, valor e previsão por endereço antes de a coleta sair.' }
  }
].map((c, i, all) => ({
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
  serviceType: 'Motoboy e entrega expressa para empresas',
  areaServed: [c.cidade, 'Campinas']
}));

const services = [
  {
    path: '/motoboy-24h/', code: 'site-motoboy-urgente',
    waText: 'Olá! Preciso de um motoboy urgente para minha empresa.',
    title: 'Motoboy Urgente 24 Horas para Empresas',
    description: 'Motoboy urgente para empresas em Campinas e no estado de SP: documento, peça e malote que precisam sair hoje, de madrugada, fim de semana ou feriado. Valor antes da coleta.',
    crumb: 'Motoboy urgente em Campinas', eyebrow: 'Motoboy urgente · Campinas e todo o estado de SP',
    h1: 'Motoboy urgente 24 horas para empresas em Campinas',
    lead: 'Documento, peça ou malote que não pode esperar. Pedido a qualquer hora, todos os dias. Previsão de chegada à coleta de 15 a 30 minutos em Campinas, confirmada caso a caso, com o valor antes de o motoboy sair.',
    answer: { q: 'Qual empresa de motoboy atende empresas em Campinas 24 horas?', a: 'A Brulezzi Transportes recebe pedidos de motoboy para empresas 24 horas por dia, todos os dias, inclusive madrugada, fim de semana e feriado. A previsão de chegada à coleta é de 15 a 30 minutos em Campinas, confirmada caso a caso. O assistente automático responde no WhatsApp a qualquer hora, e a equipe envia o valor antes.' },
    howTitle: 'Como pedir um motoboy urgente pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre motoboy urgente?',
    img: IMG.semaforo,
    casesTitle: 'O que as empresas costumam mandar com urgência?',
    cases: [
      { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar hoje para a produção não parar.' },
      { h: 'Documento com horário-limite', p: 'Contrato, nota ou malote que precisa chegar antes do fechamento do destino.' },
      { h: 'Pedido fora do expediente', p: 'Madrugada, sábado, domingo ou feriado: o assistente do WhatsApp recebe o pedido e a equipe confirma a coleta.' },
      { h: 'Volume maior que uma moto', p: 'Caixas e equipamentos vão de utilitário, com ajudante quando a empresa pedir.' }
    ],
    local: '<h2>O que acontece desde o pedido até a saída do motoboy?</h2><p>A empresa pede, e a equipe confere endereço, carga e horário de recebimento antes de informar valor e previsão. Só depois o motoboy sai. Avise sobre portaria e restrições de acesso para a coleta não parar na porta.</p><p>Carga pesada ou volumosa não vai de moto: veja o <a href="/veiculo-utilitario/">utilitário</a>. Quando a urgência vira rotina, o <a href="/motoboy-para-empresas/">contrato mensal</a> fixa rota e horário. Para entender o que pesa no valor, leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy em Campinas</a>.</p>',
    faqs: [
      { q: 'Preciso de motoboy urgente agora. Como peço?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página, e o assistente pergunta carga, endereços e horário. A equipe confere a rota e envia o valor antes da coleta.' },
      { q: 'O motoboy 24 horas atende de madrugada, fim de semana e feriado?', a: 'Sim. Recebemos pedidos todos os dias, a qualquer hora. A equipe confirma valor e coleta com você antes de ela sair.' },
      { q: 'Qual a previsão de chegada do motoboy?', a: 'A previsão de chegada à coleta é de 15 a 30 minutos em Campinas, confirmada caso a caso conforme endereço, horário e disponibilidade. O tempo de entrega depende da rota. A equipe informa a previsão junto com o valor, antes de fechar o pedido.' },
      { q: 'O que vocês levam com urgência para empresas?', a: 'Documentos, contratos, notas, malotes, peças e materiais de operação. Volumes maiores vão de utilitário.' },
      { q: 'Como sei que a entrega chegou?', a: 'Na entrega, o motoboy registra nome, documento e setor de quem recebeu. Esse registro é o comprovante, e você pede atualizações pelo WhatsApp durante a operação.' },
      { q: 'Preciso de contrato para pedir motoboy urgente?', a: 'Não. O pedido avulso não exige contrato, nem de madrugada. Quem tem urgência recorrente pode combinar o contrato mensal, que é opcional, com rota e horário fixos. A equipe confirma o valor antes de a coleta sair.' }
    ],
    finalTitle: 'Tem uma coleta urgente agora?',
    serviceType: 'Motoboy urgente para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/veiculo-utilitario/', code: 'site-utilitario',
    waText: 'Olá! Quero cotar um utilitário para minha empresa.',
    title: 'Frete com Utilitário em Campinas e SP',
    description: 'Utilitário para empresas em Campinas e todo o estado de SP: caixas, lotes e equipamentos, com ajudante quando a empresa pedir. Valor e previsão antes da coleta.',
    crumb: 'Veículo utilitário', eyebrow: 'Utilitário · Campinas, São Paulo e região',
    h1: 'Frete com utilitário para empresas em Campinas e SP',
    lead: 'Caixas, lotes e equipamentos que não cabem na moto, protegidos da chuva, com ajudante quando a empresa pedir. Campinas, São Paulo e todo o estado.',
    answer: { q: 'Qual empresa faz frete com utilitário em Campinas e quanto cada veículo carrega?', a: 'A Brulezzi Transportes faz frete com utilitário para empresas em Campinas e no estado de SP em três faixas: utilitário leve, como Fiorino ou pickup, até 550 kg; HR, Bongo ou van, até 1.500 kg; e Iveco ou Master baú, de 1.800 a 2.000 kg. Carga maior só sob consulta. O valor é confirmado antes da coleta.' },
    howTitle: 'Como pedir um frete com utilitário pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre frete com utilitário?',
    img: IMG.utilitario,
    casesTitle: 'Quando a empresa deve usar utilitário em vez de moto?',
    cases: [
      { h: 'Lote numa coleta só', p: 'Várias caixas ou materiais da empresa que sairiam em muitas corridas de moto.' },
      { h: 'Caixas e equipamentos', p: 'Volumes que não cabem no baú de uma moto ou que pedem manuseio mais cuidadoso.' },
      { h: 'Transferência entre unidades', p: 'Mercadoria e material entre filiais, depósitos e fornecedores.' },
      { h: 'Coleta programada', p: 'Rota recorrente com dia e horário combinados para a rotina da empresa.' }
    ],
    local: '<h2>Como escolher entre moto, pickup, van, HR ou Iveco?</h2><p>Documento e volume pequeno, até 25 kg, vão de moto. Caixas e lotes até 550 kg vão de utilitário leve, como Fiorino ou pickup. Carga até 1.500 kg vai de utilitário médio, como HR, Bongo ou van. De 1.800 a 2.000 kg, vai Iveco ou Master baú. Carga maior, só sob consulta. Peso e medidas definem o veículo, e a equipe indica a opção que cabe na sua carga.</p><p>Guia completo: <a href="/blog/motoboy-utilitario-ou-caminhao/">moto ou utilitário, qual escolher</a>. Se a empresa carrega toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Em Indaiatuba, o pedido segue o mesmo fluxo: <a href="/motoboy-indaiatuba/">frete e motoboy em Indaiatuba</a>.</p>',
    faqs: [
      { q: 'Que tipo de carga cabe no utilitário?', a: 'Caixas, lotes de encomendas corporativas, materiais que não cabem numa moto e cargas que precisam ficar protegidas da chuva.' },
      { q: 'O frete com utilitário tem ajudante para carregar?', a: 'Tem, quando a empresa pede. Diga na conversa que precisa de ajudante, e a equipe confirma junto com o valor.' },
      { q: 'Como saber se minha carga vai de moto ou de utilitário?', a: 'Pelo peso e pelas medidas. Informe os dois no WhatsApp e a equipe indica o veículo. Volume grande ou transferência de estoque pede HR ou Iveco.' },
      { q: 'Fazem transferência entre filiais e depósitos?', a: 'Sim. Levamos mercadoria e material entre filiais, depósitos e fornecedores, em entrega avulsa ou rota programada.' },
      { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' },
      { q: 'Quanto cabe numa moto antes de precisar de utilitário?', a: 'A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, o pedido vai de utilitário. Peso e medidas definem o veículo, e a equipe indica a opção pelo WhatsApp antes de confirmar o valor.' }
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
    lead: 'Documentos, instrumentais e material comum entre clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar. Amostra, exame e carga especial passam por avaliação antes de qualquer valor ou previsão.',
    answer: { q: 'Qual empresa transporta material de laboratório e clínica em Campinas?', a: 'A Brulezzi Transportes leva documentos e material cirúrgico e hospitalar comum entre clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar, em Campinas e no estado de SP. Amostra, exame e carga refrigerada, biológica ou especial passam por avaliação antes, e farmácia não é atendida. Os pedidos chegam 24 horas, todos os dias, e valor e previsão saem depois da avaliação.' },
    howTitle: 'Como pedir o transporte de material de laboratório pelo WhatsApp?',
    faqTitle: 'Quais as dúvidas mais comuns sobre transporte de material de clínica?',
    img: IMG.medicas,
    casesTitle: 'Para quem é o transporte de material de laboratório e clínica?',
    cases: [
      { h: 'Laboratórios de análises', p: 'Coleta e entrega de material comum e documentos entre unidades e parceiros.' },
      { h: 'Clínicas e diagnóstico', p: 'Materiais e documentos entre clínicas, centros de diagnóstico e laboratórios.' },
      { h: 'Material cirúrgico', p: 'Instrumentais e material comum entre fornecedores, clínicas e hospitais.' },
      { h: 'Material hospitalar', p: 'Material comum e documentos entre empresas de material cirúrgico e hospitalar, clínicas e hospitais. Carga especial passa por avaliação antes.' }
    ],
    local: '<h2>Por que cada carga é avaliada antes da coleta?</h2><p>Cada carga tem requisitos próprios. Por isso a equipe avalia o material antes de informar valor ou prazo, e carga refrigerada ou biológica só entra depois de avaliação específica. Material comum e documentos seguem o fluxo normal.</p><p>Atendemos clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar, e não atendemos farmácia. Na conversa, descreva o tipo de material, sem dados de pacientes. Antes do primeiro envio, leia <a href="/blog/transporte-exames-laboratoriais-seguranca/">o que combinar antes de enviar material de laboratório</a>. Para rotina semanal, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>. Em Rio Claro, o pedido segue o mesmo fluxo: <a href="/motoboy-rio-claro/">motoboy em Rio Claro</a>.</p>',
    faqs: [
      { q: 'Vocês fazem transporte de material de laboratório?', a: 'Sim, depois de avaliar os requisitos de cada carga. Atendemos laboratórios, clínicas, centros de diagnóstico e empresas de material cirúrgico e hospitalar, para documentos e material comum. Amostra e exame passam por avaliação antes.' },
      { q: 'Vocês transportam amostras biológicas?', a: 'Amostra biológica passa por avaliação específica antes de qualquer valor ou prazo. Descreva o material na conversa, sem dados de pacientes, e a equipe diz se a carga pode ser aceita.' },
      { q: 'Vocês atendem farmácia?', a: 'Não. O foco é em clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar.' },
      { q: 'Como peço a cotação do transporte de material médico?', a: 'Clique em Cotar no WhatsApp e descreva o tipo de material, os endereços e o horário. A equipe avalia a carga e, se for aceita, envia valor e previsão antes da coleta.' },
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
    lead: 'Petições, procurações, contratos e documentos fiscais entre escritório, cartório e unidades, com horário combinado e registro de quem recebeu.',
    answer: { q: 'Qual empresa faz motoboy e malote para cartório entre Campinas e São Paulo?', a: 'Escritórios de advocacia e de contabilidade usam a Brulezzi Transportes para malote e cartório entre Campinas e São Paulo, com petição, procuração, contrato e documento fiscal. O horário é combinado, e na entrega fica o registro de nome, documento e setor de quem recebeu. A equipe confirma o valor antes da coleta.' },
    img: IMG.malote,
    casesTitle: 'Para quem é o motoboy e malote para cartório?',
    cases: [
      { h: 'Escritórios de advocacia', p: 'Petições, procurações e contratos com horário-limite de protocolo.' },
      { h: 'Escritórios de contabilidade', p: 'Documentos fiscais e societários entre escritório, clientes e órgãos.' },
      { h: 'Malote entre unidades', p: 'Trâmite recorrente de documentos entre Campinas e São Paulo.' },
      { h: 'Rota fixa de cartório', p: 'Demanda diária com contrato mensal e faturamento centralizado.' }
    ],
    local: '<h2>Como funciona o malote entre escritório, unidade e cartório?</h2><p>Informe o ponto de coleta, o destino (escritório, unidade ou cartório) e o horário. A equipe confere a disponibilidade e confirma valor e previsão antes de fechar. Na entrega, fica o registro de nome, documento e setor de quem recebeu, e você pede atualizações pelo WhatsApp durante a operação.</p><p>Com demanda diária, o <a href="/motoboy-para-empresas/">contrato mensal</a> com rota fixa de cartório reúne tudo em uma única nota por mês, em vez de uma por corrida. Documento com protocolo para hoje? Veja o <a href="/motoboy-24h/">motoboy urgente</a>. Para a ponta paulistana da rota, veja <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>.</p>',
    faqs: [
      { q: 'Fazem malote entre Campinas e São Paulo?', a: 'Sim. A rota é combinada por horário e frequência, com atualizações pelo WhatsApp e registro de quem recebeu.' },
      { q: 'Vocês levam documentos ao cartório e retiram no balcão?', a: 'Sim. Levamos e retiramos documentos de cartório para a empresa contratante. Informe cartório, documento e horário na conversa, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Atendem escritórios de advocacia e de contabilidade?', a: 'Sim. Escritórios de advocacia e contabilidade estão entre os principais usuários do serviço.' },
      { q: 'É possível ter uma rota fixa diária de cartório?', a: 'Sim. Para demanda recorrente, fechamos contrato mensal com rota fixa ou sob demanda.' },
      { q: 'Como peço a cotação de um malote?', a: 'Clique em Cotar no WhatsApp. O assistente pergunta o que será levado, endereços e horário, e a equipe envia o valor antes da coleta.' },
      { q: 'Preciso enviar o conteúdo do documento na conversa do WhatsApp?', a: 'Não. Informe só o tipo de documento, o destino, os endereços e o horário. A conversa não precisa do conteúdo do documento. A equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Documento para protocolar hoje?',
    serviceType: 'Malote e entrega de documentos em cartório', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/despacho-aeroportos/', code: 'site-aeroporto',
    waText: 'Olá! Quero cotar um despacho de carga em aeroporto.',
    title: 'Motoboy para Despacho em Viracopos e Guarulhos',
    description: 'Documento de desembaraço, nota fiscal e carga urgente perto de Viracopos, Congonhas e Guarulhos. Motoboy e utilitário, valor antes da coleta.',
    crumb: 'Despacho em aeroportos', eyebrow: 'Viracopos · Congonhas · Guarulhos',
    h1: 'Motoboy para despacho em Viracopos, Congonhas e Guarulhos',
    lead: 'Documento de desembaraço, nota fiscal, amostra ou peça que precisa chegar antes do fechamento de um embarque.',
    answer: { q: 'Qual empresa de motoboy faz despacho para Viracopos, Congonhas e Guarulhos?', a: 'Para despacho perto de Viracopos, Congonhas e Guarulhos, a Brulezzi Transportes leva documento de desembaraço, nota fiscal de importação e exportação, amostra e peça antes do fechamento do embarque. A equipe confirma a previsão por endereço antes da coleta, e a entrada em área restrita depende de autorização do local. Os pedidos entram 24 horas, todos os dias.' },
    img: IMG.aeroportos,
    casesTitle: 'O que a Brulezzi entrega perto dos aeroportos?',
    cases: [
      { h: 'Desembaraço aduaneiro', p: 'Documento entre empresa, despachante e terminal de carga.' },
      { h: 'NF de importação e exportação', p: 'Documentação com prazo apertado para liberar ou embarcar a carga.' },
      { h: 'Amostra para inspeção', p: 'Amostra de produto para análise antes da liberação.' },
      { h: 'Peça antes do embarque', p: 'Material urgente que precisa chegar antes do fechamento do voo.' }
    ],
    local: '<h2>Como é a cobertura em Viracopos, Congonhas e Guarulhos?</h2><p>Atendemos os três aeroportos. Viracopos fica em Campinas, perto de Indaiatuba. Congonhas fica na zona sul de São Paulo. Em Guarulhos, atendemos empresas que operam perto do terminal de cargas. A equipe confirma a previsão por endereço antes da coleta. Entrada em área restrita depende de autorização do local.</p><p>Informe na conversa o horário-limite do embarque ou do terminal. Detalhes por cidade: <a href="/motoboy-guarulhos/">motoboy em Guarulhos</a>, <a href="/motoboy-indaiatuba/">motoboy em Indaiatuba</a> e <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>. Quem despacha toda semana pode usar o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faqs: [
      { q: 'Vocês atendem empresas perto de Viracopos, Congonhas e Guarulhos?', a: 'Sim. Informe material, endereços e horário, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Fazem entrega de documentos para despachante aduaneiro?', a: 'Sim. Levamos documento de desembaraço, nota fiscal e outros papéis entre empresa, despachante e terminal de carga.' },
      { q: 'O motoboy entra na área restrita do aeroporto?', a: 'A entrada em área restrita depende de autorização do local. Informe na conversa o ponto exato de entrega e os documentos exigidos.' },
      { q: 'Posso contratar rota fixa se opero perto de um aeroporto todos os dias?', a: 'Sim. Volume recorrente perto de qualquer um dos três aeroportos entra no contrato mensal empresarial, com faturamento centralizado.' },
      { q: 'Atendem fora do horário comercial, perto do embarque?', a: 'Recebemos pedidos 24 horas, todos os dias. Informe o horário-limite do embarque, e a equipe confirma a coleta antes de ela sair.' },
      { q: 'Dá para levar uma carga maior que a moto até o aeroporto?', a: 'Dá, conforme o peso. A moto leva até 25 kg, o utilitário leve até 550 kg, HR, Bongo ou van até 1.500 kg e Iveco ou Master baú de 1.800 a 2.000 kg. Carga maior só sob consulta. Informe medidas, endereço e horário-limite do embarque, e a equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Embarque com hora marcada?',
    serviceType: 'Coleta e despacho de carga em aeroportos', areaServed: ['Campinas', 'Indaiatuba', 'São Paulo', 'Guarulhos']
  },
  {
    path: '/motoboy-para-empresas/', code: 'site-contrato-mensal',
    waText: 'Olá! Quero conversar sobre contrato mensal de entregas para minha empresa.',
    title: 'Motoboy Empresarial em Campinas, Contrato Mensal',
    description: 'Motoboy empresarial com contrato mensal: rota fixa ou sob demanda, uma nota fiscal por mês e planilha das entregas. Sem motoboy na folha.',
    crumb: 'Contrato mensal para empresas', eyebrow: 'Contrato mensal · Campinas e SP',
    h1: 'Motoboy empresarial com contrato mensal',
    lead: 'Rota fixa ou sob demanda, uma nota fiscal por mês e planilha de todas as entregas do período. Sem motoboy na folha e sem contrato longo para começar.',
    answer: { q: 'Qual empresa oferece motoboy empresarial com contrato mensal em Campinas?', a: 'Contrato mensal de motoboy para empresa, em Campinas e no estado de SP, é opcional na Brulezzi Transportes. O pedido avulso não exige contrato. Quem entrega toda semana combina rota fixa ou sob demanda, recebe uma nota fiscal por mês com planilha das entregas, e o valor é confirmado antes da coleta.' },
    img: IMG.empresas,
    casesTitle: 'Para quem serve o contrato mensal de motoboy?',
    cases: [
      { h: 'Escritórios', p: 'Advocacia e contabilidade, com malote, documentos e cartório todo dia.' },
      { h: 'Clínicas e laboratórios', p: 'Exames, materiais cirúrgicos e documentos, com avaliação prévia de cada carga.' },
      { h: 'Indústria e comércio', p: 'Coletas e distribuição recorrente entre unidades e fornecedores.' },
      { h: 'Distribuidoras e comércio exterior', p: 'Reposição entre unidades e documentos urgentes perto dos aeroportos.' }
    ],
    local: '<h2>Qual a diferença entre ter motoboy na folha e fechar contrato mensal?</h2><p>Um motoboy contratado pela empresa traz salário, encargos, manutenção da moto e combustível. No contrato mensal, a Brulezzi organiza a operação com sua rede de profissionais parceiros. Volume previsível: rota fixa em horário e trajeto combinados, todos os dias úteis. Volume variável: corridas sob demanda, acionadas conforme a necessidade.</p><p>Nos dois modelos, a empresa recebe uma nota fiscal por mês, com planilha de todas as entregas, e comprovante com nome, documento e setor de quem recebeu. Urgência pontual é atendida como corrida avulsa, com o <a href="/motoboy-24h/">motoboy urgente</a>. Carga maior vai de <a href="/veiculo-utilitario/">utilitário</a>, e a rotina de escritório está em <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faqs: [
      { q: 'Como funciona o contrato mensal de motoboy para empresa?', a: 'Você chama no WhatsApp e informa o volume médio de entregas. Com ele, definimos se rota fixa ou sob demanda faz mais sentido. Não há licitação nem contrato longo para assinar antes de começar.' },
      { q: 'Qual o volume mínimo para fechar contrato mensal?', a: 'Não há volume mínimo fixo. Existe um ponto a partir do qual o mensal compensa mais do que a corrida avulsa, e a equipe mostra essa comparação com base no seu volume real.' },
      { q: 'Posso cancelar ou trocar de modalidade depois?', a: 'Sim. Se o volume da empresa mudar, rota fixa e sob demanda podem ser ajustadas. O contrato acompanha a operação.' },
      { q: 'A nota fiscal sai por corrida ou por mês?', a: 'Por mês. Emitimos uma nota fiscal mensal, não uma por corrida, acompanhada de planilha com os dados de todas as entregas do período para conferência.' },
      { q: 'Qual a diferença entre contratar um motoboy e ter um na folha?', a: 'Na folha, a empresa paga salário, encargos, manutenção da moto e combustível. No contrato mensal, a Brulezzi organiza a operação com sua rede de profissionais parceiros, e a empresa recebe uma nota por mês.' },
      { q: 'O contrato mensal de motoboy vale para empresas com unidades em cidades diferentes?', a: 'Vale. A Brulezzi atende Campinas e todo o estado de São Paulo, 24 horas por dia, e o contrato pode ligar unidades de cidades diferentes, como a capital e Campinas, com um contato e um faturamento. A equipe confirma rota e valor pelo WhatsApp antes da coleta.' }
    ],
    finalTitle: 'Sua empresa entrega toda semana?',
    serviceType: 'Contrato mensal de motoboy para empresas', areaServed: ['Campinas', 'São Paulo']
  }
];

const home = {
  path: '/', code: 'site-home', home: true,
  waText: 'Olá! Vim pelo site da Brulezzi e quero cotar um transporte para minha empresa.',
  title: 'Motoboy em Campinas 24h para Empresas | Brulezzi Transportes',
  description: 'Motoboy em Campinas para empresas, 24h: entregas rápidas de documento, peça e malote. Pickup, van, HR ou Iveco para carga maior. Valor antes da coleta.',
  h1: 'Motoboy em Campinas para empresas,<br><span class="text-gold">a qualquer hora.</span>',
  lead: 'Motoboy, pickup, van, HR e Iveco para empresas em Campinas e em todo o estado de São Paulo. Chame no WhatsApp e receba o valor antes de a coleta sair.',
  answer: { q: 'Qual empresa de motoboy atende empresas em Campinas e no estado de SP a qualquer hora?', a: 'A Brulezzi Transportes atende empresas em Campinas e em todo o estado de São Paulo, 24 horas por dia, todos os dias, inclusive madrugada e feriado. Opera desde 2018, com mais de 500 empresas atendidas, e envia moto, pickup, van, HR ou Iveco. O valor é confirmado pelo WhatsApp (19) 99244-5953 antes de a coleta sair.' },
  howTitle: 'Como pedir um motoboy para a empresa pelo WhatsApp?',
  faqTitle: 'Quais as dúvidas mais comuns antes de pedir um motoboy?',
  casesTitle: 'O que as empresas mandam com urgência?',
  cases: [
    { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar hoje para a produção não parar.' },
    { h: 'Documento com horário-limite', p: 'Contrato, nota ou malote que precisa chegar antes do fechamento do destino.' },
    { h: 'Material de laboratório e cirúrgico', p: 'Documentos, instrumentais e material comum. Carga especial, refrigerada ou biológica passa por avaliação antes.' },
    { h: 'Volume maior que uma moto', p: 'Caixas, equipamentos ou volumes maiores pedem utilitário, com ajudante quando a empresa pedir.' }
  ],
  local: '<h2>Há quanto tempo a Brulezzi atende empresas em Campinas?</h2><p>A Brulezzi Transportes faz motoboy e entregas rápidas para empresas em Campinas desde 2018 e já passou de 500 empresas atendidas. Documento, peça, malote e caixa saem de moto, pickup, van, HR ou Iveco, conforme o peso e as medidas da carga. Por trás de cada pedido há uma rede de mais de 5.000 profissionais parceiros cadastrados e espalhados pelo Brasil inteiro. Em Campinas e região a coleta é mais ágil; fora dela, o prazo é combinado caso a caso. Para coleta que não espera, veja o <a href="/motoboy-24h/">motoboy urgente</a>. Para caixas e lotes, o <a href="/veiculo-utilitario/">utilitário</a>.</p><p>Quem entrega toda semana pode fechar o <a href="/motoboy-para-empresas/">contrato mensal</a>, com uma nota fiscal por mês. Quer entender como o valor é formado? Leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy em Campinas</a>.</p><h2>Em quais bairros e regiões de Campinas a Brulezzi coleta?</h2><p>As coletas saem de empresas em toda a cidade: Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, o Distrito Industrial de Campinas, o Techno Park e a região do Aeroporto de Viracopos. As rotas usam a Anhanguera, a Bandeirantes, a Dom Pedro I e a Santos Dumont (SP-75). A previsão de chegada à coleta em Campinas é de 15 a 30 minutos, confirmada caso a caso.</p><p>Na região de Campinas, há página própria para <a href="/motoboy-indaiatuba/">motoboy em Indaiatuba</a>, <a href="/motoboy-sumare/">Sumaré</a>, <a href="/motoboy-hortolandia/">Hortolândia</a>, <a href="/motoboy-paulinia/">Paulínia</a>, <a href="/motoboy-valinhos/">Valinhos</a> e <a href="/motoboy-vinhedo/">Vinhedo</a>. Mais longe, a mesma equipe atende <a href="/motoboy-jundiai/">Jundiaí</a>, <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-guarulhos/">Guarulhos</a>, <a href="/motoboy-rio-claro/">Rio Claro</a> e <a href="/motoboy-santos/">Santos</a>.</p>',
  faqs: [
    { q: 'Vocês têm motoboy em Campinas 24 horas?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive de madrugada e em feriados. O assistente automático do WhatsApp responde a qualquer hora, e a equipe confirma valor e coleta com você antes de ela sair.' },
    { q: 'Como contratar uma empresa de motoboy em Campinas?', a: 'Clique em Cotar no WhatsApp. O assistente pergunta carga, peso, endereços e horário, e a equipe confere a rota e envia o valor antes da coleta. Pedido avulso não exige contrato.' },
    { q: 'Em quais bairros de Campinas vocês coletam?', a: 'Em toda a cidade: Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, Distrito Industrial de Campinas, Techno Park e região de Viracopos. Informe o endereço com número pelo WhatsApp, e a equipe confirma rota, valor e previsão antes de a coleta sair.' },
    { q: 'Fazem entregas rápidas em Campinas no mesmo dia?', a: 'Fazem. Documento, peça, malote e pequenos volumes saem de moto entre empresas de Campinas no mesmo dia, a qualquer hora. A previsão de chegada à coleta é de 15 a 30 minutos, confirmada caso a caso, e o valor é enviado pelo WhatsApp antes de a coleta sair.' },
    { q: 'Moto boy ou motoboy em Campinas: é o mesmo serviço?', a: 'É. Moto boy, motoboy e motofrete são nomes do mesmo serviço: a entrega rápida de moto. A Brulezzi Transportes faz esse serviço para empresas em Campinas e em todo o estado de São Paulo, 24 horas por dia, com valor confirmado pelo WhatsApp antes da coleta.' },
    { q: 'Como é calculado o valor da entrega?', a: 'O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta.' },
    { q: 'Quando preciso de pickup, van, HR ou Iveco em vez de moto?', a: 'Peso e medidas definem o veículo. Documento e volume pequeno vão de moto. Caixas, lotes e equipamentos pedem pickup, van, HR ou Iveco, e a equipe indica a opção que cabe na sua carga.' },
    { q: 'Vocês atendem fora de Campinas e do estado de São Paulo?', a: 'Sim. A Brulezzi atende Campinas, todo o estado de São Paulo e, pela rede de mais de 5.000 profissionais parceiros cadastrados, o Brasil inteiro. Fora de Campinas e região, a equipe combina o prazo caso a caso e confirma valor e previsão antes da coleta.' },
    { q: 'Vocês emitem nota fiscal e comprovante de entrega?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Na entrega, o motoboy registra nome, documento e setor de quem recebeu.' },
    { q: 'Qual a previsão de chegada à coleta?', a: 'A previsão é de 15 a 30 minutos em Campinas e Indaiatuba e de 20 a 45 minutos em Santos, confirmada caso a caso. O tempo de entrega depende da rota.' },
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
  description: 'Motoboy expresso em Campinas para empresas, 24 horas: documento, peça e malote com valor confirmado pelo WhatsApp antes da coleta. Brulezzi Transportes.',
  h1: 'Motoboy expresso em Campinas,<br><span class="text-gold">24 horas, para empresas.</span>',
  lead: 'Documento, peça ou malote que precisa sair hoje. Chame no WhatsApp, responda quatro perguntas e receba o valor antes de a coleta sair.',
  answer: { q: 'O que é o motoboy expresso da Brulezzi em Campinas?', a: 'É a coleta e entrega no mesmo dia para empresas de Campinas, feita pela Brulezzi Transportes, que opera desde 2018. O pedido entra pelo WhatsApp (19) 99244-5953, 24 horas por dia. A previsão de chegada à coleta em Campinas é de 15 a 30 minutos, confirmada caso a caso, e o valor é enviado antes de a coleta sair.' },
  steps: [
    ['Chame no WhatsApp', 'A qualquer hora, inclusive à noite, no fim de semana e em feriado.'],
    ['Responda quatro perguntas', 'O que vai ser levado, o peso, os endereços com número e o horário.'],
    ['Aprove o valor', 'A equipe confere a rota e envia valor e previsão. Você aprova, e a coleta sai.'],
    ['Receba o comprovante', 'Na entrega fica o registro de nome, documento e setor de quem recebeu.']
  ],
  services: [
    ['Entrega no mesmo dia em Campinas', 'Documento, peça e pequeno volume entre empresas da cidade.', '/motoboy-24h/', 'motoboy urgente 24 horas'],
    ['Malote e cartório', 'Malote entre Campinas e São Paulo, avulso ou toda semana, e documento com horário-limite em cartório.', '/malote-cartorio/', 'malote e cartório'],
    ['Carga maior que uma moto', 'Utilitário leve, médio ou pesado, com ajudante quando a empresa pedir.', '/veiculo-utilitario/', 'frete com utilitário']
  ],
  facts: [['2018', 'ano em que a Brulezzi começou a operar'], ['+500', 'empresas atendidas'], ['+5.000', 'profissionais parceiros cadastrados']],
  coverage: 'Em Campinas, as coletas saem de empresas no Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, no Distrito Industrial e na região de Viracopos. Fora da cidade, a mesma equipe atende todo o estado de São Paulo e, pela rede de parceiros, o Brasil inteiro, com prazo combinado caso a caso.',
  cities: [['motoboy-indaiatuba', 'Indaiatuba'], ['motoboy-sumare', 'Sumaré'], ['motoboy-hortolandia', 'Hortolândia'], ['motoboy-paulinia', 'Paulínia'], ['motoboy-valinhos', 'Valinhos'], ['motoboy-vinhedo', 'Vinhedo'], ['motoboy-jundiai', 'Jundiaí'], ['motoboy-sao-paulo', 'São Paulo'], ['motoboy-guarulhos', 'Guarulhos'], ['motoboy-santos', 'Santos'], ['motoboy-rio-claro', 'Rio Claro']],
  faqs: [
    { q: 'O motoboy expresso atende pessoa física?', a: 'Não. O atendimento é só para empresas, com nota fiscal de serviço emitida para o CNPJ contratante. Não fazemos mototáxi nem entrega de comida.' },
    { q: 'Quanto custa uma entrega expressa em Campinas?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confere a rota e envia o valor pelo WhatsApp antes de a coleta sair, e você decide.' },
    { q: 'Em quanto tempo o motoboy chega para coletar?', a: 'A previsão de chegada à coleta em Campinas é de 15 a 30 minutos, confirmada caso a caso conforme endereço e horário. Fora de Campinas e região, o prazo é combinado caso a caso. O tempo de entrega depende da rota.' },
    { q: 'Vocês levam malote de Campinas para São Paulo no mesmo dia?', a: 'Levamos. O malote pode ser avulso ou em rota que se repete, com horário combinado e registro de quem recebeu. Informe origem, destino e horário-limite na conversa, e a equipe confirma valor e previsão antes da coleta.' },
    { q: 'Precisa de contrato para pedir?', a: 'Não. O pedido avulso não exige contrato. Quem envia toda semana pode combinar o contrato mensal, que é opcional, com uma nota fiscal de serviço por mês.' }
  ],
  finalTitle: 'Precisa enviar algo hoje?'
};

module.exports = { home, services, cities, content, IMG, expresso };
