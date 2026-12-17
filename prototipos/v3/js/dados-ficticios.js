/* Sample data for the prototype.
   Google reviews of 35 Colibri stores (one Google profile per store), Dec 2023 to Nov 2026, plus the other
   voices for the VoC 360 view: VoC survey (Qualtrics, NPS), complaints (Jira), customer contacts (CRM) and Facebook/Instagram comments,
   all in one shape (source, date, score, store, journey, reason, sentiment, severity, comment).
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
    { id: 'google', nome: 'Avaliações Google', curto: 'Google', logo: 'assets/logos/google.svg', canais: ['Google'], fase: 'mvp' },
    { id: 'jira', nome: 'Reclamações Jira', curto: 'Jira', logo: 'assets/logos/jira.svg', canais: ['Jira'], fase: 'later' },
    { id: 'redes', nome: 'Facebook e Instagram', curto: 'Redes sociais', logo: 'assets/logos/instagram.svg', canais: ['Facebook', 'Instagram'], fase: 'later' },
  ];

  // Service areas and their stores: one store on each side of the motorway (Oeiras has one)
  var AREAS_SERVICO = [
    ['Aveiras', 'A1', 48, 'NS', 15], ['Santarém', 'A1', 73, 'NS', 10], ['Leiria', 'A1', 117, 'NS', 12], ['Pombal', 'A1', 155, 'NS', 13],
    ['Condeixa', 'A1', 182, 'NS', 8], ['Mealhada', 'A1', 211, 'NS', 12], ['Antuã', 'A1', 262, 'NS', 9], ['Feira', 'A1', 282, 'NS', 9],
    ['Seixal', 'A2', 8, 'NS', 8], ['Palmela', 'A2', 22, 'NS', 7], ['Alcácer do Sal', 'A2', 82, 'NS', 9], ['Grândola', 'A2', 102, 'NS', 7],
    ['Almodôvar', 'A2', 186, 'NS', 6], ['Barcelos', 'A3', 38, 'NS', 6], ['Penafiel', 'A4', 41, 'EW', 6], ['Oeiras', 'A5', 8, 'W', 9],
    ['Montemor', 'A6', 37, 'EW', 6], ['Estremoz', 'A6', 106, 'EW', 5],
  ];
  var LADO = { N: ['Norte', 'Sentido norte'], S: ['Sul', 'Sentido sul'], E: ['Este', 'Sentido este'], W: ['Oeste', 'Sentido oeste'] };
  var NOMES = ['Marta', 'Rui', 'Inês', 'Tiago', 'Sara', 'Nuno', 'Joana', 'Pedro', 'Ana', 'Miguel', 'Carla', 'Hugo', 'Rita', 'Bruno', 'Sofia', 'Luís', 'Catarina', 'Paulo'];
  var APELIDOS = ['Sousa', 'Carvalho', 'Pinto', 'Lopes', 'Matos', 'Faria', 'Reis', 'Neves', 'Costa', 'Ramos', 'Teixeira', 'Moreira', 'Gomes', 'Fonseca', 'Barros', 'Cunha', 'Vieira', 'Pires', 'Antunes'];
  var SERVICOS = [['Restaurante', 'Colibri Express', 'Minimercado', 'Carregamento elétrico'], ['Restaurante', 'Colibri Express', 'Minimercado'], ['Restaurante', 'Minimercado', 'Zona infantil'], ['Restaurante', 'Colibri Express', 'Carregamento elétrico'], ['Restaurante', 'Minimercado']];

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
    { nome: 'Casas de banho', peso: 17, nps: 14, curto: 'Casas de banho', icone: 'sanita' },
    { nome: 'Atendimento', peso: 15, nps: 33, curto: 'Atendimento', icone: 'pessoa' },
    { nome: 'Comida e bebida', peso: 13, nps: 27, curto: 'Comida', icone: 'chavena' },
    { nome: 'Preço', peso: 12, nps: null, curto: 'Preço', icone: 'euro' },
    { nome: 'Caixa e pagamento', peso: 9, nps: 38, curto: 'Caixa', icone: 'cartao' },
    { nome: 'Chegada e estacionamento', peso: 7, nps: 41, curto: 'Estacionamento', icone: 'parque' },
    { nome: 'Zona de refeições', peso: 6, nps: 30, curto: 'Refeições', icone: 'mesa' },
    { nome: 'Máquinas de venda', peso: 5, nps: 19, curto: 'Máquinas', icone: 'caixa' },
    { nome: 'Reembolsos e faturas', peso: 5, nps: null, curto: 'Reembolsos', icone: 'recibo' },
    { nome: 'Serviço Colibri Express', peso: 3, nps: 45, curto: 'Express', icone: 'raio' },
    { nome: 'Zonas infantis', peso: 3, nps: 36, curto: 'Crianças', icone: 'estrela' },
    { nome: 'Produtos', peso: 3, nps: 40, curto: 'Produtos', icone: 'saco' },
  ];

  // English text shown in the app (the AI translation) and the original the customer wrote.
  // [english, portuguese, spanish, french]; a missing original falls back to Portuguese.
  var TEXTOS = {
    'Casas de banho': [
      ['No toilet paper and a bad smell at 8 in the morning.', 'Sem papel higiénico e com mau cheiro às 8 da manhã.', 'Sin papel higiénico y con mal olor a las 8 de la mañana.', 'Pas de papier toilette et une mauvaise odeur à 8 heures du matin.'],
      ['Only one restroom open, the others closed for cleaning.', 'Só uma casa de banho aberta, as outras fechadas para limpeza.'],
      ['Hand dryers have been broken for weeks.', 'Os secadores de mãos estão avariados há semanas.'],
      ['Wet floor with no warning sign, I almost slipped.', 'Chão molhado sem aviso, quase escorreguei.', 'Suelo mojado sin ninguna señal, casi me resbalo.'],
    ],
    'Atendimento': [
      ['A queue of 15 people and only one person at the coffee counter.', 'Fila de 15 pessoas e só uma pessoa ao balcão do café.', 'Una cola de 15 personas y solo una persona en la barra del café.'],
      ['I asked where the EV charger was and nobody knew.', 'Perguntei onde era o carregador elétrico e ninguém sabia.', null, 'J\'ai demandé où était la borne de recharge et personne ne savait.'],
      ['Unfriendly service, not even a good morning.', 'Atendimento antipático, nem um bom dia.'],
    ],
    'Comida e bebida': [
      ['Dry sandwich and cold coffee.', 'Sandes seca e café frio.', 'Bocadillo seco y café frío.', 'Sandwich sec et café froid.'],
      ['The soup was lukewarm and tasteless.', 'A sopa estava morna e sem sabor.'],
      ['Hardly any vegetarian options at lunch.', 'Quase não há opções vegetarianas ao almoço.', null, 'Presque aucune option végétarienne au déjeuner.'],
    ],
    'Preço': [
      ['€4.20 for a 1.5 L bottle of water.', '4,20 € por uma garrafa de água de 1,5 L.', '4,20 € por una botella de agua de 1,5 L.'],
      ['€14 for a simple meal deal is too much.', '14 € por um menu simples é demasiado.'],
      ['Prices are far above any café in town.', 'Os preços estão muito acima de qualquer café na cidade.'],
    ],
    'Caixa e pagamento': [
      ['I was charged twice on my card and still have not been refunded.', 'Cobraram-me duas vezes no cartão e ainda não fui reembolsado.'],
      ['Only one till open on a Sunday in August.', 'Só uma caixa aberta num domingo de agosto.'],
      ['The card machine was down and they did not take MB Way.', 'O multibanco estava em baixo e não aceitavam MB Way.'],
    ],
    'Chegada e estacionamento': [
      ['Car spaces taken by lorries.', 'Lugares de carros ocupados por camiões.', 'Plazas de coche ocupadas por camiones.'],
      ['No spaces for motorhomes.', 'Não há lugares para autocaravanas.', 'No hay plazas para autocaravanas.', 'Pas de places pour les camping-cars.'],
      ['The signs at the entrance are confusing.', 'A sinalização à entrada é confusa.'],
    ],
    'Zona de refeições': [
      ['Every table left dirty at lunchtime.', 'Todas as mesas por limpar à hora de almoço.'],
      ['Air conditioning off with 38 degrees outside.', 'Ar condicionado desligado com 38 graus lá fora.', 'Aire acondicionado apagado con 38 grados fuera.'],
      ['Noisy and not a single free seat.', 'Barulhento e sem um lugar livre.'],
    ],
    'Máquinas de venda': [
      ['The machine took my coins and gave me nothing.', 'A máquina ficou com as moedas e não deu nada.'],
      ['Vending machines empty overnight.', 'Máquinas de venda vazias durante a noite.'],
      ['The coffee machine does not take cards.', 'A máquina do café não aceita cartão.'],
    ],
    'Reembolsos e faturas': [
      ['I asked for an invoice with my tax number and never got it.', 'Pedi fatura com NIF e nunca a recebi.'],
      ['I have been waiting three weeks for a refund.', 'Estou há três semanas à espera de um reembolso.'],
      ['The receipt showed a different amount from what I paid.', 'O talão tinha um valor diferente do que paguei.'],
    ],
    'Serviço Colibri Express': [
      ['Express was closed during its advertised hours.', 'O Express estava fechado no horário anunciado.'],
      ['It took longer than the regular counter.', 'Demorou mais do que o balcão normal.'],
      ['My Express order was wrong.', 'O meu pedido no Express veio errado.'],
    ],
    'Zonas infantis': [
      ['Playground with a broken swing.', 'Parque infantil com um baloiço partido.'],
      ['Kids area dirty and unsupervised.', 'Zona infantil suja e sem vigilância.', 'Zona infantil sucia y sin vigilancia.'],
      ['The baby changing table is only in the women\'s restroom.', 'O fraldário só existe na casa de banho das senhoras.'],
    ],
    'Produtos': [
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
  var TEMA_ELOGIO = { 0: 'Atendimento', 1: 'Comida e bebida', 2: 'Zona de refeições', 3: 'Comida e bebida' };
  // Praise per topic, so every topic has good reviews as well as complaints: [english, portuguese, spanish, french, reason]
  var ELOGIO_TEMA = {
    'Casas de banho': [['The restrooms were spotless.', 'Casas de banho impecáveis.', 'Baños impecables.', 'Toilettes impeccables.', 'Limpeza'], ['Clean restrooms even at night.', 'Casas de banho limpas mesmo à noite.', null, null, 'Limpeza']],
    'Atendimento': [ELOGIOS[0].concat('Simpatia'), ['The staff helped us with a smile.', 'Os funcionários ajudaram-nos com um sorriso.', 'El personal nos ayudó con una sonrisa.', null, 'Simpatia']],
    'Comida e bebida': [ELOGIOS[1].concat('Bom café'), ELOGIOS[3].slice(0, 4).concat('Pastéis de nata')],
    'Zona de refeições': [ELOGIOS[2].concat(null).slice(0, 4).concat('Obras'), ['Comfortable and quiet place to eat.', 'Sítio confortável e calmo para comer.', null, null, 'Conforto']],
    'Preço': [['Fair prices for a motorway stop.', 'Preços justos para uma área de autoestrada.', 'Precios justos para un área de autopista.', null, 'Preço justo']],
    'Caixa e pagamento': [['No queue at the till, very quick.', 'Sem fila na caixa, muito rápido.', null, null, 'Rapidez']],
    'Chegada e estacionamento': [['Easy parking, even for caravans.', 'Fácil estacionar, mesmo para autocaravanas.', null, 'Stationnement facile, même pour les camping-cars.', 'Estacionamento fácil']],
    'Máquinas de venda': [['The vending machines were full and working.', 'As máquinas estavam cheias e a funcionar.', null, null, 'Máquinas a funcionar']],
    'Reembolsos e faturas': [['Got my invoice with my tax number straight away.', 'Recebi a fatura com NIF logo na hora.', null, null, 'Fatura na hora']],
    'Serviço Colibri Express': [['Express is perfect when you are in a hurry.', 'O Express é perfeito para quem vai com pressa.', 'El Express es perfecto si tienes prisa.', null, 'Rapidez']],
    'Zonas infantis': [['The kids loved the play area.', 'Os miúdos adoraram o parque infantil.', 'A los niños les encantó la zona de juegos.', 'Les enfants ont adoré l\'aire de jeux.', 'Parque infantil']],
    'Produtos': [['Good selection of regional products.', 'Boa escolha de produtos regionais.', null, null, 'Produtos regionais']],
  };
  var PESO_ELOGIO = { 'Atendimento': 24, 'Comida e bebida': 26, 'Casas de banho': 14, 'Zona de refeições': 10, 'Chegada e estacionamento': 5, 'Caixa e pagamento': 4, 'Zonas infantis': 4, 'Serviço Colibri Express': 4, 'Produtos': 4, 'Preço': 2, 'Máquinas de venda': 2, 'Reembolsos e faturas': 1 };
  // Own generator, so giving praise a topic does not change any other number
  var seed4 = 99;
  function rnd4() { seed4 = (seed4 * 1664525 + 1013904223) % 4294967296; return seed4 / 4294967296; }
  function elogiar(x, comOriginal) {
    var nomes = Object.keys(PESO_ELOGIO), tot = 0, r, i;
    nomes.forEach(function (t) { tot += PESO_ELOGIO[t]; });
    r = rnd4() * tot; for (i = 0; i < nomes.length; i++) { r -= PESO_ELOGIO[nomes[i]]; if (r < 0) break; }
    var tema = nomes[Math.min(i, nomes.length - 1)], lista = ELOGIO_TEMA[tema], e = lista[Math.floor(rnd4() * lista.length)];
    x.tema = tema; x.motivoElogio = e[4];
    if (x.texto) x.texto = e[1];
    if (comOriginal && x.lingua !== 'pt') { var o = x.lingua === 'en' ? e[0] : e[{ es: 2, fr: 3 }[x.lingua]]; if (o) x.original = o; else { x.lingua = 'pt'; x.original = null; } }
  }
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
      var surto = m >= 21 && area === 'Aveiras Norte' && rnd() < 0.5;
      if (surto) estrelas = pick([1, 2, 3], [5, 3, 1]);
      var sentimento = estrelas <= 2 ? 'negative' : estrelas === 3 ? 'neutral' : 'positive';
      var tema, par;
      if (sentimento === 'positive') {
        var e = Math.floor(rnd() * ELOGIOS.length);
        par = ELOGIOS[e]; tema = TEMA_ELOGIO[e];
      } else {
        tema = surto ? 'Casas de banho' : pick(TEMAS.map(function (t) { return t.nome; }), TEMAS.map(function (t) { return t.peso; }));
        par = TEXTOS[tema][Math.floor(rnd() * TEXTOS[tema].length)];
      }
      var lingua = pick(LINGUAS, LINGUA_PESOS);
      var original = lingua === 'pt' ? null : lingua === 'en' ? par[0] : (par[COL[lingua]] || null);
      if (!original) { lingua = 'pt'; original = null; }
      var gravidade = sentimento !== 'negative' ? 'Baixa' : (estrelas === 1 || rnd() < 0.13) ? 'Alta' : pick(['Média', 'Baixa'], [70, 30]);
      var respondido = rnd() < (sentimento === 'positive' ? 0.35 + melhoria * 0.6 : 0.42 + melhoria * 1.1);
      var horas = 10 + rnd() * (90 - melhoria * 120);
      MENCOES.push({
        id: 'GR-' + String(10000 + (n++)),
        m: m, dia: 1 + Math.floor(rnd() * (m === 23 ? 29 : 28)) /* Nov 2026 only up to the 29th */,
        fonte: 'google', canal: 'Google', tema: tema, area: area,
        sentimento: sentimento, estrelas: estrelas, gravidade: gravidade,
        respondido: respondido, horas: horas,
        texto: par[1], lingua: lingua, original: original,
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
    if (x.respondido) x.estado = dias <= 12 && rnd2() < 0.8 ? 'Respondido' : 'Fechado';
    else if (x.sentimento === 'positive') x.estado = dias <= 7 ? 'Novo' : 'Fechado';
    else if (dias <= 5) x.estado = rnd2() < 0.7 ? 'Novo' : 'Em análise';
    else if (dias <= 30) x.estado = rnd2() < 0.75 ? 'Em análise' : 'Novo';
    else if (dias <= 75) x.estado = 'Em análise';
    else x.estado = 'Fechado';
    x.responsavel = AREA_INFO[x.area].gestor;
  });


  // ===== VoC 360: common taxonomy, severity rules and the other sources =====
  // Separate generator (seed3), so the Google numbers above stay exactly as they were.
  var seed3 = 360;
  function r3() { seed3 = (seed3 * 1664525 + 1013904223) % 4294967296; return seed3 / 4294967296; }
  function pick3(arr, pesos) {
    var t = pesos.reduce(function (a, b) { return a + b; }, 0), r = r3() * t;
    for (var i = 0; i < arr.length; i++) { r -= pesos[i]; if (r <= 0) return arr[i]; }
    return arr[arr.length - 1];
  }

  // Journey moment > topic (the VoC driver) > reason (root cause). One reason per sample comment, in the same order.
  var JORNADA = [
    { id: 'arrive', nome: 'Chegada', temas: ['Chegada e estacionamento'] },
    { id: 'during', nome: 'Durante a paragem', temas: ['Casas de banho', 'Zona de refeições', 'Zonas infantis'] },
    { id: 'counter', nome: 'Ao balcão', temas: ['Comida e bebida', 'Serviço Colibri Express', 'Atendimento'] },
    { id: 'shop', nome: 'Compras', temas: ['Produtos', 'Máquinas de venda'] },
    { id: 'pay', nome: 'Pagamento', temas: ['Caixa e pagamento', 'Preço'] },
    { id: 'after', nome: 'Depois da paragem', temas: ['Reembolsos e faturas'] },
  ];
  var JORNADA_DE = {}; JORNADA.forEach(function (j) { j.temas.forEach(function (t) { JORNADA_DE[t] = j.id; }); });
  var MOTIVOS = {
    'Casas de banho': ['Consumíveis e cheiro', 'Casas de banho fechadas', 'Equipamento avariado', 'Chão molhado'],
    'Atendimento': ['Filas e falta de pessoal', 'Conhecimento da equipa', 'Simpatia'],
    'Comida e bebida': ['Qualidade da comida', 'Temperatura da comida', 'Variedade de pratos'],
    'Preço': ['Preço das bebidas', 'Preço das refeições', 'Preços face à cidade'],
    'Caixa e pagamento': ['Cobrança em duplicado', 'Caixas abertas', 'Multibanco avariado'],
    'Chegada e estacionamento': ['Camiões em lugares de carro', 'Lugares para autocaravanas', 'Sinalização'],
    'Zona de refeições': ['Limpeza das mesas', 'Ar condicionado', 'Sem lugares livres'],
    'Máquinas de venda': ['Máquina ficou com o dinheiro', 'Máquinas vazias', 'Sem pagamento com cartão'],
    'Reembolsos e faturas': ['Fatura não enviada', 'Atraso no reembolso', 'Talão errado'],
    'Serviço Colibri Express': ['Fechado no horário', 'Serviço lento', 'Pedido errado'],
    'Zonas infantis': ['Equipamento avariado', 'Limpeza e vigilância', 'Fraldário'],
    'Produtos': ['Promoção esgotada', 'Prateleiras vazias', 'Produtos regionais'],
  };
  var MOTIVO_ELOGIO = ['Limpeza e simpatia', 'Paragem rápida', 'Obras', 'Pastéis de nata'];
  // What each sample comment says that the severity rules look for
  var SINAIS = {
    'Casas de banho': [[], ['closed'], ['broken'], ['safety']],
    'Atendimento': [['wait'], [], ['rude']],
    'Comida e bebida': [[], [], []],
    'Preço': [[], [], []],
    'Caixa e pagamento': [['money'], ['wait'], ['broken']],
    'Chegada e estacionamento': [[], [], []],
    'Zona de refeições': [[], ['broken'], []],
    'Máquinas de venda': [['money'], ['closed'], []],
    'Reembolsos e faturas': [['money'], ['money'], ['money']],
    'Serviço Colibri Express': [['closed'], ['wait'], []],
    'Zonas infantis': [['safety'], ['safety'], []],
    'Produtos': [[], [], []],
  };

  // Severity 1 to 5, set by rules like a Text iQ topic model: the first rule that matches gives the level.
  // The rules are shown, word for word, on the Method page and next to every comment.
  var REGRAS = [
    { id: 'R1', nivel: 5, nome: 'Risco para a segurança ou a saúde', quando: 'O comentário descreve um risco para uma pessoa: chão molhado, equipamento infantil partido, crianças sem vigilância.', teste: function (x) { return x.sinais.indexOf('safety') >= 0 && x.sentimento === 'negative'; } },
    { id: 'R2', nivel: 4, nome: 'Reclamação formal', quando: 'O comentário é uma entrada no Livro de Reclamações oficial.', teste: function (x) { return x.canal === 'Livro de Reclamações'; } },
    { id: 'R3', nivel: 4, nome: 'Perda de dinheiro', quando: 'O cliente foi mal cobrado, perdeu dinheiro ou está à espera de um reembolso ou de uma fatura.', teste: function (x) { return x.sinais.indexOf('money') >= 0 && x.sentimento === 'negative'; } },
    { id: 'R4', nivel: 4, nome: 'Serviço indisponível', quando: 'Algo de que o cliente precisava estava fechado ou avariado, com a nota mais baixa (1 estrela ou NPS 0–3).', teste: function (x) { return (x.sinais.indexOf('closed') >= 0 || x.sinais.indexOf('broken') >= 0) && x.muitoMau; } },
    { id: 'R5', nivel: 3, nome: 'Problema claro, nota baixa', quando: 'Um problema concreto com nota baixa: 1–2 estrelas, NPS 0–6 ou qualquer reclamação.', teste: function (x) { return x.sentimento === 'negative'; } },
    { id: 'R6', nivel: 2, nome: 'Experiência mista', quando: 'Um problema referido com uma nota intermédia: 3 estrelas ou NPS 7–8.', teste: function (x) { return x.sentimento === 'neutral'; } },
    { id: 'R7', nivel: 1, nome: 'Sem problema', quando: 'Elogio ou comentário sem problema.', teste: function () { return true; } },
  ];
  function classificar(x) {
    for (var i = 0; i < REGRAS.length; i++) if (REGRAS[i].teste(x)) { x.grav = REGRAS[i].nivel; x.regra = REGRAS[i].id; return; }
  }
  function enriquecer(x, idx) {
    var elogio = x.sentimento === 'positive';
    x.jornada = JORNADA_DE[x.tema];
    x.motivo = elogio ? x.motivoElogio || MOTIVO_ELOGIO[idx] || 'Elogio' : (MOTIVOS[x.tema] || [])[idx] || x.tema;
    x.sinais = elogio ? [] : ((SINAIS[x.tema] || [])[idx] || []);
    x.muitoMau = x.estrelas === 1 || (x.nps != null && x.nps <= 3) || x.fonte === 'crm' || x.fonte === 'jira';
    classificar(x);
  }

  // Google: add journey, reason and severity to the reviews already generated
  MENCOES.forEach(function (x) {
    if (x.sentimento === 'positive') elogiar(x, true);
    var lista = x.sentimento === 'positive' ? ELOGIOS : TEXTOS[x.tema];
    var idx = 0; for (var i = 0; i < lista.length; i++) if (lista[i][1] === x.texto) { idx = i; break; }
    enriquecer(x, idx);
  });

  // Transactions per store and month (from the BU), so incidence is per 100,000 transactions and big stores are not penalised
  var TRANSACOES = {};
  AREAS.forEach(function (a, i) {
    TRANSACOES[a] = [];
    for (var m = -12; m < 24; m++) {
      var mes = (11 + m + 24) % 12, verao = (mes === 6 || mes === 7) ? 1.4 : (mes === 5 || mes === 8) ? 1.15 : 1;
      TRANSACOES[a].push(Math.round(AREA_PESOS[i] * 3600 * verao * (0.94 + r3() * 0.12)));
    }
  });

  // The other sources, in the same shape as the Google reviews
  var FONTES_360 = [
    { id: 'google', nome: 'Avaliações Google', curto: 'Google', canais: ['Google'], metrica: 'Estrelas 1–5', publico: true, perfil: 'Só o nome público', fase: 'Piloto' },
    { id: 'voc', nome: 'Survey VoC (Qualtrics)', curto: 'VoC', canais: ['Survey VoC'], metrica: 'NPS 0–10', publico: false, perfil: 'Faixa etária, motivo da viagem e frequência', fase: 'Piloto' },
    { id: 'jira', nome: 'Jira (reclamações das lojas)', curto: 'Jira', canais: ['Livro de Reclamações', 'Livro de Reclamações Eletrónico'], metrica: '–', publico: false, perfil: 'Nome e contacto (dados pessoais, não mostrados)', fase: 'A seguir' },
    { id: 'crm', nome: 'STE/Salesforce (UCB)', curto: 'STE', canais: ['Email', 'Formulário do site'], metrica: '–', publico: false, perfil: 'Nome e contacto (dados pessoais, não mostrados)', fase: 'A seguir' },
    { id: 'meta', nome: 'Facebook e Instagram', curto: 'Redes sociais', canais: ['Facebook', 'Instagram'], metrica: 'Facebook: recomenda sim ou não. Instagram: só comentário', publico: true, perfil: 'Só o nome do perfil público', fase: 'A seguir' },
  ];
  // Topic weights differ by source, so the sources agree on some topics and not on others
  var PESO_FONTE = {
    voc: { 'Casas de banho': 10, 'Atendimento': 18, 'Comida e bebida': 16, 'Preço': 22, 'Caixa e pagamento': 6, 'Chegada e estacionamento': 6, 'Zona de refeições': 7, 'Máquinas de venda': 2, 'Reembolsos e faturas': 2, 'Serviço Colibri Express': 4, 'Zonas infantis': 3, 'Produtos': 4 },
    crm: { 'Casas de banho': 8, 'Atendimento': 16, 'Comida e bebida': 6, 'Preço': 6, 'Caixa e pagamento': 20, 'Chegada e estacionamento': 3, 'Zona de refeições': 3, 'Máquinas de venda': 6, 'Reembolsos e faturas': 26, 'Serviço Colibri Express': 3, 'Zonas infantis': 2, 'Produtos': 1 },
    meta: { 'Casas de banho': 18, 'Atendimento': 16, 'Comida e bebida': 14, 'Preço': 18, 'Caixa e pagamento': 5, 'Chegada e estacionamento': 8, 'Zona de refeições': 6, 'Máquinas de venda': 3, 'Reembolsos e faturas': 2, 'Serviço Colibri Express': 3, 'Zonas infantis': 4, 'Produtos': 3 },
  };
  var IDADES = ['18–29', '30–44', '45–64', '65+'], VIAGENS = ['Trabalho', 'Férias', 'Visita à família', 'Outro'], FREQ = ['Primeira vez', 'Algumas vezes por ano', 'Todos os meses', 'Todas as semanas'];
  var OUTRAS = [], nn = 0;
  function temaDe(fonte) { var nomes = Object.keys(PESO_FONTE[fonte]); return pick3(nomes, nomes.map(function (t) { return PESO_FONTE[fonte][t]; })); }
  for (var m3 = -12; m3 < 24; m3++) {
    var mes3 = (11 + m3 + 24) % 12, verao3 = (mes3 === 6 || mes3 === 7) ? 1.3 : 1, prog = (m3 + 12) / 35;
    var porFonte = { voc: Math.round(230 * verao3 + r3() * 30), crm: Math.round(19 * verao3 + r3() * 7), meta: Math.round(26 * verao3 + r3() * 8) };
    Object.keys(porFonte).forEach(function (f) {
      for (var k = 0; k < porFonte[f]; k++) {
        var area = pick3(AREAS, AREA_PESOS), x = { fonte: f, m: m3, dia: 1 + Math.floor(r3() * (m3 === 23 ? 29 : 28)), area: area, nps: null, estrelas: null };
        var surto = m3 >= 21 && area === 'Aveiras Norte' && r3() < 0.45;
        if (f === 'voc') {
          // NPS slowly improves; Aveiras North restrooms show up here too, so the sources agree
          var s = pick3([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [3, 1, 2, 3, 3, 5, 7 - prog * 2, 11, 14, 22 + prog * 4, 29 + prog * 6]);
          if (surto) s = pick3([0, 2, 4, 6], [3, 3, 2, 2]);
          x.nps = s; x.canal = 'Survey VoC';
          x.sentimento = s <= 6 ? 'negative' : s <= 8 ? 'neutral' : 'positive';
          x.perfil = { idade: pick3(IDADES, [18, 34, 36, 12]), viagem: pick3(VIAGENS, [38, 30, 22, 10]), freq: pick3(FREQ, [14, 46, 26, 14]) };
          x.comComentario = r3() < 0.62;
        } else if (f === 'crm') {
          x.canal = r3() < 0.55 ? 'Livro de Reclamações' : 'Email e telefone'; x.sentimento = 'negative'; x.comComentario = true;
        } else {
          x.canal = r3() < 0.6 ? 'Facebook' : 'Instagram';
          x.sentimento = pick3(['negative', 'neutral', 'positive'], x.canal === 'Instagram' ? [28, 14, 58] : [44, 16, 40]);
          if (surto) x.sentimento = 'negative';
          x.comComentario = true;
          // Facebook recommendation: yes or no, no stars. Mixed comments are posts without a recommendation.
          x.recomenda = x.canal === 'Facebook' && x.sentimento !== 'neutral' ? x.sentimento === 'positive' : null;
        }
        var idx3;
        if (x.sentimento === 'positive') { idx3 = Math.floor(r3() * ELOGIOS.length); x.tema = TEMA_ELOGIO[idx3]; x.texto = ELOGIOS[idx3][1]; x.original = null; }
        else { x.tema = surto ? 'Casas de banho' : temaDe(f); idx3 = Math.floor(r3() * TEXTOS[x.tema].length); x.texto = TEXTOS[x.tema][idx3][1]; x.original = null; }
        if (!x.comComentario) { x.texto = ''; x.original = null; }
        x.lingua = 'pt';
        if (x.sentimento === 'positive') elogiar(x, false);
        x.id = { voc: 'VC-', crm: 'CR-', meta: 'SM-' }[f] + String(20000 + (nn++));
        x.autor = f === 'crm' ? 'Cliente ' + letra3() + '.' : f === 'voc' ? 'Respondente' : letra3() + '. ' + letra3() + '.';
        // Replies: CRM always gets a written answer (legal deadline); Meta often; the VoC survey has no public reply
        var dias3 = Math.round((HOJE - new Date(2024, 11 + m3, x.dia)) / 864e5);
        if (f === 'voc') { x.respondido = false; x.semResposta = true; }
        else if (f === 'crm') { x.respondido = dias3 > 4 || r3() < 0.4; x.horas = 20 + r3() * 160; }
        else { x.respondido = r3() < 0.3 + prog * 0.35; x.horas = 2 + r3() * 40; }
        x.estado = x.respondido ? (dias3 <= 12 ? 'Respondido' : 'Fechado') : (f === 'voc' ? 'Fechado' : dias3 <= 30 ? 'Em análise' : 'Fechado');
        x.responsavel = AREA_INFO[area].gestor;
        enriquecer(x, idx3);
        if (!x.comComentario && x.sentimento !== 'positive') { x.sinais = []; classificar(x); }
        OUTRAS.push(x);
      }
    });
  }
  function letra3() { return LETRAS.charAt(Math.floor(r3() * LETRAS.length)); }
  // Clarification requests that reach the CRM: a question, no problem (neutral, severity 1)
  var ESCLARECER = {
    'Casas de banho': 'Há fraldário nas casas de banho da área de serviço?',
    'Atendimento': 'Qual é o horário da loja durante a noite?',
    'Comida e bebida': 'As refeições têm informação sobre alergénios?',
    'Preço': 'Os preços são iguais em todas as lojas Colibri?',
    'Caixa e pagamento': 'Posso pagar com MB Way ou cartão refeição?',
    'Chegada e estacionamento': 'Há carregadores para carros elétricos nesta área de serviço?',
    'Zona de refeições': 'Posso reservar mesas para um grupo grande?',
    'Máquinas de venda': 'As máquinas de venda aceitam pagamento com cartão?',
    'Reembolsos e faturas': 'Como peço a fatura com NIF de uma compra já feita?',
    'Serviço Colibri Express': 'Como funciona a encomenda no Colibri Express?',
    'Zonas infantis': 'A zona infantil está aberta todo o dia?',
    'Produtos': 'Têm produtos sem glúten nas lojas?',
  };
  // Complaint books are handled as Jira tickets in the stores; email and site-form contacts (complaints and clarification requests) live in the customer unit's STE (moving to Salesforce). Both are CRM.
  // Split after generation, without drawing new random numbers, so the other figures stay the same.
  var njr = 0;
  OUTRAS.forEach(function (x) {
    if (x.fonte !== 'crm') return;
    if (x.canal === 'Livro de Reclamações') {
      x.fonte = 'jira'; x.canal = njr % 3 ? 'Livro de Reclamações Eletrónico' : 'Livro de Reclamações';
      x.id = 'RCL-' + String(4100 + (njr++)); x.tipo = 'Reclamação';
    } else {
      var k = Number(x.id.slice(3));
      x.canal = k % 5 < 3 ? 'Email' : 'Formulário do site';
      x.tipo = 'Reclamação';
      // About a third are clarification requests: neutral, no problem, still answered
      if (k % 20 < 7 && ESCLARECER[x.tema]) {
        x.tipo = 'Pedido de esclarecimento'; x.sentimento = 'neutral'; x.texto = ESCLARECER[x.tema];
        x.motivo = 'Pedido de esclarecimento'; x.sinais = []; x.muitoMau = false; x.grav = 1; x.regra = 'R7';
      }
    }
  });
  var FEEDBACK = MENCOES.concat(OUTRAS);

  window.COLIBRI_DADOS = { FONTES: FONTES, AREAS: AREAS, AREA_INFO: AREA_INFO, TEMAS: TEMAS, MENCOES: MENCOES, HOJE: HOJE, LINGUAS: LINGUAS,
    JORNADA: JORNADA, MOTIVOS: MOTIVOS, REGRAS: REGRAS.map(function (r) { return { id: r.id, nivel: r.nivel, nome: r.nome, quando: r.quando }; }), FONTES_360: FONTES_360, OUTRAS: OUTRAS, FEEDBACK: FEEDBACK, TRANSACOES: TRANSACOES };
})();
