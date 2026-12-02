// Textos das landings (uma por serviço e uma por cidade). Edite aqui e rode: node scripts/build-landings.cjs
// Regras: sempre B2B; nada de vaga de motoboy, mototáxi, comida ou flores; sem preço; sem "&" ou aspas nas perguntas (vão para o JSON-LD).

const IMG = {
  aeroportos: ['aeroportos.webp', 'Utilitário branco ao lado de um terminal de carga de aeroporto à noite'],
  amostras: ['amostras.webp', 'Mãos enluvadas colocando tubos de amostra em uma maleta térmica'],
  avenida: ['avenida-noite.webp', 'Avenida movimentada à noite com rastros de luz do trânsito'],
  medicas: ['cargas-medicas.webp', 'Entrega de maleta térmica de transporte na recepção de uma clínica'],
  central: ['central-operacao.webp', 'Mesa de operação com dois monitores mostrando uma rota'],
  deposito: ['deposito-frota.webp', 'Moto, utilitário e caminhão baú lado a lado em um depósito'],
  empresas: ['empresas.webp', 'Motoboy com baú na entrada de um edifício comercial ao anoitecer'],
  frota: ['frota.webp', 'Moto e utilitário da frota estacionados em uma rua ao amanhecer'],
  malote: ['malote-cartorio.webp', 'Envelopes lacrados e pasta de documentos sobre o balcão de um cartório'],
  mapa: ['mapa-rota.webp', 'Mapa de cidade com uma rota traçada em dourado'],
  semaforo: ['semaforo-noite.webp', 'Motoboy parado em um semáforo em rua molhada à noite'],
  utilitario: ['veiculo-utilitario.webp', 'Utilitário branco sendo carregado com caixas em uma doca ao entardecer']
};

const FAQ = {
  como: { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página. Um assistente automático pergunta carga, peso, endereços e horário, e a equipe confere a rota e envia o valor antes da coleta.' },
  horario: { q: 'Atendem de madrugada, fim de semana e feriado?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive à noite e em feriados. O assistente do WhatsApp responde a qualquer hora, e a equipe confirma valor e coleta com você antes de ela sair.' },
  nf: { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' },
  comprovante: { q: 'Como sei que a entrega chegou?', a: 'Na entrega, o motoboy registra nome, documento e setor de quem recebeu. Esse registro é o comprovante, e você pede atualizações pelo WhatsApp durante a operação.' },
  contrato: { q: 'Preciso de contrato?', a: 'Não. O pedido avulso dispensa contrato. O contrato mensal é para empresas com entregas recorrentes.' }
};

// Cidades: [slug, nome, imagem, título SEO, descrição, h1, lead, casos, texto local, pergunta da cidade]
const CITY_CASES = (cidade, extra) => [
  { h: 'Documento com hora marcada', p: `Contrato, nota ou malote que precisa chegar hoje a um escritório, cartório ou unidade em ${cidade}.` },
  { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar antes de a linha ou o atendimento parar.' },
  extra,
  { h: 'Volume maior que uma moto', p: 'Caixas e equipamentos vão de utilitário, com ou sem ajudante. A equipe indica o veículo pelo peso e pelas medidas.' }
];

const cities = [
  {
    slug: 'motoboy-sao-paulo', cidade: 'São Paulo', img: IMG.avenida,
    title: 'Motoboy em São Paulo: Entrega Expressa na Capital | Brulezzi Transportes',
    description: 'Motoboy para empresas na capital paulista: documento, peça e encomenda urgente, com rota recorrente para Campinas. Valor e previsão antes da coleta.',
    h1: 'Motoboy para empresas em São Paulo',
    lead: 'Corrida dentro da capital e rota entre São Paulo e Campinas, para documento, peça e encomenda urgente da sua empresa.',
    extra: { h: 'Rota capital e Campinas', p: 'Escritório na capital e fábrica ou depósito no interior: um fornecedor, um contato e um faturamento para os dois lados.' },
    local: '<h2>Atendimento na capital</h2><p>De Campinas, a Anhanguera e a Bandeirantes levam à capital pelas marginais Tietê e Pinheiros. Dali saem as rotas para a Barra Funda, a Avenida Paulista, a Faria Lima, a região da Berrini e o Aeroporto de Congonhas, onde ficam sedes de empresa, laboratórios e escritórios de serviços.</p><p>Atendemos o centro expandido e as zonas sul, leste, oeste e norte. O tempo até a coleta varia com a distância e o trânsito, e é confirmado por endereço. Quem opera perto do aeroporto pode ver também <a href="/motoboy-guarulhos/">motoboy em Guarulhos</a> e <a href="/despacho-aeroportos/">despacho em aeroportos</a>.</p>',
    faq: { q: 'Minha empresa tem operação em São Paulo e em Campinas. Dá para contratar um fornecedor só?', a: 'Sim. A mesma empresa atende as duas regiões, com um único contato e um único faturamento. Você não precisa de um fornecedor para São Paulo e outro para Campinas.' }
  },
  {
    slug: 'motoboy-guarulhos', cidade: 'Guarulhos', img: IMG.aeroportos,
    title: 'Motoboy em Guarulhos para Empresas | Despacho no GRU | Brulezzi',
    description: 'Empresa de motoboy em Guarulhos: documento de despacho, amostra de clínica e carga urgente, inclusive perto do GRU. Valor e previsão confirmados antes da coleta.',
    h1: 'Motoboy para empresas em Guarulhos',
    lead: 'Documento de despacho, amostra e carga urgente entre Guarulhos, a capital e Campinas, inclusive perto do terminal de cargas do GRU.',
    extra: { h: 'Despacho perto do GRU', p: 'Documento de desembaraço, amostra e carga urgente entre empresa, despachante e terminal de cargas. Área restrita depende de autorização do local.' },
    local: '<h2>Atendimento em Guarulhos</h2><p>Guarulhos fica entre a Rodovia Presidente Dutra e a Fernão Dias, na saída da capital para o Vale do Paraíba e Minas, e abriga o Aeroporto Internacional, com terminal de cargas. Despachantes, importadores, indústrias e transportadoras da cidade têm rotina de documento, amostra e peça com hora marcada.</p><p>Atendemos empresas dentro e fora da região do aeroporto. Sede em Campinas e filial ou cliente em Guarulhos? Você tem um contato e um faturamento para as duas pontas. Veja também <a href="/despacho-aeroportos/">despacho em aeroportos</a>.</p><h2>Quem pede motoboy em Guarulhos</h2><p>Despachantes e importadores levam documento de desembaraço e nota fiscal até o terminal. Clínicas e laboratórios enviam amostra e exame com <a href="/transporte-cargas-medicas/">transporte de material de laboratório</a>. Escritórios e indústrias mandam contrato, malote e peça de reposição, e quem precisa de protocolo usa <a href="/malote-cartorio/">malote e cartório com comprovante</a>. Para volume maior que uma moto, há o <a href="/veiculo-utilitario/">utilitário</a>.</p><p>A empresa está em Cumbica, Bonsucesso, Vila Galvão, no Centro ou em outro bairro? Informe o endereço na conversa e a equipe confirma a coleta, o valor e a previsão antes de a rota sair. Para entregas recorrentes, o <a href="/motoboy-para-empresas/">contrato mensal</a> reúne tudo num faturamento só. A base fica em <a href="/motoboy-24h/">Campinas</a>.</p>',
    faq: { q: 'Fazem coleta e despacho perto do aeroporto de cargas GRU?', a: 'Sim. Levamos documento de desembaraço aduaneiro, amostra e carga urgente entre empresa, despachante e o terminal de cargas do GRU. A entrada em áreas restritas depende de autorização do local.' }
  },
  {
    slug: 'motoboy-hortolandia', cidade: 'Hortolândia', img: IMG.deposito,
    title: 'Motoboy para empresas em Hortolândia | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Hortolândia. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Hortolândia',
    lead: 'Documentos, peças e malotes em Hortolândia, com entregas dedicadas e rotas para Campinas, Sumaré e São Paulo.',
    extra: { h: 'Indústrias e galpões', p: 'Peças e documentos entre indústrias e galpões de Hortolândia, Campinas e Sumaré, pela SP-101.' },
    local: '<h2>Atendimento em Hortolândia</h2><p>Hortolândia faz divisa com Campinas e Sumaré, tem indústrias e galpões, e a SP-101 liga a cidade a Campinas. Levamos peças e documentos entre essas cidades, em entrega dedicada ou rota recorrente.</p><p>Na conversa, informe dimensões, regras de acesso e horário de recebimento. Para volume maior, veja o <a href="/veiculo-utilitario/">utilitário</a>; para rota fixa, o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Levam peças entre Hortolândia, Campinas e Sumaré?', a: 'Sim. Levamos peças e documentos entre indústrias e galpões dessas cidades, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' }
  },
  {
    slug: 'motoboy-paulinia', cidade: 'Paulínia', img: IMG.central,
    title: 'Motoboy para empresas em Paulínia | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Paulínia. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Paulínia',
    lead: 'Documentos, peças e malotes em Paulínia, com rotas para Campinas e São Paulo e atendimento ao polo industrial.',
    extra: { h: 'Polo industrial', p: 'Documentos e malotes entre empresas do polo petroquímico e Campinas. Áreas industriais exigem autorização do local.' },
    local: '<h2>Atendimento em Paulínia</h2><p>Paulínia tem a refinaria Replan e um polo petroquímico, e fica ao lado de Campinas pela SP-332. Levamos documentos e malotes entre as duas cidades e para São Paulo.</p><p>Na conversa, informe regras de acesso (áreas industriais exigem autorização do local), pontos de parada e frequência. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Atendem empresas em área industrial de Paulínia?', a: 'Sim, conforme as regras de acesso de cada local. Áreas industriais exigem autorização, então informe portaria, documentos exigidos e horário de recebimento na conversa.' }
  },
  {
    slug: 'motoboy-rio-claro', cidade: 'Rio Claro', img: IMG.mapa,
    title: 'Motoboy em Rio Claro: Entrega Expressa e Logística Empresarial | Brulezzi Transportes',
    description: 'Motoboy e utilitário para empresas em Rio Claro: documentos, peças e material técnico, com rota recorrente para Campinas. Previsão antes da coleta.',
    h1: 'Motoboy para empresas em Rio Claro',
    lead: 'Motoboy e utilitário para documentos, peças e material técnico em Rio Claro, com rota recorrente para Campinas.',
    extra: { h: 'Material cirúrgico e laboratorial', p: 'Documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga.' },
    local: '<h2>Atendimento em Rio Claro</h2><p>Rio Claro fica a oeste de Campinas, na Washington Luís (SP-310), mais longe que as cidades do eixo da Anhanguera. Por isso horário de coleta e ponto de entrega são combinados com antecedência.</p><p>A cidade tem indústrias, comércio e empresas de material cirúrgico e laboratorial. Veja também <a href="/transporte-cargas-medicas/">cargas de laboratório</a> e <a href="/veiculo-utilitario/">utilitário</a>.</p>',
    faq: { q: 'Atendem empresas de material cirúrgico e laboratorial em Rio Claro?', a: 'Sim, para documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga. Itens com exigência especial, como temperatura controlada, só são aceitos depois dessa avaliação.' }
  },
  {
    slug: 'motoboy-jundiai', cidade: 'Jundiaí', img: IMG.deposito,
    title: 'Motoboy em Jundiaí: Entrega Expressa e Logística Empresarial | Brulezzi Transportes',
    description: 'Motoboy e utilitário para empresas em Jundiaí: entrega urgente, coleta programada e rota recorrente com Campinas. Previsão confirmada antes da coleta.',
    h1: 'Motoboy para empresas em Jundiaí',
    lead: 'Entrega urgente, coleta programada e rota recorrente entre Jundiaí, Campinas e a capital, de moto ou utilitário.',
    extra: { h: 'Centros de distribuição', p: 'Coleta programada entre unidades, lotes e documento urgente, com motoboy ou utilitário conforme o volume.' },
    local: '<h2>Atendimento em Jundiaí</h2><p>Jundiaí fica entre a capital e Campinas, na Anhanguera, com acesso também à Bandeirantes. Por isso reúne centros de distribuição, indústrias e transportadoras, que pedem coleta programada, lote maior e prazo curto entre unidades.</p><p>Atendemos com motoboy para documento e peça e com <a href="/veiculo-utilitario/">utilitário</a> para volume. Coleta recorrente? Veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Atendem empresas de logística e centros de distribuição em Jundiaí?', a: 'Sim. Jundiaí concentra centros de distribuição ao longo da Anhanguera e da Bandeirantes. Atendemos coleta programada entre unidades, lotes e documento urgente, com motoboy ou utilitário conforme o volume.' }
  },
  {
    slug: 'motoboy-indaiatuba', cidade: 'Indaiatuba', img: IMG.frota,
    title: 'Motoboy para empresas em Indaiatuba | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Indaiatuba. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Indaiatuba',
    lead: 'Documentos, peças e malotes em Indaiatuba, com rotas para Campinas, Viracopos e São Paulo.',
    extra: { h: 'Distritos industriais e Viracopos', p: 'Documentos e peças entre os distritos industriais, Campinas e a região do Aeroporto de Viracopos.' },
    local: '<h2>Atendimento em Indaiatuba</h2><p>Indaiatuba fica na SP-75, que liga a cidade a Campinas e passa perto do Aeroporto de Viracopos, e tem distritos industriais. Levamos documentos e peças entre Indaiatuba, Campinas e São Paulo.</p><p>A previsão de chegada à coleta em Indaiatuba é de 15 a 30 minutos, confirmada caso a caso. Informe as regras de acesso do local na conversa. Veja também <a href="/despacho-aeroportos/">despacho em aeroportos</a>.</p>',
    faq: { q: 'Qual a previsão de chegada à coleta em Indaiatuba?', a: 'A previsão é de 15 a 30 minutos, confirmada caso a caso conforme endereço, horário e disponibilidade. O tempo de entrega depende da rota.' }
  },
  {
    slug: 'motoboy-santos', cidade: 'Santos', img: IMG.mapa,
    title: 'Motoboy para empresas em Santos | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Santos. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Santos',
    lead: 'Documentos, peças e malotes em Santos, com rotas para a capital e Campinas pela Imigrantes e pela Bandeirantes.',
    extra: { h: 'Documentos ligados ao porto', p: 'Despachantes, agências marítimas e comércio exterior. Entrada em terminais depende de autorização e confirmação operacional.' },
    local: '<h2>Atendimento em Santos</h2><p>Santos reúne despachantes, agências marítimas e empresas de comércio exterior perto do Porto. Levamos documentos empresariais entre Santos, a capital e Campinas, pela Imigrantes e pela Bandeirantes.</p><p>A previsão de chegada à coleta em Santos é de 20 a 45 minutos, confirmada caso a caso. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Qual a previsão de chegada à coleta em Santos?', a: 'A previsão é de 20 a 45 minutos, confirmada caso a caso conforme endereço, horário e disponibilidade. O tempo de entrega depende da rota.' }
  },
  {
    slug: 'motoboy-sumare', cidade: 'Sumaré', img: IMG.frota,
    title: 'Motoboy para empresas em Sumaré | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Sumaré. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Sumaré',
    lead: 'Documentos, peças e malotes em Sumaré, com rotas para Campinas, Hortolândia e São Paulo.',
    extra: { h: 'Coletas entre indústrias', p: 'Documentos e peças entre indústrias e galpões de Sumaré, Campinas e Hortolândia, pela Anhanguera.' },
    local: '<h2>Atendimento em Sumaré</h2><p>Sumaré é cortada pela Anhanguera, faz divisa com Campinas e Hortolândia e tem indústrias e galpões. Levamos documentos e peças entre essas cidades, com avaliação do material e dos endereços.</p><p>Para volume maior, veja o <a href="/veiculo-utilitario/">utilitário</a>; para rota fixa, o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Levam documentos e peças entre Sumaré e Campinas?', a: 'Sim. Levamos documentos e peças entre Sumaré, Campinas e Hortolândia, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' }
  },
  {
    slug: 'motoboy-valinhos', cidade: 'Valinhos', img: IMG.semaforo,
    title: 'Motoboy para empresas em Valinhos | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Valinhos. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Valinhos',
    lead: 'Documentos, peças e malotes em Valinhos, com rotas para Campinas, Vinhedo e São Paulo.',
    extra: { h: 'Rotina entre unidades', p: 'Documentos e malotes entre Valinhos, Campinas e Vinhedo, com frequência, paradas e janela de coleta combinadas.' },
    local: '<h2>Atendimento em Valinhos</h2><p>Valinhos fica na Anhanguera, entre Campinas e Vinhedo, com indústrias e produtores rurais. Levamos documentos e malotes entre as três cidades.</p><p>Combine frequência, pontos de parada e janela de coleta na conversa. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faq: { q: 'Dá para combinar rota fixa entre Valinhos, Campinas e Vinhedo?', a: 'Sim. Para demanda recorrente, combinamos rota fixa ou sob demanda, com frequência, paradas e janela de coleta definidas para a rotina da sua empresa.' }
  },
  {
    slug: 'motoboy-vinhedo', cidade: 'Vinhedo', img: IMG.empresas,
    title: 'Motoboy para empresas em Vinhedo | Brulezzi Transportes',
    description: 'Documentos, peças e malotes em Vinhedo. Entregas dedicadas e contratos recorrentes. Atendimento 24h; valor e previsão confirmados antes de contratar.',
    h1: 'Motoboy para empresas em Vinhedo',
    lead: 'Documentos, peças e malotes em Vinhedo, com rotas para Valinhos, Campinas, Jundiaí e São Paulo.',
    extra: { h: 'Indústrias nas rodovias', p: 'Documentos e peças entre empresas ao longo da Anhanguera e da Bandeirantes, Valinhos e Campinas.' },
    local: '<h2>Atendimento em Vinhedo</h2><p>Vinhedo fica na Anhanguera, entre Valinhos e Jundiaí, com acesso à Bandeirantes e indústrias ao longo das rodovias. Levamos documentos e peças entre Vinhedo, Valinhos e Campinas.</p><p>Informe o volume e as regras de recebimento da empresa na conversa. Veja também <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-valinhos/">Valinhos</a>.</p>',
    faq: { q: 'Levam documentos entre Vinhedo, Valinhos e Campinas?', a: 'Sim. Levamos documentos e peças entre essas cidades, em entrega dedicada ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' }
  }
].map(c => ({
  path: '/' + c.slug + '/',
  code: 'site-cidade-' + c.slug.replace('motoboy-', ''),
  waText: `Olá! Quero cotar um motoboy para minha empresa em ${c.cidade}.`,
  title: c.title, description: c.description,
  crumb: 'Motoboy para empresas em ' + c.cidade,
  eyebrow: 'Coletas para empresas · ' + c.cidade,
  h1: c.h1, lead: c.lead, img: c.img,
  casesTitle: 'O que levamos em ' + c.cidade,
  cases: CITY_CASES(c.cidade, c.extra),
  local: c.local,
  faqs: [c.faq, FAQ.como, FAQ.horario, FAQ.comprovante],
  finalTitle: 'Coleta em ' + c.cidade + ' hoje?',
  serviceType: 'Motoboy e entrega expressa para empresas',
  areaServed: [c.cidade, 'Campinas']
}));

const services = [
  {
    path: '/motoboy-24h/', code: 'site-motoboy-urgente',
    waText: 'Olá! Preciso de um motoboy urgente para minha empresa.',
    title: 'Motoboy para empresas em Campinas | Brulezzi Transportes',
    description: 'Documentos, peças e malotes para empresas em Campinas. Entrega dedicada ou rota recorrente, com valor e previsão confirmados antes da coleta.',
    crumb: 'Motoboy urgente em Campinas', eyebrow: 'Motoboy urgente · Campinas e região',
    h1: 'Motoboy urgente para empresas em Campinas',
    lead: 'Documento, peça ou malote que precisa sair agora. Previsão de chegada à coleta de 15 a 30 minutos em Campinas, confirmada caso a caso.',
    img: IMG.semaforo,
    casesTitle: 'O que costuma ser urgente',
    cases: [
      { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar hoje para a produção não parar.' },
      { h: 'Documento com horário-limite', p: 'Contrato, nota ou malote que precisa chegar antes do fechamento do destino.' },
      { h: 'Malote Campinas e São Paulo', p: 'Documentos entre escritórios, cartórios e unidades, com frequência e horários combinados.' },
      { h: 'Volume maior que uma moto', p: 'Caixas e equipamentos vão de utilitário, com ou sem ajudante.' }
    ],
    local: '<h2>Motoboy para empresas em Campinas</h2><p>Documentos, peças e malotes entre empresas de Campinas e São Paulo, em entrega dedicada ou rota recorrente. Peso e dimensões definem se a coleta sai de moto ou de <a href="/veiculo-utilitario/">utilitário</a>. Avise sobre portaria, horário de recebimento e restrições de acesso.</p><p>Clínicas e laboratórios: documentos e materiais comuns podem ser avaliados; carga com requisito especial passa por avaliação antes da contratação (veja <a href="/transporte-cargas-medicas/">cargas de laboratório</a>). Entrega todo dia? Veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faqs: [
      { q: 'Qual a previsão de chegada à coleta em Campinas?', a: 'A previsão é de 15 a 30 minutos em Campinas, confirmada caso a caso conforme endereço, horário e disponibilidade. O tempo de entrega depende da rota.' },
      FAQ.como, FAQ.horario, FAQ.contrato, FAQ.comprovante
    ],
    finalTitle: 'Tem uma coleta urgente agora?',
    serviceType: 'Motoboy urgente para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/veiculo-utilitario/', code: 'site-utilitario',
    waText: 'Olá! Quero cotar um utilitário para minha empresa.',
    title: 'Veículo Utilitário em Campinas e SP | Brulezzi Transportes',
    description: 'Utilitário para empresas em Campinas e São Paulo: caixas, lotes e materiais que não cabem na moto, com valor e previsão confirmados antes da coleta.',
    crumb: 'Veículo utilitário', eyebrow: 'Utilitário · Campinas, São Paulo e região',
    h1: 'Utilitário para cargas que não cabem na moto',
    lead: 'Caixas, lotes e equipamentos da sua empresa, protegidos da chuva, com ou sem ajudante. Campinas, São Paulo e todo o estado.',
    img: IMG.utilitario,
    casesTitle: 'Quando usar o utilitário',
    cases: [
      { h: 'Lote numa coleta só', p: 'Várias caixas ou materiais da empresa que sairiam em muitas corridas de moto.' },
      { h: 'Caixas e equipamentos', p: 'Volumes que não cabem no baú de uma moto ou que pedem manuseio mais cuidadoso.' },
      { h: 'Transferência entre unidades', p: 'Mercadoria e material entre filiais, depósitos e fornecedores.' },
      { h: 'Coleta programada', p: 'Rota recorrente com dia e horário combinados para a rotina da empresa.' }
    ],
    local: '<h2>Qual veículo usar</h2><p>Documento e volume pequeno vão de moto, mais rápida no trânsito. Lote ou volume médio, caixas e cargas que precisam ficar protegidas da chuva vão de utilitário. Volume grande, carga fracionada e transferência de estoque pedem caminhão. Peso e medidas definem o veículo, e a equipe indica a opção que cabe na sua carga.</p><p>Guia completo: <a href="/blog/motoboy-utilitario-ou-caminhao/">motoboy, utilitário ou caminhão, qual escolher</a>. Fora de Campinas, o pedido de utilitário segue o mesmo fluxo em <a href="/motoboy-indaiatuba/">Indaiatuba</a>, <a href="/motoboy-hortolandia/">Hortolândia</a>, <a href="/motoboy-paulinia/">Paulínia</a>, <a href="/motoboy-rio-claro/">Rio Claro</a> e <a href="/motoboy-jundiai/">Jundiaí</a>.</p>',
    faqs: [
      { q: 'Que tipo de carga cabe no veículo utilitário?', a: 'Caixas, lotes de encomendas corporativas, materiais que não cabem numa moto e cargas que precisam ficar protegidas da chuva.' },
      { q: 'Tem ajudante para carregar?', a: 'Pode ter. Diga na conversa se precisa de ajudante, e a equipe confirma a disponibilidade junto com o valor.' },
      FAQ.como, FAQ.horario, FAQ.nf
    ],
    finalTitle: 'Carga grande para hoje?',
    serviceType: 'Frete com veículo utilitário para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/transporte-cargas-medicas/', code: 'site-laboratorio',
    waText: 'Olá! Quero cotar o transporte de material de laboratório ou clínica.',
    title: 'Transporte de Cargas Médicas em Campinas | Brulezzi',
    description: 'Documentos e materiais comuns de clínicas e laboratórios em Campinas. Cargas com requisitos especiais passam por avaliação específica antes da contratação.',
    crumb: 'Cargas de laboratório e clínica', eyebrow: 'Laboratórios e clínicas · Campinas e região',
    h1: 'Transporte de material de laboratório e clínica',
    lead: 'Exames, materiais cirúrgicos e documentos entre clínicas, laboratórios e centros de diagnóstico. Carga especial é avaliada antes de qualquer valor ou prazo.',
    img: IMG.medicas,
    casesTitle: 'Para quem é',
    cases: [
      { h: 'Laboratórios de análises', p: 'Coleta e entrega de material comum e documentos entre unidades e parceiros.' },
      { h: 'Clínicas e diagnóstico', p: 'Materiais e documentos entre clínicas, centros de diagnóstico e laboratórios.' },
      { h: 'Material cirúrgico', p: 'Instrumentais e material comum entre fornecedores, clínicas e hospitais.' },
      { h: 'Carga especial', p: 'Refrigerada ou biológica só entra depois de avaliação específica dos requisitos da carga.' }
    ],
    local: '<h2>Avaliação antes da coleta</h2><p>Exame, material cirúrgico e amostra pedem cuidado: atraso, temperatura inadequada ou manuseio descuidado podem comprometer o resultado. A Brulezzi atende clínicas e laboratórios depois de avaliar os requisitos de cada carga, e carga refrigerada ou biológica só entra depois de avaliação específica.</p><p>Não atendemos farmácia. Na conversa, descreva o tipo de material, sem dados de pacientes. Veja <a href="/blog/transporte-exames-laboratoriais-seguranca/">o que exigir de uma transportadora antes de contratar</a>. Em <a href="/motoboy-rio-claro/">Rio Claro</a>, o pedido segue o mesmo fluxo.</p>',
    faqs: [
      { q: 'Vocês atendem clínicas e laboratórios?', a: 'Sim, depois de avaliar os requisitos de cada carga. Atendemos clínicas, laboratórios e centros de diagnóstico, para exames, materiais cirúrgicos e cargas médicas.' },
      { q: 'Vocês atendem farmácia?', a: 'Não. O foco é exclusivamente em clínicas, laboratórios e materiais cirúrgicos.' },
      { q: 'Como funciona o transporte de uma amostra?', a: 'Amostras passam por avaliação específica antes de qualquer contratação. Depois dela, você pede atualizações pelo WhatsApp durante a operação, e a confirmação de recebimento é combinada com a equipe.' },
      FAQ.como, FAQ.horario
    ],
    finalTitle: 'Material para levar hoje?',
    serviceType: 'Transporte de material de laboratório e clínica', areaServed: ['Campinas', 'Rio Claro', 'São Paulo']
  },
  {
    path: '/malote-cartorio/', code: 'site-malote-cartorio',
    waText: 'Olá! Quero cotar malote ou entrega em cartório para minha empresa.',
    title: 'Malote e Cartório em Campinas e SP | Brulezzi Transportes',
    description: 'Retirada e entrega de documentos em cartórios e malotes entre Campinas e São Paulo, para escritórios de advocacia e contabilidade.',
    crumb: 'Malote e cartório', eyebrow: 'Malote e cartório · Campinas e São Paulo',
    h1: 'Malote e cartório com comprovante de entrega',
    lead: 'Petições, procurações, contratos e documentos fiscais entre escritório, cartório e unidades, com horário combinado e registro de quem recebeu.',
    img: IMG.malote,
    casesTitle: 'Para quem é',
    cases: [
      { h: 'Advocacia', p: 'Petições, procurações e contratos com horário-limite de protocolo.' },
      { h: 'Contabilidade', p: 'Documentos fiscais e societários entre escritório, clientes e órgãos.' },
      { h: 'Malote entre unidades', p: 'Trâmite recorrente de documentos entre Campinas e São Paulo.' },
      { h: 'Rota fixa de cartório', p: 'Demanda diária com contrato mensal e faturamento centralizado.' }
    ],
    local: '<h2>Como funciona o malote</h2><p>Informe o ponto de coleta, o destino (escritório, unidade ou cartório) e o horário. A equipe confere a disponibilidade e confirma valor e previsão antes de fechar. Durante a operação, você pede atualizações pelo WhatsApp, e na entrega fica o registro de quem recebeu.</p><p>Com demanda diária, o <a href="/motoboy-para-empresas/">contrato mensal</a> com rota fixa de cartório traz faturamento centralizado, sem nota por corrida avulsa.</p>',
    faqs: [
      { q: 'Fazem malote entre Campinas e São Paulo?', a: 'Sim. A rota de malote entre Campinas e São Paulo é combinada por horário e frequência, com atualizações pelo WhatsApp e registro de quem recebeu.' },
      { q: 'Atendem escritório de advocacia e contabilidade?', a: 'Sim. Escritórios de advocacia e contabilidade estão entre os principais usuários do serviço.' },
      { q: 'É possível ter uma rota fixa diária de cartório?', a: 'Sim, para demanda recorrente fechamos contrato mensal com rota fixa ou sob demanda.' },
      FAQ.como, FAQ.comprovante
    ],
    finalTitle: 'Documento para protocolar hoje?',
    serviceType: 'Malote e entrega de documentos em cartório', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/despacho-aeroportos/', code: 'site-aeroporto',
    waText: 'Olá! Quero cotar um despacho de carga em aeroporto.',
    title: 'Despacho em Aeroportos: Viracopos e Guarulhos | Brulezzi',
    description: 'Motoboy e utilitário para documentos, amostras e carga urgente perto de Viracopos, Congonhas e Guarulhos, com valor e previsão confirmados antes da coleta.',
    crumb: 'Despacho em aeroportos', eyebrow: 'Viracopos · Congonhas · Guarulhos',
    h1: 'Despacho de carga em Viracopos, Congonhas e Guarulhos',
    lead: 'Documento de desembaraço, nota fiscal, amostra ou peça que precisa chegar antes do fechamento de um embarque.',
    img: IMG.aeroportos,
    casesTitle: 'Entregas perto dos aeroportos',
    cases: [
      { h: 'Desembaraço aduaneiro', p: 'Documento entre empresa, despachante e terminal de carga.' },
      { h: 'NF de importação e exportação', p: 'Documentação com prazo apertado para liberar ou embarcar a carga.' },
      { h: 'Amostra para inspeção', p: 'Amostra de produto para análise antes da liberação.' },
      { h: 'Peça antes do embarque', p: 'Material urgente que precisa chegar antes do fechamento do voo.' }
    ],
    local: '<h2>Cobertura por aeroporto</h2><p>Viracopos: Campinas e Indaiatuba estão na área principal de atendimento, perto do aeroporto. Congonhas: atendimento em São Paulo, com coleta na zona sul conforme disponibilidade. Guarulhos: mesma cobertura para empresas que operam perto do terminal de cargas.</p><p>Informe na conversa o horário-limite do embarque ou do terminal. Detalhe local: <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-guarulhos/">Guarulhos</a> e <a href="/motoboy-indaiatuba/">Indaiatuba</a>.</p>',
    faqs: [
      { q: 'Vocês atendem empresas perto de Viracopos, Congonhas e Guarulhos?', a: 'Sim. Informe material, endereços e horário. A coleta depende de disponibilidade, e a equipe confirma valor e previsão antes de fechar.' },
      { q: 'Fazem entrega de documentos para despachante aduaneiro?', a: 'Sim. Levamos documento de desembaraço, nota fiscal e outros papéis entre empresa, despachante e terminal de carga.' },
      { q: 'Posso contratar rota fixa se opero perto de um aeroporto todos os dias?', a: 'Sim. Volume recorrente perto de qualquer um dos três aeroportos entra no contrato mensal empresarial, com faturamento centralizado.' },
      FAQ.como, FAQ.horario
    ],
    finalTitle: 'Embarque com hora marcada?',
    serviceType: 'Coleta e despacho de carga em aeroportos', areaServed: ['Campinas', 'Indaiatuba', 'São Paulo', 'Guarulhos']
  },
  {
    path: '/motoboy-para-empresas/', code: 'site-contrato-mensal',
    waText: 'Olá! Quero conversar sobre contrato mensal de entregas para minha empresa.',
    title: 'Motoboy para Empresas em Campinas e SP | Brulezzi',
    description: 'Motoboy para empresas com contrato mensal em Campinas e SP. Rota fixa ou sob demanda, uma nota por mês e planilha das entregas do período.',
    crumb: 'Contrato mensal para empresas', eyebrow: 'Contrato mensal · Campinas e SP',
    h1: 'Contrato mensal de entregas para empresas',
    lead: 'Rota fixa ou sob demanda, uma nota fiscal por mês e planilha de todas as entregas do período. Sem motoboy na folha e sem contrato longo para começar.',
    img: IMG.empresas,
    casesTitle: 'Para quem entrega toda semana',
    cases: [
      { h: 'Escritórios', p: 'Advocacia e contabilidade, com malote, documentos e cartório todo dia.' },
      { h: 'Clínicas e laboratórios', p: 'Exames, materiais cirúrgicos e documentos, com avaliação prévia de cada carga.' },
      { h: 'Indústria e comércio', p: 'Coletas e distribuição recorrente entre unidades e fornecedores.' },
      { h: 'Distribuidoras e comércio exterior', p: 'Reposição entre unidades e documentos urgentes perto dos aeroportos.' }
    ],
    local: '<h2>Como funciona o contrato mensal</h2><p>Um motoboy na folha traz salário, encargos, manutenção da moto, combustível e o risco trabalhista de ter um funcionário na rua o dia inteiro. A Brulezzi assume essa operação. Volume previsível: motoboy dedicado em horário e trajeto combinados, todos os dias úteis. Volume variável: pacote de corridas no mês, acionado conforme a necessidade.</p><p>Nos dois modelos a empresa recebe uma nota fiscal por mês, com planilha de todas as entregas, e comprovante com nome, documento e setor de quem recebeu. Urgência pontual é atendida como corrida avulsa (veja <a href="/motoboy-24h/">motoboy urgente</a>), e volume maior vai de <a href="/veiculo-utilitario/">utilitário</a>.</p>',
    faqs: [
      { q: 'Como funciona a contratação?', a: 'Você chama no WhatsApp e informa o volume médio de entregas. Com ele, definimos se rota fixa ou sob demanda faz mais sentido. Não há licitação nem contrato longo para assinar antes de começar.' },
      { q: 'Qual o volume mínimo para fechar contrato mensal?', a: 'Não há volume mínimo fixo. Existe um ponto a partir do qual o mensal compensa mais do que a corrida avulsa, e a equipe mostra essa comparação com base no seu volume real.' },
      { q: 'Posso cancelar ou trocar de modalidade depois?', a: 'Sim. Se o volume da empresa mudar, rota fixa e sob demanda podem ser ajustadas. O contrato acompanha a operação.' },
      { q: 'A nota fiscal sai por corrida ou por mês?', a: 'Por mês. Emitimos uma nota fiscal mensal, não uma por corrida, acompanhada de planilha com os dados de todas as entregas do período para conferência.' }
    ],
    finalTitle: 'Sua empresa entrega toda semana?',
    serviceType: 'Contrato mensal de motoboy para empresas', areaServed: ['Campinas', 'São Paulo']
  }
];

const home = {
  path: '/', code: 'site-home', home: true,
  waText: 'Olá! Vim pelo site da Brulezzi e quero cotar um transporte para minha empresa.',
  title: 'Motoboy 24h para Empresas em Campinas e SP | Brulezzi',
  description: 'Motoboy, utilitário e caminhão para empresas em Campinas e SP. Pedidos todos os dias, a qualquer hora. Valor e previsão confirmados antes da coleta.',
  h1: 'Sua operação não pode parar.<br><span class="text-gold">A entrega também não.</span>',
  lead: 'Motoboy, utilitário e caminhão para empresas em Campinas, Santos, São Paulo e todo o estado. Chame no WhatsApp a qualquer hora: você recebe o valor antes de a coleta sair.',
  casesTitle: 'O que chega de uma hora para outra',
  cases: [
    { h: 'Peça parada na operação', p: 'Componente, ferramenta ou material que precisa chegar hoje para a produção não parar.' },
    { h: 'Documento com horário-limite', p: 'Contrato, nota ou malote que precisa chegar antes do fechamento do destino.' },
    { h: 'Material de laboratório ou clínica', p: 'Carga especial, refrigerada ou biológica passa por avaliação específica antes de qualquer valor ou prazo.' },
    { h: 'Volume maior que uma moto', p: 'Caixas, equipamentos ou pedidos maiores pedem utilitário, com ou sem ajudante.' }
  ],
  faqs: [
    FAQ.como, FAQ.horario,
    { q: 'Como é calculado o valor?', a: 'O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta.' },
    { q: 'Qual o prazo de chegada à coleta?', a: 'A previsão é de 15 a 30 minutos em Campinas e Indaiatuba e de 20 a 45 minutos em Santos, confirmada caso a caso. O tempo de entrega depende da rota.' },
    { q: 'E carga de laboratório ou carga especial?', a: 'Carga refrigerada, especial ou material biológico passa por avaliação específica antes de qualquer valor ou prazo. Descreva o tipo de carga na conversa, sem dados de pacientes.' },
    FAQ.nf, FAQ.comprovante, FAQ.contrato
  ],
  finalTitle: 'Tem uma coleta para hoje?'
};

// Páginas de conteúdo: mantêm o texto, trocam só cabeçalho, chamada final, rodapé e barra do celular.
const content = [
  ['blog/index.html', 'site-blog', 'blog'],
  ['blog/motoboy-utilitario-ou-caminhao/index.html', 'site-blog-utilitario-ou-caminhao', 'artigo sobre moto, utilitário ou caminhão'],
  ['blog/quanto-custa-motoboy-campinas/index.html', 'site-blog-quanto-custa', 'artigo sobre quanto custa motoboy'],
  ['blog/transporte-exames-laboratoriais-seguranca/index.html', 'site-blog-exames-laboratoriais', 'artigo sobre transporte de exames'],
  ['centro-de-conhecimento/index.html', 'site-conhecimento', 'centro de conhecimento'],
  ['centro-de-conhecimento/bastidores/index.html', 'site-conhecimento-bastidores', 'bastidores'],
  ['centro-de-conhecimento/glossario/index.html', 'site-conhecimento-glossario', 'glossário'],
  ['perguntas-frequentes/index.html', 'site-perguntas', 'perguntas frequentes'],
  ['sobre/index.html', 'site-sobre', 'página sobre a empresa'],
  ['privacidade/index.html', 'site-privacidade', 'página de privacidade']
].map(([file, code, label]) => ({ file, code, waText: `Olá! Vim pelo site da Brulezzi (${label}) e quero cotar um transporte para minha empresa.` }));

module.exports = { home, services, cities, content, IMG };
