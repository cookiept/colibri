/* Sample data for the prototype.
   Google reviews of 35 Colibri stores (one Google profile per store), Dec 2023 to Nov 2026.
   Generated deterministically: the numbers are the same on every reload.
   Store names follow service areas on the motorways, but the reviews, ratings and managers are invented
   and do not represent Colibri. */
(function () {
  'use strict';

  var seed = 20261130;
  function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
  function pick(arr, pesos) {
    var total = pesos.reduce(function (a, b) { return a + b; }, 0);
    var r = rnd() * total;
    for (var i = 0; i < arr.length; i++) { r -= pesos[i]; if (r <= 0) return arr[i]; }
    return arr[arr.length - 1];
  }

  // Google is the source of the MVP. Jira and social media come in a later phase.
  var FONTES = [
    { id: 'google', nome: 'Google reviews', curto: 'Google', logo: 'assets/logos/google.svg', canais: ['Google'], fase: 'mvp' },
    { id: 'jira', nome: 'Jira complaints', curto: 'Jira', logo: 'assets/logos/jira.svg', canais: ['Jira'], fase: 'later' },
    { id: 'redes', nome: 'Facebook and Instagram', curto: 'Social media', logo: 'assets/logos/instagram.svg', canais: ['Facebook', 'Instagram'], fase: 'later' },
  ];

  // Service areas and their stores: one store on each side of the motorway (Oeiras has one)
  var AREAS_SERVICO = [
    ['Aveiras', 'A1', 48, 'NS', 15], ['Santarém', 'A1', 73, 'NS', 10], ['Leiria', 'A1', 117, 'NS', 12], ['Pombal', 'A1', 155, 'NS', 13],
    ['Condeixa', 'A1', 182, 'NS', 8], ['Mealhada', 'A1', 211, 'NS', 12], ['Antuã', 'A1', 262, 'NS', 9], ['Feira', 'A1', 282, 'NS', 9],
    ['Seixal', 'A2', 8, 'NS', 8], ['Palmela', 'A2', 22, 'NS', 7], ['Alcácer do Sal', 'A2', 82, 'NS', 9], ['Grândola', 'A2', 102, 'NS', 7],
    ['Almodôvar', 'A2', 186, 'NS', 6], ['Barcelos', 'A3', 38, 'NS', 6], ['Penafiel', 'A4', 41, 'EW', 6], ['Oeiras', 'A5', 8, 'W', 9],
    ['Montemor', 'A6', 37, 'EW', 6], ['Estremoz', 'A6', 106, 'EW', 5],
  ];
  var LADO = { N: ['North', 'Northbound'], S: ['South', 'Southbound'], E: ['East', 'Eastbound'], W: ['West', 'Westbound'] };
  var NOMES = ['Marta', 'Rui', 'Inês', 'Tiago', 'Sara', 'Nuno', 'Joana', 'Pedro', 'Ana', 'Miguel', 'Carla', 'Hugo', 'Rita', 'Bruno', 'Sofia', 'Luís', 'Catarina', 'Paulo'];
  var APELIDOS = ['Sousa', 'Carvalho', 'Pinto', 'Lopes', 'Matos', 'Faria', 'Reis', 'Neves', 'Costa', 'Ramos', 'Teixeira', 'Moreira', 'Gomes', 'Fonseca', 'Barros', 'Cunha', 'Vieira', 'Pires', 'Antunes'];
  var SERVICOS = [['Restaurant', 'Colibri Express', 'Shop', 'EV charging'], ['Restaurant', 'Colibri Express', 'Shop'], ['Restaurant', 'Shop', 'Kids area'], ['Restaurant', 'Colibri Express', 'EV charging'], ['Restaurant', 'Shop']];

  var AREAS = [], AREA_PESOS = [], AREA_INFO = {};
  AREAS_SERVICO.forEach(function (a, i) {
    a[3].split('').forEach(function (l, k) {
      var nome = a[0] + ' ' + LADO[l][0];
      AREAS.push(nome);
      AREA_PESOS.push(a[4] * (k ? 0.85 : 1));
      AREA_INFO[nome] = {
        area: a[0], via: a[1], km: 'km ' + a[2], sentido: LADO[l][1],
        gestor: NOMES[(i * 2 + k) % NOMES.length] + ' ' + APELIDOS[(i * 3 + k * 7) % APELIDOS.length],
        servicos: SERVICOS[(i + k) % SERVICOS.length],
      };
    });
  });

  // name, weight, VoC driver NPS (sample), short name, icon
  var TEMAS = [
    { nome: 'Restrooms', peso: 17, nps: 14, curto: 'Restrooms', icone: 'sanita' },
    { nome: 'Customer service', peso: 15, nps: 33, curto: 'Service', icone: 'pessoa' },
    { nome: 'Food and drinks', peso: 13, nps: 27, curto: 'Food', icone: 'chavena' },
    { nome: 'Price', peso: 12, nps: null, curto: 'Price', icone: 'euro' },
    { nome: 'Checkout and payment', peso: 9, nps: 38, curto: 'Checkout', icone: 'cartao' },
    { nome: 'Arrival and parking', peso: 7, nps: 41, curto: 'Parking', icone: 'parque' },
    { nome: 'Dining area', peso: 6, nps: 30, curto: 'Dining', icone: 'mesa' },
    { nome: 'Vending machines', peso: 5, nps: 19, curto: 'Vending', icone: 'caixa' },
    { nome: 'Refunds and invoicing', peso: 5, nps: null, curto: 'Refunds', icone: 'recibo' },
    { nome: 'Colibri Express service', peso: 3, nps: 45, curto: 'Express', icone: 'raio' },
    { nome: 'Kids areas', peso: 3, nps: 36, curto: 'Kids', icone: 'estrela' },
    { nome: 'Products', peso: 3, nps: 40, curto: 'Products', icone: 'saco' },
  ];

  // English text shown in the app (the AI translation) and the original the customer wrote.
  // [english, portuguese, spanish, french]; a missing original falls back to Portuguese.
  var TEXTOS = {
    'Restrooms': [
      ['No toilet paper and a bad smell at 8 in the morning.', 'Sem papel higiénico e com mau cheiro às 8 da manhã.', 'Sin papel higiénico y con mal olor a las 8 de la mañana.', 'Pas de papier toilette et une mauvaise odeur à 8 heures du matin.'],
      ['Only one restroom open, the others closed for cleaning.', 'Só uma casa de banho aberta, as outras fechadas para limpeza.'],
      ['Hand dryers have been broken for weeks.', 'Os secadores de mãos estão avariados há semanas.'],
      ['Wet floor with no warning sign, I almost slipped.', 'Chão molhado sem aviso, quase escorreguei.', 'Suelo mojado sin ninguna señal, casi me resbalo.'],
    ],
    'Customer service': [
      ['A queue of 15 people and only one person at the coffee counter.', 'Fila de 15 pessoas e só uma pessoa ao balcão do café.', 'Una cola de 15 personas y solo una persona en la barra del café.'],
      ['I asked where the EV charger was and nobody knew.', 'Perguntei onde era o carregador elétrico e ninguém sabia.', null, 'J\'ai demandé où était la borne de recharge et personne ne savait.'],
      ['Unfriendly service, not even a good morning.', 'Atendimento antipático, nem um bom dia.'],
    ],
    'Food and drinks': [
      ['Dry sandwich and cold coffee.', 'Sandes seca e café frio.', 'Bocadillo seco y café frío.', 'Sandwich sec et café froid.'],
      ['The soup was lukewarm and tasteless.', 'A sopa estava morna e sem sabor.'],
      ['Hardly any vegetarian options at lunch.', 'Quase não há opções vegetarianas ao almoço.', null, 'Presque aucune option végétarienne au déjeuner.'],
    ],
    'Price': [
      ['€4.20 for a 1.5 L bottle of water.', '4,20 € por uma garrafa de água de 1,5 L.', '4,20 € por una botella de agua de 1,5 L.'],
      ['€14 for a simple meal deal is too much.', '14 € por um menu simples é demasiado.'],
      ['Prices are far above any café in town.', 'Os preços estão muito acima de qualquer café na cidade.'],
    ],
    'Checkout and payment': [
      ['I was charged twice on my card and still have not been refunded.', 'Cobraram-me duas vezes no cartão e ainda não fui reembolsado.'],
      ['Only one till open on a Sunday in August.', 'Só uma caixa aberta num domingo de agosto.'],
      ['The card machine was down and they did not take MB Way.', 'O multibanco estava em baixo e não aceitavam MB Way.'],
    ],
    'Arrival and parking': [
      ['Car spaces taken by lorries.', 'Lugares de carros ocupados por camiões.', 'Plazas de coche ocupadas por camiones.'],
      ['No spaces for motorhomes.', 'Não há lugares para autocaravanas.', 'No hay plazas para autocaravanas.', 'Pas de places pour les camping-cars.'],
      ['The signs at the entrance are confusing.', 'A sinalização à entrada é confusa.'],
    ],
    'Dining area': [
      ['Every table left dirty at lunchtime.', 'Todas as mesas por limpar à hora de almoço.'],
      ['Air conditioning off with 38 degrees outside.', 'Ar condicionado desligado com 38 graus lá fora.', 'Aire acondicionado apagado con 38 grados fuera.'],
      ['Noisy and not a single free seat.', 'Barulhento e sem um lugar livre.'],
    ],
    'Vending machines': [
      ['The machine took my coins and gave me nothing.', 'A máquina ficou com as moedas e não deu nada.'],
      ['Vending machines empty overnight.', 'Máquinas de venda vazias durante a noite.'],
      ['The coffee machine does not take cards.', 'A máquina do café não aceita cartão.'],
    ],
    'Refunds and invoicing': [
      ['I asked for an invoice with my tax number and never got it.', 'Pedi fatura com NIF e nunca a recebi.'],
      ['I have been waiting three weeks for a refund.', 'Estou há três semanas à espera de um reembolso.'],
      ['The receipt showed a different amount from what I paid.', 'O talão tinha um valor diferente do que paguei.'],
    ],
    'Colibri Express service': [
      ['Express was closed during its advertised hours.', 'O Express estava fechado no horário anunciado.'],
      ['It took longer than the regular counter.', 'Demorou mais do que o balcão normal.'],
      ['My Express order was wrong.', 'O meu pedido no Express veio errado.'],
    ],
    'Kids areas': [
      ['Playground with a broken swing.', 'Parque infantil com um baloiço partido.'],
      ['Kids area dirty and unsupervised.', 'Zona infantil suja e sem vigilância.', 'Zona infantil sucia y sin vigilancia.'],
      ['The baby changing table is only in the women\'s restroom.', 'O fraldário só existe na casa de banho das senhoras.'],
    ],
    'Products': [
      ['The promoted product was not in the shop.', 'O produto em promoção não estava na loja.'],
      ['Empty shelves at night.', 'Prateleiras vazias à noite.'],
      ['Little choice of regional products.', 'Pouca escolha de produtos regionais.', null, 'Peu de choix de produits régionaux.'],
    ],
  };
  var ELOGIOS = [
    ['Everything was clean and the staff were very friendly.', 'Tudo limpo e o pessoal muito simpático.', 'Todo limpio y el personal muy amable.', 'Tout était propre et le personnel très aimable.'],
    ['Quick stop and good coffee.', 'Paragem rápida e bom café.', 'Parada rápida y buen café.', 'Arrêt rapide et bon café.'],
    ['Much better since the renovation.', 'Muito melhor desde as obras.', 'Mucho mejor desde la reforma.'],
    ['Still the best pastéis de nata on the A1.', 'Continuam a ser os melhores pastéis de nata da A1.', null, 'Toujours les meilleurs pastéis de nata de l\'A1.'],
  ];
  // A praise review's topic follows what the text says
  var TEMA_ELOGIO = { 0: 'Customer service', 1: 'Food and drinks', 2: 'Dining area', 3: 'Food and drinks' };
  var LINGUAS = ['pt', 'en', 'es', 'fr', 'de'];
  var LINGUA_PESOS = [72, 10, 10, 6, 2];
  var COL = { pt: 1, es: 2, fr: 3 };
  var LETRAS = 'ABCDEFGHIJLMNOPRSTV';
  function letra() { return LETRAS.charAt(Math.floor(rnd() * LETRAS.length)); }

  // 36 months: m = -12 is Dec 2023, m = 0 is Dec 2024, m = 23 is Nov 2026
  var HOJE = new Date(2026, 10, 30);
  var MENCOES = [];
  var n = 0;
  for (var m = -12; m < 24; m++) {
    var mes = (11 + m + 24) % 12;
    var verao = (mes === 6 || mes === 7) ? 1.35 : 1;
    var recente = m >= 21 ? 1.12 : 1;
    var total = Math.round(150 * verao * recente + rnd() * 24);
    var melhoria = (m + 12) / 35 * 0.35; // the Google rating slowly improves over time
    for (var i = 0; i < total; i++) {
      var area = pick(AREAS, AREA_PESOS);
      var estrelas = pick([1, 2, 3, 4, 5], [16 - melhoria * 14, 9, 10, 22, 43 + melhoria * 14]);
      // Aveiras North: restroom problems in the last three months, so ratings there fall
      var surto = m >= 21 && area === 'Aveiras North' && rnd() < 0.5;
      if (surto) estrelas = pick([1, 2, 3], [5, 3, 1]);
      var sentimento = estrelas <= 2 ? 'negative' : estrelas === 3 ? 'neutral' : 'positive';
      var tema, par;
      if (sentimento === 'positive') {
        var e = Math.floor(rnd() * ELOGIOS.length);
        par = ELOGIOS[e]; tema = TEMA_ELOGIO[e];
      } else {
        tema = surto ? 'Restrooms' : pick(TEMAS.map(function (t) { return t.nome; }), TEMAS.map(function (t) { return t.peso; }));
        par = TEXTOS[tema][Math.floor(rnd() * TEXTOS[tema].length)];
      }
      var lingua = pick(LINGUAS, LINGUA_PESOS);
      var original = lingua === 'en' ? null : (par[COL[lingua]] || null);
      if (lingua !== 'en' && !original) { lingua = 'pt'; original = par[1]; }
      var gravidade = sentimento !== 'negative' ? 'Low' : (estrelas === 1 || rnd() < 0.13) ? 'High' : pick(['Medium', 'Low'], [70, 30]);
      var respondido = rnd() < (sentimento === 'positive' ? 0.35 + melhoria * 0.6 : 0.42 + melhoria * 1.1);
      var horas = 10 + rnd() * (90 - melhoria * 120);
      MENCOES.push({
        id: 'GR-' + String(10000 + (n++)),
        m: m, dia: 1 + Math.floor(rnd() * (m === 23 ? 29 : 28)) /* Nov 2026 only up to the 29th */,
        fonte: 'google', canal: 'Google', tema: tema, area: area,
        sentimento: sentimento, estrelas: estrelas, gravidade: gravidade,
        respondido: respondido, horas: horas,
        texto: par[0], lingua: lingua, original: original,
        autor: letra() + '. ' + letra() + '.',
      });
    }
  }

  // Status and owner of each review. Separate generator so the numbers above do not change.
  var seed2 = 7;
  function rnd2() { seed2 = (seed2 * 1664525 + 1013904223) % 4294967296; return seed2 / 4294967296; }
  MENCOES.forEach(function (x) {
    var d = new Date(2024, 11 + x.m, x.dia);
    var dias = Math.round((HOJE - d) / 864e5);
    if (x.respondido && x.horas > (HOJE - d) / 36e5 - 12) x.respondido = false; // a reply cannot come after today
    if (x.respondido) x.estado = dias <= 12 && rnd2() < 0.8 ? 'Replied' : 'Closed';
    else if (x.sentimento === 'positive') x.estado = dias <= 7 ? 'New' : 'Closed';
    else if (dias <= 5) x.estado = rnd2() < 0.7 ? 'New' : 'In review';
    else if (dias <= 30) x.estado = rnd2() < 0.75 ? 'In review' : 'New';
    else if (dias <= 75) x.estado = 'In review';
    else x.estado = 'Closed';
    x.responsavel = AREA_INFO[x.area].gestor;
  });

  window.COLIBRI_DADOS = { FONTES: FONTES, AREAS: AREAS, AREA_INFO: AREA_INFO, TEMAS: TEMAS, MENCOES: MENCOES, HOJE: HOJE, LINGUAS: LINGUAS };
})();
