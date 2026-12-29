// Textos das landings (uma por serviço e uma por cidade). Edite aqui e rode: node scripts/build-landings.cjs
// Regras: sempre B2B; nada de vaga de motoboy, mototáxi, comida ou flores; sem preço; sem "&" ou aspas nas perguntas (vão para o JSON-LD).

const IMG = {
  aeroportos: ['van-carga-aerea.webp', 'Van branca aberta com duas caixas ao lado do pátio de cargas de um aeroporto'],
  amostras: ['tubos-caixa-termica.webp', 'Mãos enluvadas colocando tubos de amostra em uma caixa térmica'],
  avenida: ['avenida-dia.webp', 'Motoboy com baú entre carros e ônibus em uma avenida movimentada, de dia'],
  medicas: ['entrega-clinica.webp', 'Motoboy entregando uma bolsa térmica na recepção de uma clínica'],
  central: ['mesa-operacao.webp', 'Pessoa consultando um mapa no notebook, com celular, caderno e chaves da moto na mesa'],
  deposito: ['moto-utilitario-caminhao.webp', 'Moto, utilitário pequeno e caminhão baú lado a lado na frente de um galpão'],
  empresas: ['coleta-escritorio.webp', 'Motoboy recebendo envelopes e uma caixa na porta de uma empresa'],
  frota: ['motos-rua-centro.webp', 'Três motos com baú e um utilitário branco estacionados em uma rua de centro'],
  malote: ['balcao-cartorio.webp', 'Atendente carimbando documentos enquanto o motoboy espera com a pasta no balcão'],
  mapa: ['planejar-rota.webp', 'Duas pessoas conferindo uma rota no mapa impresso, com uma caixa pronta na mesa'],
  semaforo: ['motoboy-comeco-noite.webp', 'Motoboy com baú em um cruzamento no começo da noite'],
  utilitario: ['carregar-maquina.webp', 'Dois homens carregando uma máquina presa com cintas em uma van branca'],
  // Uma foto por página de cidade. São cenas ilustrativas do tipo de carga: o alt descreve a cena e não diz que é a cidade.
  tecidos: ['balcao-tecidos.webp', 'Motoboy retirando um pacote de tecido no balcão de uma loja de atacado'],
  porto: ['porto-dia.webp', 'Mão com envelope de documentos e moto com baú em frente a um terminal de contêineres'],
  cargaAerea: ['guiche-carga-aerea.webp', 'Motoboy entregando documentos no guichê de um terminal de carga aérea'],
  peca: ['engrenagem-embalada.webp', 'Engrenagem sendo embalada em plástico bolha em uma oficina, com uma moto na porta'],
  marginal: ['via-expressa-dia.webp', 'Van branca em via expressa ao lado de um rio, de dia'],
  montagem: ['linha-montagem.webp', 'Mão com luva retirando uma caixa pequena da bancada de uma fábrica'],
  cd: ['centro-distribuicao.webp', 'Lote de caixas sendo levado até a doca em um centro de distribuição'],
  portaria: ['portaria-dia.webp', 'Motoboy entregando um pacote na portaria de uma fábrica'],
  rodovia: ['rodovia-dia.webp', 'Motoboy com baú em uma rodovia de pista dupla, de dia'],
  galpoes: ['galpoes-rodovia.webp', 'Vista aérea de galpões industriais ao lado de uma rodovia'],
  autopecas: ['empilhadeira-autopecas.webp', 'Empilhadeira colocando peças de carro em um caminhão baú no pátio de uma fábrica'],
  instrumental: ['caixa-instrumental.webp', 'Caixa de instrumental cirúrgico no balcão de um hospital, ao lado de um capacete'],
  torres: ['torres-empresariais.webp', 'Motoboy com envelope na mão entrando em um prédio de escritórios'],
  polo: ['portaria-polo.webp', 'Motoboy na portaria de uma indústria com tanques ao fundo'],
  furgao: ['furgao-caixas.webp', 'Furgão branco aberto com caixas e um balde de óleo na porta de uma indústria'],
  rua: ['motoboy-rua-comercial.webp', 'Motoboy guardando uma caixa pequena no baú da moto em uma rua comercial']
};

const FAQ = {
  como: { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página. O assistente automático pergunta o que vai ser levado, o peso, os endereços e o horário. Depois, a equipe indica moto ou utilitário, confere a rota e envia o valor antes da coleta.' },
  horario: { q: 'Tem motoboy 24 horas no fim de semana?', a: 'Tem. O pedido entra 24 horas, todos os dias, inclusive à noite, no fim de semana e em feriados, e o assistente do WhatsApp responde 24 horas. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
  nf: { q: 'Vocês emitem nota fiscal?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Os dados da empresa são pedidos na conversa.' },
  comprovante: { q: 'Como sei que a entrega chegou?', a: 'Pelo registro da entrega: o motoboy ou o motorista do utilitário anota nome, documento e setor de quem recebeu, e esse registro é o seu comprovante. Acompanhamos cada entrega e avisamos você em tempo real pelo WhatsApp. Desde 2018, nenhuma carga foi perdida ou danificada.' },
  contrato: { q: 'Preciso de contrato?', a: 'Não. O pedido avulso dispensa contrato. O contrato mensal é para empresas com entregas recorrentes.' }
};

// Entregas reais do CRM (pedidos fechados), sem nome de cliente. Não inventar: cidade sem pedido fechado fica sem o bloco.
const REAL = {
  'motoboy-jundiai': [['Campinas para o Centro de Jundiaí', '10 kg de fitilho para costura de colchão, de moto.'], ['Campinas para Itupeva', 'Uma peça automotiva de 7 kg, de moto, de uma empresa para outra.']],
  'motoboy-sao-paulo': [['Do Paraíso à Vila Andrade', 'Um livro, de moto, sem sair da capital.'], ['São Paulo para Campinas', 'Um teclado, de moto.'], ['Americana para Higienópolis', 'Uma peça de roupa, de moto.']],
  'motoboy-guarulhos': [['Campinas para o Aeroporto de Guarulhos', 'Um volume pequeno até o Terminal 3, de moto.']],
  'motoboy-santos': [['Campinas para o Centro de Santos', 'Um rastreador de carga, de moto.']],
  'motoboy-indaiatuba': [['Campinas para Indaiatuba', 'Duas câmeras, de moto.']],
  'motoboy-valinhos': [['Campinas para Valinhos', 'Uma caixa de 30 x 30 x 10 cm, do Taquaral ao Vale Verde, de moto.']],
  'motoboy-vinhedo': [['Campinas para Vinhedo', '300 discos de corte e um balde de óleo hidráulico, retirados em dois fornecedores e levados de carro para uma indústria.']],
  'motoboy-americana': [['Do Brás para Americana', 'Coleta urgente em uma loja da capital, pedida de última hora, de moto.'], ['Fornecedores de São Paulo para Americana', 'Material de confecção retirado na capital, de moto.'], ['Americana para Higienópolis', 'Uma peça de roupa, de moto.']]
};
// Assunto extra que só existe naquela cidade (vira um bloco no texto local).
const KEEP_EXTRA = ['motoboy-rio-claro', 'motoboy-guarulhos', 'motoboy-santos', 'motoboy-santo-andre', 'motoboy-sao-bernardo-do-campo'];

// Conteúdo local por cidade: bairros e distritos (b), cidades da região (r), texto próprio (html), pergunta local (faq) e páginas vizinhas (near; '/' = Campinas).
const LOCAL = {
  'motoboy-sao-paulo': {
    html: '<h2>Bairros atendidos em São Paulo e Grande SP</h2><p>Na capital, as coletas saem de empresas no Centro, no Brás e no Bom Retiro, onde ficam confecções e lojas de atacado, na Avenida Paulista, na Zona Leste (Tatuapé e Mooca), na Zona Sul e na Zona Oeste. Amostra de produto, documento, peça e mercadoria de empresa para empresa seguem de moto; caixas e lotes vão de <a href="/veiculo-utilitario/">utilitário</a>.</p><p>Na Grande São Paulo, o atendimento inclui o ABC (Santo André, São Bernardo do Campo e São Caetano do Sul), Cotia e a Granja Viana, Osasco, Barueri e Alphaville, além de Guarulhos. Informe o endereço com número, e a equipe confirma rota, valor e previsão antes da coleta.</p>',
    faq: { q: 'Tem motoboy para empresas no Brás, no Bom Retiro e na Zona Leste de São Paulo?', a: 'Tem. A Brulezzi Transportes coleta em empresas do Brás, do Bom Retiro, do Centro, da Avenida Paulista e da Zona Leste, e também no ABC, em Cotia, Osasco e Barueri. O atendimento é para empresas, 24 horas, todos os dias, e a equipe confirma valor e previsão pelo WhatsApp antes da coleta.' },
    near: ['motoboy-guarulhos', 'motoboy-jundiai', 'motoboy-santos', '/']
  },
  'motoboy-guarulhos': { near: ['motoboy-sao-paulo', 'motoboy-jundiai', '/'] },
  'motoboy-hortolandia': { faq: { q: 'Qual o número de um motoboy perto de mim em Hortolândia?', a: 'O WhatsApp da Brulezzi Transportes é (19) 99244-5953. Mande o endereço da coleta, e a equipe procura o motoboy disponível mais perto dele. O atendimento é para empresas, 24 horas.' }, b: 'Jardim Amanda, Jardim Rosolém, Remanso Campineiro, Jardim Nova Hortolândia e Centro', near: ['motoboy-sumare', 'motoboy-paulinia', '/'] },
  'motoboy-paulinia': { b: 'Betel, João Aranha, Morumbi, Monte Alegre e Centro', near: ['motoboy-sumare', 'motoboy-hortolandia', '/'] },
  'motoboy-rio-claro': { b: 'Distrito Industrial, Cidade Jardim e Centro', r: 'Santa Gertrudes, Cordeirópolis, Limeira e Piracicaba', near: ['motoboy-piracicaba', '/', 'motoboy-sumare', 'motoboy-sao-paulo'] },
  'motoboy-jundiai': {
    b: 'Distrito Industrial, Eloy Chaves, Vila Arens, Anhangabaú e Centro', r: 'Várzea Paulista, Campo Limpo Paulista, Itupeva, Louveira e Cabreúva',
    faq: { q: 'Atendem Itupeva, Louveira e Várzea Paulista?', a: 'Sim. Além de Jundiaí, a Brulezzi Transportes coleta em empresas de Itupeva, Louveira, Várzea Paulista, Campo Limpo Paulista e Cabreúva, de moto ou de utilitário, com pedido 24 horas, todos os dias. A equipe confirma rota, valor e previsão pelo WhatsApp, e a nota fiscal vai para a empresa contratante.' },
    near: ['motoboy-vinhedo', 'motoboy-valinhos', 'motoboy-sao-paulo', '/']
  },
  'motoboy-indaiatuba': {
    html: '<h2>Bairros atendidos em Indaiatuba</h2><p>As coletas saem de empresas em toda a cidade: Distrito Industrial Domingos Giomi, Recreio Campestre Jóia, American Park Empresarial, Cidade Nova, Jardim Morada do Sol, Itaici, Helvetia e Centro. Mande o endereço com número, e a equipe responde com valor e previsão.</p><p>Além de Campinas e Viracopos, as rotas seguem para Salto, Itu e São Paulo. Peça de reposição, contrato, nota fiscal e malote vão de moto; caixas, lotes e equipamentos vão de utilitário, da Fiorino ao Iveco.</p><h2>Entregas rápidas em Indaiatuba</h2><p>O pedido também pode começar e terminar na própria cidade: contrato que vai do Distrito Industrial ao escritório no Centro, peça que sai do fornecedor direto para a linha de produção, nota fiscal que precisa chegar ao cliente antes do fechamento. Você informa os dois endereços e o horário-limite no WhatsApp e recebe o valor por escrito.</p>',
    faq: { q: 'Tem moto boy em Indaiatuba com nota fiscal?', a: 'Tem. A Brulezzi Transportes faz o serviço de motoboy para empresas em Indaiatuba e manda utilitário quando a carga não cabe na moto, com nota fiscal para a empresa contratante e comprovante de quem recebeu. As coletas saem dos distritos industriais, do Centro e dos demais bairros, com rotas para Campinas, Viracopos, Salto, Itu e São Paulo.' },
    near: ['/', 'motoboy-valinhos', 'motoboy-vinhedo', 'motoboy-jundiai']
  },
  'motoboy-santos': { b: 'Centro, Valongo, Paquetá, Macuco, Alemoa, Gonzaga e Ponta da Praia', r: 'São Vicente, Guarujá, Cubatão e Praia Grande', near: ['motoboy-sao-paulo', 'motoboy-guarulhos', '/'] },
  'motoboy-sumare': { b: 'Nova Veneza, Matão, Área Cura, Jardim Picerno e Centro', near: ['motoboy-hortolandia', 'motoboy-paulinia', 'motoboy-americana', '/'] },
  'motoboy-valinhos': { b: 'Capuava, Joapiranga, Vila Santana, Dois Córregos e Centro', near: ['motoboy-vinhedo', 'motoboy-jundiai', '/'] },
  'motoboy-vinhedo': { b: 'o Distrito Industrial, Capela, Pinheirinho e o Centro', near: ['motoboy-valinhos', 'motoboy-jundiai', '/'] },
  'motoboy-americana': { b: 'o Distrito Industrial, Jardim Ipiranga, Cidade Jardim, Praia Azul e o Centro', r: 'Nova Odessa e Santa Bárbara d’Oeste', near: ['motoboy-sumare', 'motoboy-piracicaba', 'motoboy-sao-paulo', '/'] },
  'motoboy-piracicaba': { b: 'Unileste, Uninorte, Santa Terezinha, Paulista e Centro', r: 'Rio das Pedras', near: ['motoboy-rio-claro', 'motoboy-americana', '/'] }
};
// Polos (SP capital e Grande SP, Guarulhos, Santos, ABC): textos em landings-polos.cjs
const POLOS = require('./landings-polos.cjs');
Object.assign(LOCAL, POLOS.LOCAL);
function withPolos(list) {
  const polos = POLOS.cities.map(({ imgKey, ...c }) => ({ ...c, img: IMG[imgKey] }));
  const out = list.map(c => polos.find(p => p.slug === c.slug) || c);
  return [...polos.filter(p => !out.includes(p)), ...out];
}
// Distâncias pela rota do Google Maps, de prefeitura a prefeitura (Viracopos: até o aeroporto), consultadas em 28/12/2026. Arredondadas. Cada cidade tem texto próprio.
const ROTAS = {
  'motoboy-indaiatuba': '<h2>De Indaiatuba para Salto, Viracopos e Campinas</h2><p>A distância é o que mais pesa no valor. Pela rota do Google Maps, saindo da prefeitura de Indaiatuba:</p><ul><li>Salto: 12 km</li><li>Aeroporto de Viracopos: 19 km</li><li>Campinas: 33 km</li><li>Itu: 33 km</li><li>São Paulo: 108 km</li></ul>',
  'motoboy-jundiai': '<h2>Distância de Jundiaí até as cidades vizinhas</h2><p>Quem envia de Jundiaí está mais perto de Louveira e Itupeva do que da capital. Pelo Google Maps, a partir da prefeitura:</p><ul><li>Louveira: 16 km</li><li>Itupeva: 18 km</li><li>Campinas: 39 km</li><li>São Paulo: 64 km</li></ul>',
  'motoboy-hortolandia': '<h2>Sumaré e Campinas ficam a menos de 15 km</h2><p>De prefeitura a prefeitura, o Google Maps marca 14 km de Hortolândia a Sumaré e 15 km até Campinas. Monte Mor fica a 20 km, e o Aeroporto de Viracopos, a 28 km. São rotas curtas, que costumam caber no mesmo dia. Já a capital fica a 110 km, então avise o horário-limite logo no começo da conversa.</p>',
  'motoboy-sumare': '<h2>Motoboy de Sumaré para Nova Odessa e Americana</h2><p>Além de Campinas e Hortolândia, Sumaré tem outras vizinhas por perto. Nova Odessa está a 7 km e Americana a 13 km, a mesma distância de Hortolândia. Paulínia fica a 18 km e Campinas a 30 km. As medidas são da rota do Google Maps, de uma prefeitura à outra.</p><p>Se a mesma coleta precisa passar em duas dessas cidades, mande todas as paradas de uma vez. O valor já sai para a rota inteira.</p>',
  'motoboy-valinhos': '<h2>Quanto Valinhos fica de Campinas, Vinhedo e Itatiba</h2><p>Vinhedo está a 8 km, e Campinas, a 11 km. Itatiba fica a 20 km, e o Aeroporto de Viracopos, a 23 km. Para São Paulo são 88 km. É a rota do Google Maps entre as prefeituras; do seu endereço, a equipe confere na hora de passar o valor.</p>',
  'motoboy-vinhedo': '<h2>Valinhos e Louveira a menos de 10 km de Vinhedo</h2><p>No Google Maps, de prefeitura a prefeitura, Valinhos fica a 7 km e Louveira a 9 km. Depois vêm Viracopos, com 21 km, Jundiaí, com 23 km, e Campinas, com 25 km. São Paulo está a 79 km.</p><p>Na hora de pedir, diga em qual lado da Anhanguera fica a empresa. O retorno da rodovia muda o caminho e pode mudar o valor.</p>',
  'motoboy-paulinia': '<h2>Rotas saindo de Paulínia</h2><ul><li>Sumaré: 17 km</li><li>Campinas: 19 km</li><li>Cosmópolis: 24 km</li><li>Aeroporto de Viracopos: 36 km</li><li>São Paulo: 118 km</li></ul><p>Distâncias do Google Maps, contadas da prefeitura. Para quem está no polo, o que mais segura a coleta costuma ser a portaria, e não a estrada. Deixe o nome do motoboy liberado antes.</p>',
  'motoboy-rio-claro': '<h2>Araras, Limeira e Piracicaba a partir de Rio Claro</h2><p>As três ficam a até 40 km: Araras a 25 km, Limeira a 30 km e Piracicaba a 40 km. Campinas está a 86 km e São Paulo a 178 km, pela rota do Google Maps entre as prefeituras. Nas viagens mais longas, vale combinar a coleta para o começo da manhã.</p>',
  'motoboy-americana': '<h2>De Americana para Santa Bárbara, Nova Odessa e Campinas</h2><p>Nova Odessa está a 7 km e Santa Bárbara d’Oeste a 12 km, rotas curtas para uma moto. Limeira fica a 28 km, Campinas a 38 km e o Aeroporto de Viracopos a 48 km. Até a capital são cerca de 130 km. As distâncias são do Google Maps, contadas da prefeitura.</p>',
  'motoboy-piracicaba': '<h2>Quantos quilômetros de Piracicaba até Campinas e São Paulo</h2><p>Da prefeitura, o Google Maps marca:</p><ul><li>Rio das Pedras: 18 km</li><li>Santa Bárbara d’Oeste: 31 km</li><li>Limeira: 37 km</li><li>Americana e Rio Claro: 40 km</li><li>Campinas: 73 km</li><li>Aeroporto de Viracopos: 77 km</li><li>São Paulo: 159 km</li></ul><p>São Paulo dá mais de duas horas de estrada. Para chegar à capital de manhã, peça a coleta na véspera.</p>'
};
// Como pedir e chamada final próprios de cada cidade, para as páginas não repetirem o mesmo parágrafo.
// São Paulo, Guarulhos e Indaiatuba ficam com o texto antigo até a comparação de 12/01/2027.
const PEDIDO = {
  'motoboy-santos': ['Documento de terminal pede nome do navio ou da agência, número do processo e quem recebe no balcão. Para o resto, bastam os dois endereços, o peso e as medidas. O valor chega pelo WhatsApp antes de alguém sair para a coleta.', 'Diga se vai para o porto, para a retroárea ou para outra cidade da Baixada, e até que horas precisa chegar.'],
  'motoboy-barueri': ['Em prédio de Alphaville, mande a torre, o andar e o nome de quem entrega o envelope na recepção. Em galpão de Tamboré, mande o número da doca e as medidas do lote. Com isso o valor já sai fechado.', 'Mande a torre ou a doca, o destino e o horário. O valor volta na mesma conversa.'],
  'motoboy-osasco': ['Conte o que é, quanto pesa e para onde vai. Se a entrega for na capital, diga a zona e o horário-limite, porque a Marginal cheia muda a previsão. A moto leva até 25 kg; acima disso, segue de <a href="/veiculo-utilitario/">utilitário</a>.', 'Diga o endereço em Osasco, o destino e a hora em que a loja ou o escritório fecha.'],
  'motoboy-santo-andre': ['Para peça, mande o código ou uma foto, o fornecedor e quem libera a retirada. Para nota fiscal, o nome do setor que recebe na portaria. A resposta vem com valor, e a coleta só sai depois do seu ok.', 'Se a máquina está parada, comece a mensagem por isso e mande onde a peça está.'],
  'motoboy-sao-bernardo-do-campo': ['Diga se a carga é uma peça avulsa ou um lote, se precisa de nota na mão do motorista e se a embalagem volta para o fornecedor. Se tiver volta, avise no pedido, para ela já sair na conta.', 'Mande o fornecedor, a doca da fábrica e o horário da linha. Se tiver retorno de embalagem, avise já.'],
  'motoboy-hortolandia': ['Mande o nome da empresa, a portaria certa e o que vai ser retirado. Peça e ferramenta de até 25 kg vão de moto. Caixa grande ou equipamento vai de <a href="/veiculo-utilitario/">utilitário</a>, e a equipe confirma isso antes do valor.', 'Fábrica ou escritório, mande a portaria e o destino. O valor vem antes de o motoboy sair.'],
  'motoboy-paulinia': ['No polo, a entrada depende de cadastro. Pergunte à portaria o que ela exige e mande junto com o pedido; a equipe devolve nome, placa e documento do motoboy para você liberar. Para endereço na cidade, bastam coleta, entrega e peso.', 'Vai entrar no polo? Mande o nome da portaria junto com o endereço, e a liberação começa antes da coleta.'],
  'motoboy-rio-claro': ['Escreva o que é o material, sem dados de pacientes, o peso e quem recebe. Para hospital, diga o setor e o horário da cirurgia ou da coleta. Se for para outra cidade, a equipe já passa a previsão da estrada junto com o valor.', 'Com hora marcada em hospital ou laboratório, mande o horário na primeira mensagem.'],
  'motoboy-jundiai': ['Se a carga sai de centro de distribuição, mande a doca, o horário do agendamento e quantos volumes são. Se é documento ou peça, só os dois endereços e o peso. A equipe responde com o veículo certo e o valor.', 'Vai para São Paulo ou para Campinas? Mande a doca ou a recepção de saída e o horário do destino.'],
  'motoboy-sumare': ['Diga de qual galpão sai, para qual cidade vai e se há mais de uma parada. Campinas, Hortolândia e Nova Odessa podem entrar no mesmo pedido. O valor vem com todas as paradas na conta.', 'Mande a lista de endereços do dia, na ordem que preferir, e receba o valor do trajeto inteiro.'],
  'motoboy-valinhos': ['Uma foto da caixa com as medidas já ajuda. Se a entrega se repete, conte em quais dias: a rota fixa para Campinas ou Vinhedo sai com valor combinado antes da primeira coleta.', 'Entrega de uma vez ou rota da semana, mande os endereços e veja o valor antes de decidir.'],
  'motoboy-vinhedo': ['Se for buscar em mais de um fornecedor, mande a lista com endereço, o que retirar em cada um e em nome de quem. Foi assim que levamos discos de corte e óleo hidráulico para uma indústria da cidade.', 'Mande os fornecedores e o endereço em Vinhedo. O valor já vem com todas as retiradas.'],
  'motoboy-americana': ['Para retirar material em São Paulo, mande o nome da loja, o número do pedido e se já está pago. Confira com o vendedor até que horas ele libera a mercadoria. Para sair de Americana, bastam os dois endereços e o peso.', 'Pedido pronto no Brás ou no Bom Retiro? Mande a loja, o número do pedido e o endereço em Americana.'],
  'motoboy-piracicaba': ['Peça de oficina ou de indústria: mande foto, peso e o nome de quem entrega. Para Campinas e São Paulo, diga o horário-limite do destino, porque a estrada pesa na previsão. O que passa de 25 kg vai de <a href="/veiculo-utilitario/">utilitário</a>.', 'Mande a oficina ou a fábrica de saída, o destino e o horário. O valor chega antes de qualquer coleta.']
};
const joinE = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a[0];
function localExtra(c, all) {
  const x = LOCAL[c.slug] || {};
  const name = s => s === '/' ? 'Campinas' : all.find(o => o.slug === s).cidade;
  let out = x.html || '';
  const fecho = ['Mande o endereço com número, e a equipe responde com valor e previsão.', 'Com o endereço completo, a equipe já passa valor e previsão na conversa.', 'Mande o endereço com número e receba o valor na conversa.'][c.cidade.length % 3];
  if (x.b) out += `<h2>Bairros atendidos em ${c.cidade}</h2><p>As coletas saem de empresas de toda a cidade, como ${x.b}.${x.r ? ` Também atendemos ${x.r}.` : ''} ${fecho}</p>`;
  out += ROTAS[c.slug] || '';
  if (x.near) out += `<h2>Cidades perto de ${c.cidade}</h2><p>Veja também ${joinE(x.near.map(s => `<a href="${s === '/' ? '/' : '/' + s + '/'}">motoboy em ${name(s)}</a>`))}.</p>`;
  return out;
}

const cities = withPolos([
  {
    slug: 'motoboy-hortolandia', cidade: 'Hortolândia', img: IMG.montagem,
    title: 'Motoboy em Hortolândia para Empresas 24h',
    description: 'Motoboy em Hortolândia 24h para empresas: peça, documento e malote de moto; caixas de utilitário. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Hortolândia para empresas',
    lead: 'Motoboy em Hortolândia para empresas, com pedido 24 horas, todos os dias. Peça, ferramenta e documento vão de moto entre as indústrias da cidade, Campinas e Sumaré. Caixas, lotes e equipamentos vão de utilitário, da Fiorino ao Iveco.',
    extra: { h: 'Indústrias e galpões', p: 'Ferramenta que ficou na outra unidade, documento para assinar na fábrica vizinha. Vai de moto no mesmo dia.' },
    local: '<h2>Empresa de motoboy em Hortolândia</h2><p>Hortolândia faz divisa com Campinas e Sumaré e concentra indústrias e galpões. A SP-101 liga a cidade a Campinas, e é por ela que passam as coletas entre as fábricas e os escritórios da região. Nas entregas rápidas entre fábricas, a coleta em horário comercial é feita a partir de 25 minutos depois da sua aprovação, com o tempo confirmado na conversa.</p><p>Peça avulsa, ferramenta e documento vão de moto. Lote de peças, caixas e equipamento seguem no <a href="/veiculo-utilitario/">frete com utilitário</a>, com ajudante quando a empresa pedir. Na conversa, informe peso, medidas, regras de acesso e horário de recebimento da portaria. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>. Do outro lado da divisa, a mesma equipe atende <a href="/motoboy-sumare/">Sumaré</a>.</p>',
    faq: { q: 'Quanto custa um motoboy em Hortolândia?', a: 'Não há tabela fixa. Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio e o horário. Uma peça entre dois bairros de Hortolândia custa menos que uma rota até São Paulo. O valor chega por escrito no WhatsApp antes da coleta.' },
    faq2: { q: 'Dá para mandar peça urgente à noite?', a: 'Dá. O pedido entra 24 horas, todos os dias. Informe na conversa a peça, o endereço e o horário de recebimento. De madrugada, o horário da coleta é combinado à parte.' },
    answer: { q: 'Serviço de motoboy 24 horas em Hortolândia', a: 'A Brulezzi Transportes leva peça, ferramenta e documento entre indústrias e galpões de Hortolândia, Campinas e Sumaré, com pedido 24 horas, todos os dias. O que cabe na moto vai de moto; caixas e lotes vão de utilitário, da Fiorino ao Iveco. O valor sai antes da coleta, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Dá para ter rota fixa até Campinas?', a: 'Dá. Quem leva peça ou documento toda semana pode combinar rota fixa ou sob demanda no contrato mensal, que é opcional. Informe na conversa o dia, o horário e as regras da portaria. O pedido avulso continua sem contrato.' }
  },
  {
    slug: 'motoboy-paulinia', cidade: 'Paulínia', img: IMG.polo,
    title: 'Motoboy em Paulínia para Empresas 24h',
    description: 'Motoboy em Paulínia 24h para empresas do polo industrial: laudo, contrato e peça até Campinas. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Paulínia para empresas',
    lead: 'Motoboy em Paulínia para empresas do polo industrial e da cidade, com pedido 24 horas, todos os dias. Laudo, contrato e peça de reposição vão de moto. Material em volume vai de utilitário, da Fiorino ao Iveco, avulso ou em rota fixa.',
    extra: { h: 'Polo industrial', p: 'Laudos, contratos, malotes e peças de reposição entre empresas do polo industrial e Campinas.' },
    local: '<h2>Motoboy para o polo industrial de Paulínia</h2><p>Paulínia abriga um polo industrial e fica ao lado de Campinas pela SP-332. É uma cidade de empresas grandes, fornecedores e prestadores de serviço, que pedem coleta e entrega de documentos no mesmo dia: contrato, laudo e peça de reposição. Documento e peça vão de moto; caixas e material em volume vão de <a href="/veiculo-utilitario/">utilitário</a>.</p><p>Em horário comercial, a coleta é feita a partir de 25 minutos depois da sua aprovação, e a equipe confirma o tempo. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>. Para malote com protocolo, veja <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faq: { q: 'Vocês entram em área industrial?', a: 'Sim, conforme as regras de acesso de cada local. Área industrial exige autorização, então informe na conversa a portaria, os documentos exigidos para entrar e o horário de recebimento. O motoboy informa nome, placa e documento para a liberação.' },
    faq2: { q: 'Como peço uma coleta até Campinas?', a: 'Pelo WhatsApp. O assistente reúne carga, endereços e horário, e a equipe indica moto ou utilitário e confirma valor e previsão antes da coleta. Para rota que se repete, existe o contrato mensal opcional.' },
    answer: { q: 'Motoboy em Paulínia 24 horas', a: 'A Brulezzi Transportes leva laudo, contrato, peça de reposição e malote entre empresas de Paulínia e Campinas, com pedido 24 horas, todos os dias. Documento vai de moto; caixas e lotes vão de utilitário. O valor sai antes da coleta.' },
    faqExtra: { q: 'Levam laudo com protocolo?', a: 'Levamos. Laudo, contrato e documento com protocolo seguem entre Paulínia e Campinas, com registro de nome, documento e setor de quem recebeu. Informe o destino e o horário-limite na conversa, e a equipe confirma o valor.' }
  },
  {
    slug: 'motoboy-rio-claro', cidade: 'Rio Claro', img: IMG.instrumental,
    title: 'Motoboy em Rio Claro: Entrega para Empresas 24h',
    description: 'Motoboy em Rio Claro 24h para empresas: entregas rápidas na cidade, em Limeira, Piracicaba e Campinas. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Rio Claro para empresas',
    lead: 'Motoboy em Rio Claro para empresas, com entregas rápidas na cidade e rota para Campinas. Documento e instrumental vão de moto, e lote de material vai de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Material cirúrgico e laboratorial', p: 'Documento e instrumental entre empresas do setor em Rio Claro e Campinas. O que pede cuidado especial é avaliado antes.' },
    local: '<h2>Entregas rápidas em Rio Claro</h2><p>Rio Claro fica na Washington Luís (SP-310), que liga a cidade à Anhanguera e a Campinas. A coleta é feita por um parceiro que já está na cidade, perto da sua empresa, a partir de 25 minutos depois da sua aprovação em horário comercial, com o tempo confirmado por endereço.</p><p>Indústrias, comércio e empresas de material cirúrgico e laboratorial pedem o serviço com mais frequência. Documento e instrumental vão de moto; caixas maiores vão de <a href="/veiculo-utilitario/">utilitário</a>. Veja também <a href="/transporte-cargas-medicas/">transporte de material de laboratório</a>. Quem tem rota semanal pode fechar o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>.</p>',
    faq: { q: 'Levam material cirúrgico e laboratorial?', a: 'Sim, para documentos, instrumentais e material comum, com avaliação prévia dos requisitos de cada carga. Itens com exigência especial, como temperatura controlada, só são aceitos depois dessa avaliação.' },
    faq2: { q: 'Atendem todo dia ou só em dia marcado?', a: 'Todos os dias. O pedido entra 24 horas, e a equipe confirma rota, valor e previsão antes da coleta. De madrugada, o horário é combinado à parte.' },
    answer: { q: 'Motoboy em Rio Claro 24 horas', a: 'A Brulezzi Transportes atende empresas em Rio Claro com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. Documento e peça vão de moto; caixas e material em volume vão de utilitário, com rota para Campinas. O valor chega antes da coleta.' },
    faqExtra: { q: 'Qual o prazo de entrega?', a: 'Depende do destino. A equipe confere o endereço e informa a previsão de entrega junto com o valor. Você aprova, e só então a coleta sai.' }
  },
  {
    slug: 'motoboy-jundiai', cidade: 'Jundiaí', img: IMG.cd,
    title: 'Motoboy em Jundiaí 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em Jundiaí 24h para empresas: entregas rápidas na cidade, coleta programada e rota para Campinas e São Paulo. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Jundiaí para empresas',
    lead: 'Motoboy em Jundiaí para empresas, com entregas rápidas e coleta programada para São Paulo e Campinas. Documento e peça vão de moto. Lote de centro de distribuição vai de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Centros de distribuição', p: 'Lote que troca de unidade, reposição para a loja, documento urgente para a matriz.' },
    local: '<h2>Motoboy em Jundiaí para São Paulo e Campinas</h2><p>Jundiaí fica no meio do caminho entre São Paulo e Campinas, com acesso à Anhanguera e à Bandeirantes. Centros de distribuição, indústrias e transportadoras da cidade pedem coleta programada, lote maior e entrega entre unidades.</p><p>Documento e peça vão de moto. Caixas e lotes seguem no <a href="/veiculo-utilitario/">frete com utilitário</a>. Para coleta que se repete toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>. Na mesma rodovia, veja também <a href="/motoboy-vinhedo/">Vinhedo</a> e <a href="/motoboy-sao-paulo/">São Paulo</a>.</p><h2>Entregas rápidas em Jundiaí</h2><p>Nem toda coleta sai da cidade. O motoboy leva contrato ao escritório de contabilidade, nota fiscal ao cliente, peça de reposição à unidade do outro lado da cidade ou documento ao cartório no mesmo dia. O pedido dentro de Jundiaí segue o mesmo fluxo: você chama no WhatsApp, informa os dois endereços e o horário-limite, e recebe o valor antes da coleta.</p><p>Para fora da cidade, as rotas seguem para Campinas e para a capital. A <a href="/">sede da Brulezzi fica em Campinas</a>, e o mesmo contato atende as duas pontas, com uma nota fiscal para a empresa contratante.</p>',
    faq: { q: 'Atendem centro de distribuição?', a: 'Sim. Atendemos coleta programada entre unidades, lotes e documento urgente, de moto ou de utilitário conforme o volume.' },
    faq2: { q: 'Fazem entrega fora do horário comercial?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias, inclusive à noite e em feriados. A equipe confirma valor e previsão antes da coleta, pelo WhatsApp.' },
    answer: { q: 'Empresa de motoboy em Jundiaí', a: 'A Brulezzi Transportes atende empresas de Jundiaí com moto para documento e peça, e com utilitário para caixas e lotes. Em horário comercial, a coleta é feita de 20 a 40 minutos depois da sua aprovação e também pode ser programada entre unidades. Os pedidos entram 24 horas, e a equipe confirma o valor antes.' },
    faqPrice: { q: 'Quanto custa um motoboy em Jundiaí?', a: 'Cada rota tem o seu valor. Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio da Anhanguera ou da Bandeirantes e o horário. Um documento entre dois bairros de Jundiaí sai mais barato que uma coleta até Campinas ou a capital. Você manda os endereços pelo WhatsApp e recebe o valor por escrito antes da coleta.' },
    faqExtra: { q: 'Como agendo coleta entre unidades?', a: 'Pelo WhatsApp. Informe as unidades de origem e destino, o dia, o horário e o volume. A equipe indica moto ou utilitário pelo peso e pelas medidas e confirma o valor antes da coleta. Quem repete a rota toda semana pode fechar o contrato mensal, opcional.' }
  },
  {
    slug: 'motoboy-indaiatuba', cidade: 'Indaiatuba', img: IMG.rodovia,
    title: 'Motoboy em Indaiatuba 24h para Empresas e Entregas Rápidas',
    description: 'Motoboy em Indaiatuba 24h para empresas: documento, peça e caixa na cidade, para Campinas e Viracopos. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Indaiatuba para empresas',
    lead: 'Precisa de motoboy em Indaiatuba? Mande os dois endereços no WhatsApp e receba o valor antes da coleta. Documento e peça vão de moto; caixas e lotes vão de utilitário, da Fiorino ao Iveco. Para empresas, 24 horas, todos os dias.',
    extra: { h: 'Distritos industriais e Viracopos', p: 'Documentos e peças entre os distritos industriais, Campinas e a região do Aeroporto de Viracopos.' },
    local: '<h2>Empresa de motoboy em Indaiatuba</h2><p>Ao longo da SP-75, que liga Indaiatuba a Campinas e passa perto de Viracopos, ficam os distritos industriais da cidade, com fábricas, fornecedores e operações de logística que pedem serviço de motoboy para peça, contrato e malote no mesmo dia.</p><p>Na conversa, informe as regras de acesso do local e o horário de recebimento. Quem despacha carga ou documento pelo aeroporto pode ver a página de <a href="/despacho-aeroportos/">despacho em aeroportos</a>. Para volume maior, veja o <a href="/veiculo-utilitario/">frete com utilitário</a>. Para rota fixa, veja o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>.</p>',
    faq: { q: 'Preciso de contrato para pedir?', a: 'Não. O pedido avulso dispensa contrato. Clique em Cotar no WhatsApp e informe carga, endereços e horário. A equipe indica moto ou utilitário, confere a rota e confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Levam documento e peça até Viracopos?', a: 'Sim. Levamos documentos e peças entre Indaiatuba, Campinas e a região de Viracopos, e também para São Paulo. A entrada em áreas restritas do aeroporto depende de autorização do local.' },
    answer: { q: 'Motoboy em Indaiatuba 24 horas', a: 'A Brulezzi Transportes atende empresas em Indaiatuba com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. Em horário comercial, a coleta é feita a partir de 25 minutos depois da sua aprovação. À noite e em feriado, a equipe confirma o tempo depois do seu ok. As rotas seguem para Campinas, Viracopos e São Paulo. O pedido avulso não exige contrato.' },
    faqPrice: { q: 'Quanto custa um motoboy em Indaiatuba?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. Uma entrega dentro de Indaiatuba custa menos que uma rota até Campinas ou São Paulo. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Tem rota fixa para Campinas?', a: 'Tem. Para envio toda semana, o contrato mensal fixa dia, horário e paradas, com uma nota fiscal por mês. É opcional: o pedido avulso segue sem contrato.' }
  },
  {
    slug: 'motoboy-sumare', cidade: 'Sumaré', img: IMG.galpoes,
    title: 'Motoboy em Sumaré: Empresa de Entrega 24h',
    description: 'Empresa de motoboy em Sumaré, 24h: peça e documento de moto, caixas de utilitário, até Campinas, Hortolândia e Americana. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Sumaré para empresas',
    lead: 'Empresa de motoboy em Sumaré para indústrias, galpões e escritórios. Nota fiscal, contrato e peça de linha vão de moto para Campinas e Hortolândia, e caixas vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Coletas entre indústrias', p: 'Peça de linha, nota fiscal e contrato entre indústrias e galpões de Sumaré, Campinas e Hortolândia.' },
    local: '<h2>Coleta e entrega entre Sumaré e Campinas</h2><p>A Anhanguera corta Sumaré, e a cidade faz divisa com Campinas e Hortolândia. As indústrias e os galpões daqui trocam material com as vizinhas várias vezes por dia: a peça que falta na linha, a nota que tem de acompanhar a carga, o contrato para assinar.</p><p>Diga o setor que recebe e até que horas a portaria funciona. O que não cabe na moto vai no <a href="/veiculo-utilitario/">frete com utilitário</a>, e a rota de toda semana pode virar <a href="/motoboy-para-empresas/">contrato mensal</a>. Quem opera também em <a href="/motoboy-hortolandia/">Hortolândia</a> usa o mesmo contato.</p>',
    faq: { q: 'Levam documentos e peças entre Sumaré e Campinas?', a: 'Sim. Documento e peça vão de moto, e caixas vão de utilitário, entre Sumaré, Campinas e Hortolândia, em entrega avulsa ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Atendem todo dia, inclusive à noite?', a: 'Sim. A Brulezzi Transportes recebe pedidos 24 horas, todos os dias, inclusive à noite e em feriados. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
    answer: { q: 'Motoboy em Sumaré para empresas', a: 'A Brulezzi Transportes manda moto ou utilitário para indústrias e galpões de Sumaré, com pedido 24 horas, todos os dias. Documento e peça vão de moto; caixas e lotes vão de utilitário. O valor chega pelo WhatsApp antes da coleta.' },
    faqExtra: { q: 'Dá para pedir sem contrato?', a: 'Dá. O pedido avulso não exige contrato: a empresa chama no WhatsApp, recebe o valor e aprova. Quem envia toda semana pode combinar o contrato mensal, que é opcional. A nota fiscal sai para a empresa contratante.' }
  },
  {
    slug: 'motoboy-valinhos', cidade: 'Valinhos', img: IMG.rua,
    title: 'Motoboy em Valinhos para Empresas: Entrega 24h',
    description: 'Motoboy em Valinhos 24h para empresas: documento, malote e caixa para Campinas e Vinhedo, avulso ou em rota fixa. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Valinhos para empresas',
    lead: 'Motoboy em Valinhos para empresas, avulso ou em rota fixa para Campinas e Vinhedo. Malote e documento vão de moto, e caixas vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    extra: { h: 'Rotina entre unidades', p: 'Documentos e malotes entre unidades de Valinhos, Campinas e Vinhedo, em horário combinado.' },
    local: '<h2>Entregas rápidas em Valinhos</h2><p>Valinhos fica entre Campinas e Vinhedo, com acesso pela Anhanguera e pela Rodovia Flávio de Carvalho, onde ficam indústrias e comércio da cidade. Para a empresa daqui, quase tudo é rotina curta: o documento do dia, o malote da unidade vizinha, a peça que sai de manhã. Quando a carga não cabe na moto, vai de <a href="/veiculo-utilitario/">utilitário</a>. A coleta em horário comercial é feita a partir de 25 minutos depois da sua aprovação, com o tempo confirmado pela equipe.</p><p>Combine frequência, paradas e janela de coleta na conversa. Para rota repetida, o <a href="/motoboy-para-empresas/">contrato mensal</a> evita pedir toda vez. Para o que não pode esperar, veja o <a href="/motoboy-24h/">motoboy urgente 24 horas</a>.</p>',
    faq: { q: 'Dá para ter rota fixa?', a: 'Dá. Para demanda recorrente, combinamos rota fixa ou sob demanda, ajustada à rotina da sua empresa.' },
    faq2: { q: 'Tem entrega urgente à noite?', a: 'Tem. O pedido entra 24 horas, todos os dias. A equipe confirma valor e previsão antes da coleta. De madrugada, o horário é combinado à parte.' },
    answer: { q: 'Serviço de motoboy em Valinhos', a: 'A Brulezzi Transportes atende empresas de Valinhos com pedido 24 horas, todos os dias, em rota fixa ou sob demanda. Malote e documento para Campinas e Vinhedo vão de moto; caixas e lotes vão de utilitário. A equipe envia o valor pelo WhatsApp antes da coleta.' },
    faqExtra: { q: 'Qual veículo leva a minha caixa?', a: 'Depende de peso e medidas. A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, vai utilitário: Fiorino ou pickup até 550 kg, van ou HR até 1.500 kg e Iveco até 2.000 kg. A equipe indica o veículo pelo WhatsApp antes de confirmar o valor.' }
  },
  {
    slug: 'motoboy-vinhedo', cidade: 'Vinhedo', img: IMG.furgao,
    title: 'Motoboy em Vinhedo para Empresas: Entrega 24h',
    description: 'Motoboy em Vinhedo 24h para empresas: documento, peça e caixa para Valinhos, Jundiaí e Campinas. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Vinhedo para empresas',
    lead: 'Motoboy em Vinhedo para empresas da cidade e da Anhanguera, com rota para Valinhos, Campinas e Jundiaí. Documento e peça pequena vão de moto, e caixas e lotes vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas; de madrugada, o horário da coleta é combinado.',
    extra: { h: 'Indústrias nas rodovias', p: 'Documentos e peças entre empresas da Anhanguera e da Bandeirantes e as cidades de Valinhos e Campinas.' },
    local: '<h2>Empresa de motoboy em Vinhedo</h2><p>Vinhedo fica na Anhanguera, entre Valinhos e Jundiaí, com acesso à Bandeirantes. Muitas empresas ficam à beira da pista, com saída para Campinas de um lado e para Jundiaí e a capital do outro. Depois que você aprova o valor, a coleta em horário comercial é feita a partir de 25 minutos, e a equipe confirma o tempo.</p><p>Documento e peça avulsa vão de moto. Caixas, lotes e equipamentos vão de <a href="/veiculo-utilitario/">utilitário</a>, com ajudante quando a empresa pedir. Informe o volume e as regras de recebimento na conversa. Para as cidades vizinhas, veja <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-valinhos/">Valinhos</a>.</p>',
    faq: { q: 'Levam documentos entre Vinhedo, Valinhos e Campinas?', a: 'Sim. Documento e peça vão de moto, e caixas vão de utilitário, em entrega avulsa ou rota recorrente. A equipe confirma valor e previsão antes da coleta.' },
    faq2: { q: 'Quanto custa um motoboy em Vinhedo?', a: 'Depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confirma o valor por escrito na conversa, antes da coleta, e a Brulezzi emite nota fiscal para a empresa contratante.' },
    answer: { q: 'Serviço de motoboy 24 horas em Vinhedo', a: 'O pedido entra 24 horas, todos os dias; de madrugada, o horário da coleta é combinado. Documento e peça vão de moto para Valinhos, Campinas ou Jundiaí. Carga mais pesada vai de utilitário. Você recebe o valor antes da coleta.' },
    faqExtra: { q: 'Dá para mandar algo para a capital?', a: 'Dá. A Brulezzi atende todo o estado de São Paulo, e a rota para a capital segue pela Anhanguera ou pela Bandeirantes. A equipe confirma rota, valor e previsão por endereço antes da coleta.' }
  },
  {
    slug: 'motoboy-americana', cidade: 'Americana', img: IMG.tecidos,
    title: 'Motoboy em Americana SP para Empresas 24h',
    description: 'Motoboy em Americana 24h para empresas: coleta no Brás e no Bom Retiro, peça e documento na região. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Americana para empresas',
    lead: 'Motoboy em Americana para confecções, indústrias e escritórios, com pedido 24 horas, todos os dias. Buscamos material em fornecedor de São Paulo, levamos peça pronta para a capital e fazemos entregas em Santa Bárbara d’Oeste e Nova Odessa.',
    extra: { h: 'Confecções', p: 'Tecido, aviamento e peça pronta entre Americana e a capital.' },
    local: '<h2>Coleta no Brás e no Bom Retiro com entrega em Americana</h2><p>Foi a rota que mais fizemos para Americana em dezembro. O fornecedor separa o material, o motoboy retira no balcão em nome da empresa e traz para a oficina. Dá para passar em mais de uma loja na mesma viagem, desde que os endereços venham no pedido.</p><p>Antes de chamar, confira com a loja se o pacote está pronto, em nome de quem está e até que horas ela entrega. São cerca de 130 km até a capital, então perder o horário da loja custa o dia. No sentido contrário, a peça pronta sai de Americana para o cliente em São Paulo.</p><h2>Frete em Americana com utilitário</h2><p>A moto leva até 25 kg, numa caixa de até 45 x 30 x 70 cm. Rolo de tecido, fardo e lote de caixas passam disso e vão de <a href="/veiculo-utilitario/">utilitário</a>, da Fiorino ao Iveco. Mande a medida do rolo ou o número de caixas, e a equipe indica o veículo.</p><p>Fiorino e pickup costumam sair no mesmo dia. Van, HR e Iveco pedem mais antecedência.</p>',
    faq: { q: 'Vocês retiram mercadoria em loja de São Paulo e trazem para Americana?', a: 'Sim. O motoboy retira no Brás, no Bom Retiro ou em outro bairro da capital e entrega na sua empresa em Americana. Mande o endereço da loja, o nome em que o pacote está e o horário em que ela fecha.' },
    faq2: { q: 'Em quanto tempo o motoboy chega em Americana?', a: 'Em horário comercial, de 20 a 40 minutos depois da sua aprovação. Fora desse horário e em feriado, a equipe confirma o tempo depois do seu ok.' },
    faqPrice: { q: 'Quanto custa um motoboy em Americana?', a: 'Depende da distância, do veículo, das paradas e do horário. Ir até Nova Odessa, a 7 km, custa bem menos que buscar material na capital, a 130 km. O valor chega por escrito no WhatsApp antes da coleta.' },
    answer: { q: 'Tem motoboy para empresas em Americana SP?', a: 'Tem. A Brulezzi Transportes atende empresas de Americana com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. Em dezembro de 2026, fizemos coletas em São Paulo para uma confecção da cidade e levamos peça pronta para a capital. O valor sai antes da coleta, com nota fiscal.' },
    faqExtra: { q: 'Atendem Santa Bárbara d’Oeste e Nova Odessa?', a: 'Atendemos as duas. A coleta pode ser em uma cidade e a entrega em outra, no mesmo pedido. Se forem várias paradas, mande todas de uma vez para o valor sair fechado.' }
  },
  {
    slug: 'motoboy-piracicaba', cidade: 'Piracicaba', img: IMG.peca,
    title: 'Motoboy em Piracicaba para Empresas 24h',
    description: 'Motoboy em Piracicaba 24h para empresas: peça, documento e malote na cidade, em Limeira e em Campinas. Valor antes da coleta. WhatsApp (19) 99244-5953.',
    h1: 'Motoboy em Piracicaba para empresas',
    lead: 'Motoboy em Piracicaba para indústrias, oficinas e escritórios, com pedido 24 horas, todos os dias. Peça, documento e malote vão de moto pela cidade ou até Limeira, Campinas e São Paulo. O que não cabe na moto vai de utilitário.',
    extra: { h: 'Indústria', p: 'Peça e documento entre fábrica e fornecedor.' },
    local: '<h2>Entrega de peça e documento nos distritos industriais</h2><p>A coleta pode sair do Unileste, do Uninorte ou de um fornecedor no Centro. Peça pequena, amostra, contrato e nota fiscal vão de moto de um portão ao outro.</p><p>Na primeira mensagem, diga qual é a portaria, o setor e o nome de quem recebe. O motoboy informa nome, placa e documento para o cadastro na entrada.</p><h2>Frete em Piracicaba: quando a moto não serve</h2><p>Passou de 25 kg ou não cabe numa caixa de 45 x 30 x 70 cm, vai de <a href="/veiculo-utilitario/">utilitário</a>. Fiorino e pickup atendem caixas e equipamento menor. Van, HR e Iveco levam lote maior, até 2.000 kg no Iveco, e precisam ser pedidos com mais antecedência. Peso, medidas e uma foto da carga já bastam para a equipe indicar o veículo.</p>',
    faq: { q: 'Fazem entrega de Piracicaba para Campinas no mesmo dia?', a: 'Fazemos, conforme o horário do pedido. São 73 km entre as prefeituras, pouco mais de uma hora de estrada sem trânsito. Diga até que horas o destino recebe, e a equipe confirma se dá tempo antes de você aprovar.' },
    faq2: { q: 'Quanto tempo leva para o motoboy chegar em Piracicaba?', a: 'A partir de 25 minutos depois da sua aprovação, em horário comercial. O tempo muda com o endereço, e a equipe confirma na conversa. À noite e em feriado, a confirmação vem depois do seu ok.' },
    faqPrice: { q: 'Qual o valor de um motoboy em Piracicaba?', a: 'O que mais pesa é a distância. Veículo, paradas, espera, pedágio e horário também entram na conta. Mande os dois endereços pelo WhatsApp e receba o valor por escrito antes da coleta.' },
    answer: { q: 'Motoboy em Piracicaba 24 horas', a: 'A Brulezzi Transportes atende empresas em Piracicaba com motoboy e utilitário, e o pedido entra 24 horas, todos os dias. A sede fica em Campinas, e a equipe procura o motoboy disponível mais perto da sua coleta. O valor sai antes, e a nota fiscal vai para a empresa contratante.' },
    faqExtra: { q: 'Preciso de contrato para pedir uma entrega?', a: 'Não. Você pode pedir uma entrega só. Se a rota se repete toda semana, existe o contrato mensal, que é opcional.' }
  }
]).map((c, i, all) => ({
  path: '/' + c.slug + '/',
  code: 'site-cidade-' + c.slug.replace('motoboy-', ''),
  waText: `Olá! Quero cotar um motoboy para minha empresa em ${c.cidade}.`,
  title: c.title, description: c.description,
  crumb: 'Motoboy para empresas em ' + c.cidade,
  eyebrow: 'Coletas para empresas · ' + c.cidade,
  h1: c.h1, lead: c.lead, img: c.img,
  howText: (PEDIDO[c.slug] || [])[0], finalText: (PEDIDO[c.slug] || [])[1], solto: !!PEDIDO[c.slug],
  city: true, real: REAL[c.slug], realTitle: `Motoboy em ${c.cidade}: entregas que já fizemos`,
  howTitle: `Como pedir motoboy em ${c.cidade}`,
  faqTitle: ['Dúvidas antes de pedir', 'O que as empresas perguntam', 'Antes do primeiro pedido'][(i + 2) % 3],
  answer: c.answer,
  local: c.local + (KEEP_EXTRA.includes(c.slug) ? `<h2>${c.extra.h}</h2><p>${c.extra.p}</p>` : '') + localExtra(c, all),
  faqs: [c.faq, c.faq2, c.faqPrice, c.faqExtra, (LOCAL[c.slug] || {}).faq].filter(Boolean),
  finalTitle: [`Coleta em ${c.cidade} hoje?`, `Precisa de coleta em ${c.cidade}?`, `Tem envio saindo de ${c.cidade}?`][i % 3],
  serviceType: 'Motoboy e utilitário para empresas',
  areaServed: [c.cidade, 'Campinas']
}));

const services = [
  {
    path: '/motoboy-24h/', code: 'site-motoboy-urgente',
    waText: 'Olá! Preciso de um motoboy urgente para minha empresa.',
    title: 'Motoboy 24 Horas e Entrega Urgente para Empresas',
    description: 'Precisa de motoboy urgente? Documento e peça vão de moto, caixa e lote vão de utilitário. Pedido 24 horas, todos os dias. WhatsApp (19) 99244-5953.',
    crumb: 'Motoboy 24 horas e urgente', eyebrow: 'Coleta urgente · Campinas e todo o estado de SP',
    h1: 'Motoboy 24 horas e entrega urgente para empresas, de moto ou utilitário',
    lead: 'Precisa de motoboy urgente? Mande no WhatsApp a coleta, a entrega e o que vai ser levado. A equipe confere quem está perto e passa o valor antes de sair. Documento e peça vão de moto; caixa e lote vão de utilitário, da Fiorino ao Iveco. O pedido entra 24 horas, todos os dias.',
    answer: { q: 'Tem motoboy à noite e de madrugada?', a: 'Tem. A Brulezzi Transportes recebe pedidos de empresas 24 horas, todos os dias, de moto e de utilitário. À noite, de madrugada e em feriado, a equipe procura quem está disponível mais perto e confirma o tempo de coleta depois do seu ok. Em horário comercial, a coleta em Campinas é feita de 20 a 40 minutos depois da sua aprovação; nas cidades vizinhas, a partir de 25 minutos.' },
    howTitle: 'Pedido urgente pelo WhatsApp',
    faqTitle: 'Dúvidas sobre coleta urgente',
    img: IMG.semaforo,
    casesTitle: 'O que costuma sair com urgência',
    cases: [
      { h: 'Peça parada na operação', p: 'Componente ou ferramenta que precisa chegar hoje para a produção não parar. Se cabe na moto, vai de moto.' },
      { h: 'Documento com horário-limite', p: 'Contrato, nota fiscal ou malote que precisa chegar antes do fechamento do destino. Vai de moto.' },
      { h: 'Lote para hoje', p: 'Caixas, estoque ou equipamento que precisa trocar de unidade no mesmo dia. Vai de Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir. Para HR e Iveco, a equipe confirma a disponibilidade e o horário junto com o valor.' },
      { h: 'Pedido fora do expediente', p: 'À noite, no sábado, no domingo ou no feriado, o assistente do WhatsApp recebe o pedido. De madrugada, a equipe combina o horário da coleta.' }
    ],
    local: '<h2>O que mandar para a entrega urgente sair logo</h2><p>O que mais atrasa uma urgência é informação faltando. Mande tudo na primeira mensagem:</p><ul><li>endereço da coleta e da entrega, com número;</li><li>o que é, com tamanho e peso;</li><li>até que horas precisa chegar;</li><li>nome de quem entrega e de quem recebe;</li><li>se o prédio pede cadastro ou se a doca tem hora para fechar.</li></ul><p>Se a coleta é na cidade, veja também o <a href="/">motoboy em Campinas</a>. Para carga maior, veja o <a href="/veiculo-utilitario/">frete com utilitário</a>. Quando a urgência vira rotina, o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a> fixa rota e horário. E para saber o que entra no valor, leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy</a>.</p>',
    faqs: [
      { q: 'Como peço uma coleta urgente?', a: 'Clique em Cotar no WhatsApp. A conversa abre com o serviço desta página, e o assistente pergunta carga, peso, endereços e horário. A equipe confere a rota e envia o valor.' },
      { q: 'Tem motoboy 24 horas no fim de semana?', a: 'Tem. O pedido entra 24 horas, todos os dias, inclusive no fim de semana e no feriado. De madrugada, o horário da coleta é combinado à parte, antes de ela sair.' },
      { q: 'Quanto tempo leva a entrega?', a: 'Depende da rota. A equipe informa a previsão de entrega junto com o valor, antes da coleta.' },
      { q: 'Carga grande também sai com urgência?', a: 'Sai, de utilitário: Fiorino, pickup, van, HR ou Iveco. Informe peso e medidas, e a equipe indica o veículo. Caminhão não entra na coleta urgente: só com frete agendado, com data e valor combinados antes.' },
      FAQ.comprovante,
      { q: 'Preciso de contrato?', a: 'Não. O pedido avulso não exige contrato. Quem tem urgência recorrente pode combinar o contrato mensal, que é opcional, com rota e horário fixos.' }
    ],
    finalTitle: 'Tem uma coleta urgente agora?', finalText: 'Mande os dois endereços e o que vai ser levado. A resposta vem com o valor, e o motoboy só sai depois do seu ok.', solto: true,
    serviceType: 'Motoboy e utilitário urgente para empresas', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/veiculo-utilitario/', code: 'site-utilitario',
    waText: 'Olá! Quero cotar um utilitário para minha empresa.',
    title: 'Frete com Utilitário em Campinas e SP: Fiorino a Iveco',
    description: 'Frete com utilitário para empresas em Campinas e todo o estado de SP: Fiorino, pickup, van, HR e Iveco, com ajudante se precisar. Valor antes da coleta.',
    crumb: 'Veículo utilitário', eyebrow: 'Fiorino · pickup · van · HR · Iveco',
    h1: 'Frete com Fiorino, van e utilitário para empresas em Campinas e SP',
    lead: 'Frete com utilitário para quando a carga não cabe na moto. A Brulezzi Transportes manda Fiorino, pickup, van, HR ou Iveco para caixas, lotes e equipamentos, com ajudante quando a empresa pedir. Atende Campinas e todo o estado de São Paulo, com pedido 24 horas e valor antes da coleta.',
    answer: { q: 'Frete e transporte de carga em Campinas', a: 'A Brulezzi Transportes faz frete e transporte de carga para empresas em Campinas e no estado de SP, com Fiorino, pickup, van, HR e Iveco. A equipe indica o veículo pelo peso e pelas medidas e confirma o valor antes da coleta.' },
    realTitle: 'Cargas que já levamos',
    real: [
      ['Caixa de 1,10 m, de Valinhos a Santo André', 'Uma caixa comprida, de 20 kg, que não cabia na moto. Foi de carro, com coleta na doca do galpão.'],
      ['Óleo e discos de corte, de Campinas a Vinhedo', 'Um balde de 20 litros de óleo hidráulico e 300 discos de corte, retirados em dois fornecedores e entregues na mesma indústria.']
    ],
    howTitle: 'Como pedir o utilitário',
    faqTitle: 'Dúvidas sobre frete com utilitário',
    img: IMG.utilitario,
    casesTitle: 'Quando vale chamar o utilitário',
    cases: [
      { h: 'Lote numa coleta só', p: 'Várias caixas que sairiam em muitas viagens de moto vão juntas numa Fiorino, pickup ou van.' },
      { h: 'Caixas e equipamentos', p: 'Carga que não cabe na moto ou que precisa ir com cuidado, com ajudante quando a empresa pedir.' },
      { h: 'Transferência entre unidades', p: 'Estoque e material entre filiais, depósitos e fornecedores, de van, HR ou Iveco conforme o volume.' },
      { h: 'Coleta programada', p: 'Rota com dia e horário fixos, no contrato mensal ou pedido a pedido.' }
    ],
    local: '<h2>Quanto cada utilitário carrega?</h2><p>Peso e medidas definem o veículo. A moto leva até 25 kg, em caixa de até 45 x 30 x 70 cm. Acima disso, vai utilitário:</p><ul><li>Fiorino ou pickup: até 550 kg, para algumas caixas ou um equipamento.</li><li>Van ou HR: até 1.500 kg, para lote de mercadoria e transferência entre unidades.</li><li>Iveco: até 2.000 kg, para a carga maior do dia a dia.</li></ul><p>Fiorino, picape (pickup) e van atendem caixas e lotes menores; HR e Iveco entram quando o lote é maior. Passou do Iveco, a Brulezzi faz caminhão com frete agendado. Data, rota e valor são combinados antes, e esse frete não sai como coleta na hora. O guia <a href="/blog/motoboy-utilitario-ou-caminhao/">moto ou utilitário: qual escolher</a> explica a diferença, incluindo quando a carga já pede caminhão.</p><h2>O que mandar na conversa</h2><p>Na conversa, diga o peso aproximado, as medidas, o número de volumes, os dois endereços com número, o horário de recebimento e se há escada, doca ou portaria. Avise também se precisa de ajudante. Com isso, a equipe escolhe o veículo e envia o valor do frete, de Fiorino ou de Iveco, antes da coleta.</p><p>A coleta é feita por um parceiro que já está na cidade. O horário da coleta é confirmado depois da sua aprovação, conforme o veículo e o endereço. O utilitário atende o estado de São Paulo inteiro, como <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-jundiai/">Jundiaí</a> e <a href="/motoboy-indaiatuba/">Indaiatuba</a>. Se a empresa carrega toda semana, veja o <a href="/motoboy-para-empresas/">contrato mensal</a>.</p>',
    faqs: [
      { q: 'Fazem fretes pequenos em Campinas?', a: 'Fazemos, para empresas. Uma caixa ou um equipamento já pode ir de Fiorino ou pickup. Mande peso, medidas e os dois endereços, e o valor chega antes da coleta.' },
      { q: 'A Brulezzi é transportadora em Campinas?', a: 'Sim. A empresa fica no Centro de Campinas e faz coleta e entrega para empresas desde 2018, de moto e de utilitário, com nota fiscal.' },
      { q: 'Tem tabela de frete para utilitário?', a: 'Não. O valor do frete com Fiorino, pickup, van, HR ou Iveco depende da distância, do veículo, das paradas, da espera, do ajudante, do pedágio e do horário. Mande peso, medidas e endereços pelo WhatsApp, e o valor chega por escrito antes da coleta.' },
      { q: 'Qual a diferença entre Fiorino e van?', a: 'O tamanho do lote. A Fiorino serve para algumas caixas ou um equipamento. A van vai fechada e leva um lote com muitas caixas. Mande peso e medidas, e a equipe indica o veículo.' },
      { q: 'Vai ajudante para carregar?', a: 'Tem, quando a empresa pede. Normalmente o utilitário vai só com o motorista; o ajudante é cobrado à parte. Diga na conversa que precisa de ajudante, e a equipe informa o valor dele junto com o frete.' },
      { q: 'Vocês fazem carreto para empresa?', a: 'Fazemos. Carreto de caixas, mercadoria, equipamento e estoque entre unidades, de Fiorino, pickup, van, HR ou Iveco, com ajudante quando a empresa pedir. O atendimento é só para empresas, com nota fiscal para o CNPJ.' },
      { q: 'Vocês fazem frete com caminhão?', a: 'Fazemos, com frete agendado. Para carga maior que a do Iveco, a equipe combina data, rota e valor antes. O caminhão não sai como coleta na hora; para o dia a dia, a Brulezzi trabalha com moto e utilitário.' },
      { q: 'Levam carga entre filiais?', a: 'Sim. Levamos mercadoria e material entre filiais, depósitos e fornecedores, pedido a pedido ou em rota programada.' },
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
    lead: 'Transporte de material de laboratório e clínica para empresas: documentos, instrumentais e material comum entre clínicas, laboratórios, centros de diagnóstico e empresas de material cirúrgico e hospitalar. Volume pequeno vai de moto; caixas de material vão de utilitário. Amostra, exame e carga especial passam por avaliação antes de qualquer valor ou previsão.',
    answer: { q: 'Transporte de material de laboratório', a: 'A Brulezzi Transportes leva documentos e material cirúrgico e hospitalar comum entre clínicas, laboratórios, centros de diagnóstico e fornecedores de material hospitalar, em Campinas e no estado de SP. Amostra, exame e carga refrigerada, biológica ou especial passam por avaliação antes. Os pedidos chegam 24 horas, todos os dias, e valor e previsão saem depois da avaliação.' },
    compact: true,
    howTitle: 'Como pedir o transporte',
    howText: 'Diga o tipo de material, sem dados de pacientes, o peso e os dois endereços. A equipe avalia a carga e, se for aceita, envia o valor antes da coleta. Na entrega ficam nome, documento e setor de quem recebeu.',
    realTitle: 'Uma entrega que já fizemos',
    real: [['Documento de hospital, de Itu a Campinas', 'Um envelope retirado em um hospital de Itu e levado de moto até Campinas, a 60 km.']],
    faqTitle: 'Dúvidas de clínicas e laboratórios',
    img: IMG.medicas,
    casesTitle: 'Quem usa o serviço',
    cases: [
      { h: 'Laboratórios de análises', p: 'Coleta e entrega de material comum e documentos entre unidades e parceiros.' },
      { h: 'Clínicas e diagnóstico', p: 'Materiais e documentos entre clínicas, centros de diagnóstico e laboratórios.' },
      { h: 'Material cirúrgico', p: 'Instrumentais e material comum entre fornecedores, clínicas e hospitais.' },
      { h: 'Material hospitalar', p: 'Caixas de material hospitalar comum e documentos para clínicas e hospitais, de moto ou de utilitário conforme o volume.' }
    ],
    local: '<h2>Por que avaliamos cada carga antes</h2><p>Cada carga tem requisitos próprios. Por isso a equipe avalia o material antes de informar valor ou prazo, e carga refrigerada ou biológica só entra depois de avaliação específica. Material comum e documentos seguem o fluxo normal, de moto ou de utilitário conforme o volume.</p><p>Na conversa, descreva o tipo de material, sem dados de pacientes. Antes do primeiro envio, leia <a href="/blog/transporte-exames-laboratoriais-seguranca/">o que combinar antes de enviar material de laboratório</a>. Para rotina semanal, veja o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>. Em Rio Claro, o pedido segue o mesmo fluxo: <a href="/motoboy-rio-claro/">motoboy em Rio Claro</a>.</p>',
    faqs: [
      { q: 'Levam material de laboratório?', a: 'Sim, depois de avaliar os requisitos de cada carga. Atendemos laboratórios, clínicas, centros de diagnóstico e empresas de material cirúrgico e hospitalar, para documentos e material comum. Amostra e exame passam por avaliação antes.' },
      { q: 'Levam amostra biológica?', a: 'Só depois de uma avaliação específica, feita antes de qualquer valor ou prazo. Descreva o material na conversa, sem dados de pacientes, e a equipe diz se a carga pode ser aceita.' },
      { q: 'Vocês atendem farmácia?', a: 'Sim, em entregas pontuais: de uma unidade a outra ou busca de materiais. Não deixamos motoboy fixo na loja nem fazemos a entrega para o cliente final.' },
      { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp e descreva o tipo de material, os endereços e o horário. A equipe avalia a carga e, se for aceita, envia valor e previsão antes da coleta.' },
      { q: 'Atendem fora do horário comercial?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias. Carga que exige avaliação só tem valor e prazo confirmados depois dela.' },
      { q: 'Posso mandar dados de paciente no WhatsApp?', a: 'Não. Descreva só o tipo de material, os endereços e o horário. A conversa não precisa de nome nem de dado de paciente. A equipe avalia a carga e informa se ela pode ser aceita.' }
    ],
    finalTitle: 'Material para levar hoje?', finalText: 'Diga o tipo de material e o horário do laboratório ou da clínica, sem dados de pacientes.', solto: true,
    serviceType: 'Transporte de material de laboratório e clínica', areaServed: ['Campinas', 'Rio Claro', 'São Paulo']
  },
  {
    path: '/malote-cartorio/', code: 'site-malote-cartorio',
    waText: 'Olá! Quero cotar malote ou entrega em cartório para minha empresa.',
    title: 'Malote e Motoboy para Cartório em Campinas',
    description: 'Malote e entrega de documentos em cartório, entre Campinas e São Paulo, para escritórios de advocacia e contabilidade. Comprovante de quem recebeu.',
    crumb: 'Malote e cartório', eyebrow: 'Malote e cartório · Campinas e São Paulo',
    h1: 'Malote e motoboy para cartório, com comprovante de entrega',
    lead: 'Malote e coleta e entrega de documentos entre escritório, cartório e unidades. Petições, procurações e contratos vão de moto; caixas de arquivo e documentação em volume vão de utilitário, com horário combinado e registro de quem recebeu.',
    answer: { q: 'Malote entre Campinas e São Paulo', a: 'Escritórios de advocacia e de contabilidade usam a Brulezzi Transportes para malote e cartório entre Campinas e São Paulo, com petição, procuração, contrato e documento fiscal. O horário é combinado, e na entrega fica o registro de nome, documento e setor de quem recebeu. A equipe confirma o valor antes da coleta.' },
    compact: true,
    howTitle: 'Como pedir a entrega do documento',
    howText: 'Diga o tipo de documento, os dois endereços e o horário-limite. Se o papel tem que voltar assinado, avise já no pedido. O valor chega antes da coleta, e na entrega ficam nome, documento e setor de quem recebeu.',
    img: IMG.malote,
    casesTitle: 'Escritórios e rotas de cartório',
    cases: [
      { h: 'Escritórios de advocacia', p: 'Petições, procurações e contratos com horário-limite de protocolo.' },
      { h: 'Escritórios de contabilidade', p: 'Documentos fiscais e societários entre escritório, clientes e órgãos.' },
      { h: 'Malote entre unidades', p: 'Documentos que vão e voltam entre Campinas e São Paulo toda semana.' },
      { h: 'Rota fixa de cartório', p: 'Demanda diária com contrato mensal e uma nota fiscal por mês.' }
    ],
    local: '<h2>Motoboy para cartório, com ida e volta</h2><p>Informe o ponto de coleta, o destino (escritório, unidade ou cartório) e o horário. A equipe confere a disponibilidade e confirma valor e previsão antes de fechar. Na entrega, fica o registro de nome, documento e setor de quem recebeu. Acompanhamos cada entrega e avisamos você em tempo real pelo WhatsApp.</p><p>Com demanda diária, o <a href="/motoboy-para-empresas/">contrato mensal</a> com rota fixa de cartório reúne tudo em uma única nota por mês, em vez de uma por corrida. Para caixas de arquivo, veja o <a href="/veiculo-utilitario/">frete com utilitário</a>. Documento com protocolo para hoje? Veja o <a href="/motoboy-24h/">motoboy urgente 24 horas</a>. Para a ponta paulistana da rota, veja <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>.</p>',
    faqs: [
      { q: 'Fazem malote entre Campinas e São Paulo?', a: 'Sim. A rota é combinada por horário e frequência, com atualizações pelo WhatsApp e registro de quem recebeu.' },
      { q: 'Levam ao cartório e trazem de volta?', a: 'Sim. Levamos o documento ao cartório e trazemos de volta para a empresa contratante. Informe cartório, documento e horário na conversa, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Atendem escritórios de advocacia e de contabilidade?', a: 'Sim. Escritórios de advocacia e contabilidade estão entre os principais usuários do serviço.' },
      { q: 'Dá para ter rota fixa de cartório?', a: 'Dá. Para demanda recorrente, fechamos contrato mensal com rota fixa ou sob demanda.' },
      { q: 'Como peço a cotação?', a: 'Clique em Cotar no WhatsApp. O assistente pergunta o que será levado, endereços e horário, e a equipe envia o valor antes da coleta.' },
      { q: 'Preciso mostrar o conteúdo do documento?', a: 'Não. Informe só o tipo de documento, o destino, os endereços e o horário. A equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Documento para protocolar hoje?', finalText: 'Mande o cartório ou o fórum, o horário em que ele fecha e se o documento precisa voltar.', solto: true,
    serviceType: 'Malote e entrega de documentos em cartório', areaServed: ['Campinas', 'São Paulo']
  },
  {
    path: '/despacho-aeroportos/', code: 'site-aeroporto',
    waText: 'Olá! Quero cotar um despacho de carga em aeroporto.',
    title: 'Motoboy para Despacho em Viracopos, Congonhas e Guarulhos',
    description: 'Documento de desembaraço, nota fiscal e carga urgente perto de Viracopos, Congonhas e Guarulhos. Motoboy e utilitário, valor antes da coleta.',
    crumb: 'Despacho em aeroportos', eyebrow: 'Viracopos · Congonhas · Guarulhos',
    h1: 'Motoboy para despacho em Viracopos, Congonhas e Guarulhos',
    lead: 'Motoboy para despacho em aeroporto: documento de desembaraço, nota fiscal, amostra ou peça que precisa chegar antes do fechamento de um embarque. O que cabe na moto vai de moto; volume maior vai de utilitário, da Fiorino ao Iveco, até o terminal.',
    answer: { q: 'Despacho em aeroporto com motoboy', a: 'Para despacho perto de Viracopos, Congonhas e Guarulhos, a Brulezzi Transportes leva documento de desembaraço, nota fiscal de importação e exportação, amostra e peça antes do fechamento do embarque. A equipe confirma a previsão por endereço antes da coleta. Os pedidos entram 24 horas, todos os dias.' },
    compact: true,
    howTitle: 'O que mandar para despachar no horário',
    howText: 'Mande o aeroporto, o terminal, o horário-limite e o nome de quem vai receber. Com peso e medidas, a equipe indica moto ou <a href="/veiculo-utilitario/">utilitário</a> e envia o valor antes da coleta.',
    realTitle: 'Entregas em aeroporto que já fizemos',
    real: [
      ['De Campinas ao aeroporto de Guarulhos', 'Um volume pequeno levado de moto até o balcão de check-in do Terminal 3.'],
      ['Material para o Campo de Marte', 'Entrega em uma empresa de aviação dentro do aeroporto da zona norte de São Paulo.']
    ],
    img: IMG.aeroportos,
    casesTitle: 'O que levamos aos aeroportos',
    cases: [
      { h: 'Desembaraço aduaneiro', p: 'Documento entre empresa, despachante e terminal de carga.' },
      { h: 'Nota fiscal de importação e exportação', p: 'Documentação com prazo apertado para liberar ou embarcar a carga.' },
      { h: 'Amostra para inspeção', p: 'Amostra de produto para análise antes da liberação.' },
      { h: 'Peça antes do embarque', p: 'Material urgente que precisa chegar antes do fechamento do voo.' }
    ],
    local: '<h2>Viracopos, Congonhas e Guarulhos</h2><p>Atendemos os três aeroportos. Viracopos fica em Campinas, perto de Indaiatuba. Congonhas fica na zona sul de São Paulo. Em Guarulhos, atendemos empresas que operam perto do terminal de cargas.</p><p>Informe na conversa o horário-limite do embarque ou do terminal. Detalhes por cidade: <a href="/motoboy-guarulhos/">motoboy em Guarulhos</a>, <a href="/motoboy-indaiatuba/">motoboy em Indaiatuba</a> e <a href="/motoboy-sao-paulo/">motoboy em São Paulo</a>. Quem despacha toda semana pode usar o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>.</p>',
    faqs: [
      { q: 'Atendem perto dos três aeroportos?', a: 'Sim. Informe material, endereços e horário, e a equipe confirma valor e previsão antes da coleta.' },
      { q: 'Levam documento ao despachante?', a: 'Sim. Levamos documento de desembaraço, nota fiscal e outros papéis entre empresa, despachante e terminal de carga.' },
      { q: 'O motoboy entra na área restrita do aeroporto?', a: 'Só com autorização do local. Informe na conversa o ponto exato de entrega e os documentos exigidos.' },
      { q: 'Dá para ter rota fixa no aeroporto?', a: 'Dá. Volume recorrente perto de qualquer um dos três aeroportos entra no contrato mensal empresarial, com uma nota fiscal por mês.' },
      { q: 'Atendem à noite, perto do embarque?', a: 'Sim. Recebemos pedidos 24 horas, todos os dias. Informe o horário-limite do embarque, e a equipe confirma a coleta antes de ela sair.' },
      { q: 'Carga maior vai até o aeroporto?', a: 'Vai, conforme o peso. A moto leva até 25 kg. Acima disso, Fiorino ou pickup levam até 550 kg, van ou HR até 1.500 kg e o Iveco até 2.000 kg. Informe medidas, endereço e horário-limite do embarque, e a equipe confirma o valor antes da coleta.' }
    ],
    finalTitle: 'Embarque com hora marcada?', finalText: 'Mande o aeroporto, o terminal e o horário-limite. Quanto antes chegar o pedido, mais folga no trânsito.', solto: true,
    serviceType: 'Coleta e despacho de carga em aeroportos', areaServed: ['Campinas', 'Indaiatuba', 'São Paulo', 'Guarulhos']
  },
  {
    path: '/motoboy-para-empresas/', code: 'site-contrato-mensal',
    waText: 'Olá! Quero conversar sobre contrato mensal de entregas para minha empresa.',
    title: 'Motoboy Empresarial com Contrato Mensal em Campinas',
    description: 'Motoboy empresarial com contrato mensal: rota fixa ou sob demanda, de moto ou utilitário, uma nota fiscal por mês e planilha das entregas.',
    crumb: 'Contrato mensal para empresas', eyebrow: 'Contrato mensal · Campinas e SP',
    h1: 'Motoboy empresarial com contrato mensal',
    lead: 'Serviços de motoboy para empresas em rota fixa ou sob demanda, de moto e de utilitário, com uma nota fiscal por mês e planilha de todas as entregas do período. Sem motoboy na folha e sem contrato longo para começar.',
    answer: { q: 'Contrato mensal de motoboy em Campinas', a: 'A Brulezzi Transportes oferece contrato mensal de motoboy e utilitário em Campinas e no estado de SP. É opcional: o pedido avulso não exige contrato. Quem entrega toda semana combina rota fixa ou sob demanda, recebe uma nota fiscal por mês com planilha das entregas, e o valor é confirmado antes da coleta.' },
    compact: true,
    howTitle: 'Como começar o contrato mensal',
    howText: 'Conte quantas entregas a empresa faz por semana, de onde saem e para onde vão. A equipe faz a conta e mostra o valor antes da primeira coleta.',
    realTitle: 'Dá para começar sem contrato',
    real: [['Confecção de Americana, cinco pedidos em doze dias', 'Entre 17 e 28 de dezembro, a empresa chamou em cinco dias diferentes, com coletas e entregas entre Americana e São Paulo. Cada pedido foi combinado à parte, sem contrato.']],
    img: IMG.empresas,
    casesTitle: 'Para quem o mensal faz sentido',
    cases: [
      { h: 'Escritórios', p: 'Advocacia e contabilidade, com malote, documentos e cartório todo dia.' },
      { h: 'Clínicas e laboratórios', p: 'Documentos e material cirúrgico e hospitalar; amostra e exame com avaliação prévia.' },
      { h: 'Indústria e comércio', p: 'Coletas e distribuição recorrente entre unidades e fornecedores, de moto ou de utilitário.' },
      { h: 'Distribuidoras e comércio exterior', p: 'Reposição entre unidades e documentos urgentes perto dos aeroportos.' }
    ],
    local: '<h2>Motoboy na folha ou contrato mensal</h2><p>Um motoboy contratado pela empresa traz salário, encargos, manutenção da moto e combustível. Um utilitário próprio soma motorista, veículo parado e manutenção. No contrato de motoboy empresarial, esse custo sai da sua folha, e a Brulezzi organiza a operação com a rede de parceiros. Se a entrega é todo dia no mesmo horário, fechamos uma rota fixa. Se varia, a corrida sai sob demanda, quando a empresa chama.</p><p>Nos dois modelos, a empresa recebe uma nota fiscal por mês, com planilha de todas as entregas, e comprovante com nome, documento e setor de quem recebeu. Urgência pontual é atendida como corrida avulsa, com o <a href="/motoboy-24h/">motoboy urgente</a>. Carga maior vai de <a href="/veiculo-utilitario/">utilitário</a>, e a rotina de escritório está em <a href="/malote-cartorio/">malote e cartório</a>.</p>',
    faqs: [
      { q: 'Como funciona o contrato mensal?', a: 'Você chama no WhatsApp e informa o volume médio de entregas. Com ele, definimos se rota fixa ou sob demanda faz mais sentido. Não tem contrato longo para assinar antes de começar.' },
      { q: 'O motoboy fica fixo dentro da empresa?', a: 'Não. Ele vai até a empresa em cada coleta combinada e segue para a entrega. Rota fixa quer dizer dia, horário e trajeto combinados, não um motoboy parado no local.' },
      { q: 'Tem volume mínimo?', a: 'Não. A equipe faz a conta com o seu volume real e mostra se o mensal sai mais em conta que o avulso.' },
      { q: 'Posso mudar o contrato depois?', a: 'Pode. Se o volume da empresa mudar, rota fixa e sob demanda podem ser ajustadas. O contrato acompanha a operação.' },
      { q: 'Quem é o motoboy que vai à minha empresa?', a: 'Um motoboy com cadastro completo na Brulezzi, feito antes da primeira coleta. No dia, ele informa nome, placa e documento para a sua recepção.' },
      { q: 'A nota fiscal sai por corrida ou por mês?', a: 'Por mês. Emitimos uma nota fiscal mensal, não uma por corrida, acompanhada de planilha com os dados de todas as entregas do período para conferência.' },
      { q: 'O contrato mensal inclui utilitário?', a: 'Inclui. A mesma rotina pode usar moto para documento e utilitário para caixas e lotes, e tudo entra na nota fiscal do mês.' },
      { q: 'Vale para unidades em cidades diferentes?', a: 'Vale. A Brulezzi atende Campinas e todo o estado de São Paulo, 24 horas, todos os dias, e o contrato pode ligar unidades de cidades diferentes, como a capital e Campinas, com um contato e um faturamento. A equipe confirma rota e valor pelo WhatsApp antes da coleta.' }
    ],
    finalTitle: 'Sua empresa entrega toda semana?', finalText: 'Conte quantas entregas são e em quais dias. O valor do mês vem por escrito, antes da primeira coleta.', solto: true,
    serviceType: 'Contrato mensal de motoboy e utilitário para empresas', areaServed: ['Campinas', 'São Paulo']
  }
];

const home = {
  path: '/', code: 'site-home', home: true,
  waText: 'Olá! Vim pelo site da Brulezzi e quero cotar um transporte para minha empresa.',
  title: 'Motoboy em Campinas 24h para Empresas | Brulezzi Transportes',
  description: 'Motoboy e utilitário em Campinas para empresas, 24h: documento e peça de moto; caixas e lotes de Fiorino, pickup, van, HR ou Iveco. Valor antes da coleta.',
  h1: 'Motoboy em Campinas 24h <br><span class="text-gold">para empresas.</span>',
  lead: 'Motoboy em Campinas para empresas, do envelope que vai de moto à carga que enche um Iveco. A Brulezzi Transportes atende empresas de Campinas e de todo o estado de São Paulo com motoboy e utilitário: Fiorino, pickup, van, HR e Iveco. O pedido entra 24 horas; de madrugada, o horário da coleta é combinado. O valor chega pelo WhatsApp antes da coleta.',
  answer: { q: 'Motoboy em Campinas 24 horas', a: 'Desde 2018, a Brulezzi Transportes atende empresas de Campinas e de todo o estado de São Paulo, e já passou de 500 empresas atendidas. Documento, malote e peça pequena vão de moto. Caixas, lotes e equipamentos vão de utilitário. O pedido entra 24 horas, todos os dias, e de madrugada o horário da coleta é combinado. O valor vem pelo WhatsApp (19) 99244-5953 antes da coleta.' },
  howTitle: 'Pedido em três passos',
  faqTitle: 'O que as empresas perguntam',
  casesTitle: 'Entregas rápidas em Campinas',
  cases: [
    { h: 'Documento com horário-limite', p: 'Contrato, nota fiscal ou malote que precisa chegar antes do fechamento do destino. Vai de moto.' },
    { h: 'Peça parada na operação', p: 'Componente ou ferramenta que precisa chegar hoje para a produção não parar. Se cabe na moto, vai de moto.' },
    { h: 'Caixas e lotes numa coleta só', p: 'Mercadoria que sairia em várias viagens de moto vai de uma vez, numa Fiorino, pickup ou van.' },
    { h: 'Equipamento e transferência', p: 'Equipamento e estoque entre filial, depósito e fornecedor vão de HR ou Iveco, com ajudante quando a empresa pedir.' }
  ],
  local: '<h2>Motoboy e utilitário: quando usar cada um</h2><p>Vai de moto o que pesa até 25 kg e cabe numa caixa de até 45 x 30 x 70 cm: documento, envelope, malote, peça pequena, amostra. É a escolha para o que tem horário-limite e pouco volume. Veja o <a href="/motoboy-24h/">motoboy urgente</a>.</p><p>Vai de utilitário o que passa disso. Fiorino e pickup levam até 550 kg; van e HR, até 1.500 kg; o Iveco, até 2.000 kg. É o caso de caixas, lotes, equipamentos e transferência entre unidades, com ajudante quando a empresa pedir. Para carga maior que a do Iveco, há caminhão com frete agendado, com data e valor combinados antes. Detalhes em <a href="/veiculo-utilitario/">frete com utilitário em Campinas</a>.</p><h2>Serviço de motoboy em Campinas: entregas que já fizemos</h2><p>Alguns pedidos de dezembro de 2026, sem o nome do cliente:</p><ul><li>Campinas para Santos: um rastreador de carga, de moto.</li><li>Campinas para Itupeva: uma peça automotiva de 7 kg, de moto, de uma empresa para outra.</li><li>Campinas para Vinhedo: discos de corte e um balde de óleo hidráulico, retirados em dois fornecedores e levados de carro para uma indústria.</li><li>Itu para Campinas: um envelope de documentos, de moto.</li><li>Dentro de Campinas: uma caixa de frascos para coleta de óleo, de moto.</li></ul><p>Campinas fica no meio das rotas que a empresa mais usa. Daqui o motoboy segue para São Paulo, Guarulhos e Santos de um lado, e para Americana, Piracicaba e Rio Claro do outro.</p><h2>Empresa de motoboy em Campinas</h2><p>A coleta fica com um parceiro que já está na cidade, perto da sua empresa. A Brulezzi Transportes trabalha com uma rede de mais de 5.000 parceiros cadastrados, de moto e de utilitário, e a equipe escolhe quem sai pelo endereço e pelo tipo de carga.</p><p>Quem envia toda semana pode fechar o <a href="/motoboy-para-empresas/">contrato mensal de motoboy</a>, com uma nota fiscal por mês. Quem pede de vez em quando chama no WhatsApp, sem contrato. Para entender o que entra no valor, leia <a href="/blog/quanto-custa-motoboy-campinas/">quanto custa um motoboy em Campinas</a>.</p><h2>Bairros atendidos em Campinas e região</h2><p>Em Campinas, as coletas saem de empresas em toda a cidade: Centro, Cambuí, Taquaral, Castelo, Barão Geraldo, Sousas, Campo Grande, Ouro Verde, o Distrito Industrial de Campinas, o Techno Park e a região do Aeroporto de Viracopos. As rotas usam a Anhanguera, a Bandeirantes, a Dom Pedro I e a Santos Dumont (SP-75), e o motoboy de Campinas para São Paulo segue pela Anhanguera ou pela Bandeirantes.</p><p>Na região de Campinas, há página própria para <a href="/motoboy-indaiatuba/">Indaiatuba</a>, <a href="/motoboy-sumare/">Sumaré</a>, <a href="/motoboy-hortolandia/">Hortolândia</a>, <a href="/motoboy-paulinia/">Paulínia</a>, <a href="/motoboy-valinhos/">Valinhos</a> e <a href="/motoboy-vinhedo/">Vinhedo</a>. Mais longe, a mesma equipe atende <a href="/motoboy-jundiai/">Jundiaí</a>, <a href="/motoboy-sao-paulo/">São Paulo</a>, <a href="/motoboy-guarulhos/">Guarulhos</a>, <a href="/motoboy-barueri/">Barueri</a>, <a href="/motoboy-osasco/">Osasco</a>, <a href="/motoboy-santo-andre/">Santo André</a>, <a href="/motoboy-sao-bernardo-do-campo/">São Bernardo do Campo</a>, <a href="/motoboy-rio-claro/">Rio Claro</a> e <a href="/motoboy-santos/">Santos</a>.</p>',
  faqs: [
    { q: 'Vocês atendem 24 horas?', a: 'Sim. O pedido entra 24 horas, todos os dias, inclusive à noite, no fim de semana e em feriados, de moto ou de utilitário. O assistente do WhatsApp responde 24 horas. De madrugada, o horário da coleta é combinado à parte antes de ela sair.' },
    { q: 'Como faço o pedido?', a: 'Pelo botão Cotar no WhatsApp. O assistente pergunta o que vai ser levado, o peso, os endereços e o horário. A equipe indica moto ou utilitário, confere a rota e envia o valor antes da coleta. Pedido avulso não exige contrato.' },
    { q: 'Fazem entregas rápidas no mesmo dia?', a: 'Fazemos. Documento, peça e malote saem de moto; caixas e lotes saem de utilitário, no mesmo dia. De madrugada, o horário da coleta é combinado à parte. O valor chega pelo WhatsApp antes da coleta.' },
    { q: 'Fazem frete de Fiorino ou van?', a: 'Sim. Quando a carga não cabe na moto, a Brulezzi manda Fiorino, pickup, van, HR ou Iveco. Fiorino e pickup levam até 550 kg; van e HR, até 1.500 kg. Mande peso e medidas pelo WhatsApp, e o valor chega antes da coleta.' },
    { q: 'Motoboy, moto boy e motofrete são a mesma coisa?', a: 'São. Os três nomes descrevem a entrega de moto. A Brulezzi Transportes usa a moto para o que cabe nela e o utilitário para o resto, sempre para empresas.' },
    { q: 'Quanto custa um motoboy em Campinas?', a: 'Depende da rota e da carga. Entram na conta a distância, o veículo, as paradas, a espera, o retorno, o pedágio e o horário. Um envelope de moto custa menos que um lote de Iveco. Não há tabela: a equipe confere a rota e envia o valor pelo WhatsApp antes da coleta.' },
    { q: 'Tem ajudante para carregar?', a: 'Tem, quando a empresa pede. Avise na conversa, junto com peso, medidas e número de volumes, e a equipe informa o valor do ajudante, que é cobrado à parte. Sem pedido, o utilitário vai só com o motorista.' },
    { q: 'Tem motoboy perto de mim?', a: 'Tem. A Brulezzi cobre Campinas e o estado de São Paulo inteiro, com coleta feita por um parceiro que já está na cidade da sua empresa. Rio de Janeiro, Paraná e Santa Catarina são combinados à parte.' },
    { q: 'Tem nota fiscal e comprovante?', a: 'Sim. A Brulezzi Transportes emite nota fiscal de serviço para a empresa contratante (CNPJ 40.767.846/0001-76). Na entrega, o motoboy ou o motorista do utilitário registra nome, documento e setor de quem recebeu. Desde 2018, nenhuma carga foi perdida ou danificada.' },
    { q: 'Em quanto tempo o motoboy chega?', a: 'Em horário comercial, de 20 a 40 minutos depois da sua aprovação, em Campinas, São Paulo, Jundiaí e Americana. Nas outras cidades, a partir de 25 minutos. Fora desse horário e em feriado, a equipe confirma o tempo de coleta depois do seu ok. O tempo de entrega depende da rota.' },
    { q: 'Onde fica a empresa e qual é o CNPJ?', a: 'Na Avenida Andrade Neves, 365, Centro, Campinas-SP. O CNPJ da Brulezzi Transportes é 40.767.846/0001-76. A nota fiscal é emitida para a empresa contratante, e a cotação sai pelo WhatsApp (19) 99244-5953, com valor confirmado antes da coleta.' }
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
  answer: { q: 'O que é o motoboy expresso?', a: 'É a coleta e entrega no mesmo dia para empresas de Campinas, feita pela Brulezzi Transportes, que opera desde 2018. Vai de moto, ou de utilitário quando a carga não cabe na moto. O pedido entra pelo WhatsApp (19) 99244-5953, 24 horas, todos os dias. O valor é enviado antes, e a coleta em Campinas, em horário comercial, é feita de 20 a 40 minutos depois da sua aprovação.' },
  steps: [
    ['Chame no WhatsApp', 'O pedido entra 24 horas, inclusive à noite, no fim de semana e em feriado. De madrugada, o horário da coleta é combinado.'],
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
    { q: 'Atendem pessoa física?', a: 'Não. O atendimento é só para empresas, com nota fiscal de serviço emitida para o CNPJ contratante. Não fazemos mototáxi nem entrega de comida.' },
    { q: 'Quanto custa uma entrega expressa em Campinas?', a: 'Não há tabela fixa. O valor depende de distância, veículo, paradas, espera, retorno, pedágio e horário. A equipe confere a rota e envia o valor pelo WhatsApp antes da coleta, e você decide.' },
    { q: 'Em quanto tempo o motoboy chega?', a: 'Em horário comercial, de 20 a 40 minutos depois da sua aprovação, em Campinas, São Paulo, Jundiaí e Americana. Nas outras cidades, a partir de 25 minutos. Fora desse horário e em feriado, a equipe confirma o tempo de coleta depois do seu ok. O tempo de entrega depende da rota.' },
    { q: 'Levam malote para São Paulo no mesmo dia?', a: 'Levamos. O malote pode ser avulso ou em rota que se repete, com horário combinado e registro de quem recebeu. Informe origem, destino e horário-limite na conversa, e a equipe confirma valor e previsão antes da coleta.' },
    { q: 'Preciso de contrato?', a: 'Não. O pedido avulso não exige contrato. Quem envia toda semana pode combinar o contrato mensal, que é opcional, com uma nota fiscal de serviço por mês.' }
  ],
  finalTitle: 'Precisa enviar algo hoje?'
};

module.exports = { home, services, cities, content, IMG, expresso };
