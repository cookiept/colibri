/* Colibri · Customer feedback
   Clickable prototype of the Google reviews MVP: Overview, Stores (list and detail), Sources, Reviews and Alerts.
   Classic script, no modules, so it opens with a double click. */
(function () {
  'use strict';

  var D = window.COLIBRI_DADOS;
  var HOJE = D.HOJE;
  var MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MES_LONGO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var LOGO = { Google: 'assets/logos/google.svg', Jira: 'assets/logos/jira.svg', Facebook: 'assets/logos/facebook.svg', Instagram: 'assets/logos/instagram.svg' };
  var ORDEM_GRAV = { High: 0, Medium: 1, Low: 2 };
  var ESTADOS = [
    { id: 'New', cls: 'novo', cor: '#3D6FD6' },
    { id: 'In review', cls: 'anal', cor: '#D08A00' },
    { id: 'Replied', cls: 'resp', cor: '#1B7A4B' },
    { id: 'Closed', cls: 'fech', cor: '#A3A19D' },
  ];

  // Ícones de traço (24×24)
  var P = {
    gota: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    sanita: '<rect x="5" y="3" width="6" height="7" rx="1"/><path d="M4 10h16v.5a6.5 6.5 0 0 1-6.5 6.5h-3A6.5 6.5 0 0 1 4 10.5V10z"/><path d="M9 17l-.8 4h7.6L15 17"/>',
    pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    chavena: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    euro: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10.5h9M4 13.5h9"/>',
    cartao: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
    parque: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
    mesa: '<path d="M3 9h18M5 9v10M19 9v10M8 9l1-4h6l1 4"/>',
    caixa: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M12 15v2"/>',
    recibo: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',
    raio: '<path d="M13 3 5 14h6l-1 7 8-11h-6l1-7z"/>',
    estrela: '<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 4z"/>',
    saco: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    seta: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    grelha: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    exportar: '<path d="M12 15V4m0 0L8 8m4-4 4 4M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',
    voltar: '<path d="M19 12H5m5 5-5-5 5-5"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    baixo: '<path d="m6 9 6 6 6-6"/>',
    esq: '<path d="m15 6-6 6 6 6"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
    lupa: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    certo: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    entrada: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14"/>',
    etiqueta: '<path d="M3 12V4h8l9 9-8 8-9-9z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    pessoaSeta: '<circle cx="9" cy="8" r="4"/><path d="M2 21c1.2-3.6 3.8-5.5 7-5.5 1.6 0 3 .4 4.2 1.2M16 19h6m-2.5-2.5L22 19l-2.5 2.5"/>',
    conversa: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    cadeado: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    nuvem: '<path d="M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z"/><path d="M12 11v6m-3-3 3-3 3 3"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  function ic(nome) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[nome] || '') + '</svg>'; }

  // ---------- utilitários ----------
  function $(id) { return document.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nf(n, d) { d = d || 0; return Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function mesDe(m) { return new Date(2024, 11 + m, 1); }
  function mesTxt(m, ano) { var d = mesDe(m); return MES[d.getMonth()] + (ano ? ' ' + d.getFullYear() : ''); }
  function dataDe(x) { var d = mesDe(x.m); return new Date(d.getFullYear(), d.getMonth(), x.dia); }
  function diasAtras(x) { return Math.max(0, Math.round((HOJE - dataDe(x)) / 864e5)); }
  function dataLonga(x) { var d = dataDe(x); return d.getDate() + ' ' + MES_LONGO[d.getMonth()] + ' ' + d.getFullYear(); }
  function quando(x) {
    var d = diasAtras(x);
    if (d <= 0) return 'today';
    if (d === 1) return 'yesterday';
    if (d < 30) return d + ' days ago';
    var dt = dataDe(x); return dt.getDate() + ' ' + MES[dt.getMonth()] + ' ' + dt.getFullYear();
  }
  function tema(nome) { return D.TEMAS.filter(function (t) { return t.nome === nome; })[0]; }
  function soma(arr, f) { return arr.reduce(function (s, x) { return s + f(x); }, 0); }
  function media(arr, f) { return arr.length ? soma(arr, f) / arr.length : null; }
  function iniciais(nome) { var p = nome.split(' ').filter(function (w) { return w.length > 2 || /^[A-Z]/.test(w); }); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : p[0][1])).toUpperCase(); }
  function avCls(nome) { var h = 0; for (var i = 0; i < nome.length; i++) h = (h * 31 + nome.charCodeAt(i)) % 997; return 'av-' + (h % 5); }
  // Store managers have a photo (fictitious, generated); initials stay underneath in case the photo does not load
  var COM_FOTO = {}; D.AREAS.forEach(function (a) { COM_FOTO[D.AREA_INFO[a].gestor] = true; });
  // App icons for the contact buttons (drawn after the Microsoft Outlook and Teams app icons)
  var IC_OUTLOOK = '<svg class="app-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h11a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 20 20H9z" fill="#28A8EA"/><path d="M9 9.5l6.25 4 6.25-4v9A1.5 1.5 0 0 1 20 20H9z" fill="#0078D4"/><rect x="2.5" y="6.5" width="11" height="11" rx="1.6" fill="#0A64AD"/><ellipse cx="8" cy="12" rx="2.5" ry="3" fill="none" stroke="#FFFFFF" stroke-width="1.6"/></svg>';
  var IC_TEAMS = '<svg class="app-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18.6" cy="6.6" r="2.2" fill="#5059C9"/><path d="M15.2 9.6h5.8a1 1 0 0 1 1 1v4a2.9 2.9 0 0 1-5.8 0z" fill="#5059C9"/><circle cx="12.6" cy="5.4" r="2.8" fill="#7B83EB"/><path d="M8.2 9h8.6a1 1 0 0 1 1 1v5.3a5.3 5.3 0 0 1-9.6 3z" fill="#7B83EB"/><rect x="2" y="7" width="11" height="11" rx="1.6" fill="#4B53BC"/><path d="M5 10.2h5M7.5 10.2v5.4" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/></svg>';
  // Every manager has a waist-up cut-out for the store card (assets/gestores/<name>-corpo.webp)
  var CORPO = {}; Object.keys(COM_FOTO).forEach(function (g) { CORPO[g] = semAcentos(g).replace(/\s+/g, '-').toLowerCase() + '-corpo.webp?v=' + (g === 'Carla Matos' ? 1 : 2); });
  function fotoGestor(nome) { return 'assets/gestores/' + semAcentos(nome).replace(/\s+/g, '-') + '.jpg?v=3'; }
  // Store photos (from the Colibri website). Areas without their own photo reuse one where no store name shows, labelled as such.
  var FOTO_PROPRIA = { 'Aveiras': 'aveiras', 'Santarém': 'santarem', 'Pombal': ['pombal-1', 'pombal-2'], 'Antuã': 'antua', 'Grândola': 'grandola', 'Barcelos': 'barcelos',
    'Seixal': 'seixal', 'Montemor': 'montemor' };
  // Stores without a photo of their own borrow one of another Colibri store (each used once, except Feira and Penafiel for now)
  var FOTO_OUTRA = { 'Leiria': 'escultura', 'Condeixa': 'projeto', 'Mealhada': 'maia', 'Palmela': 'monte-redondo', 'Alcácer do Sal': 'arcos',
    'Almodôvar': 'casa-alentejana', 'Oeiras': 'aljustrel', 'Estremoz': 'vendas-novas', 'Feira': 'pombal-1', 'Penafiel': 'projeto' };
  function fotoLoja(nome) {
    var a = D.AREA_INFO[nome].area, f = FOTO_PROPRIA[a], propria = !!f;
    if (!f) f = FOTO_OUTRA[a];
    if (!f) return null;
    if (Array.isArray(f)) f = f[/ (North|East)$/.test(nome) ? 0 : 1];
    return { src: 'assets/lojas/' + f + '.jpg?v=1', propria: propria };
  }
  function fotoUrl(src) { return new URL(src, location.href).href; }
  function fotoVar(src) { return '--foto:url(\'' + fotoUrl(src) + '\')'; }
  function avatar(nome) {
    var foto = COM_FOTO[nome] ? '<img src="' + fotoGestor(nome) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">' : '';
    return '<span class="av ' + avCls(nome) + (foto ? ' com-foto' : '') + '" aria-hidden="true">' + esc(nome === 'CX Team' ? 'CX' : iniciais(nome)) + foto + '</span>';
  }
  function estrelas(n) { return n ? '<span class="stars" aria-label="' + n + ' out of 5 stars">' + '★'.repeat(n) + '<s>' + '★'.repeat(5 - n) + '</s></span>' : ''; }
  function logoFonte(f) {
    return f.id === 'redes' ? '<span class="src-pair"><img class="src-logo" src="' + LOGO.Facebook + '" alt=""><img class="src-logo" src="' + LOGO.Instagram + '" alt=""></span>' : '<img class="src-logo" src="' + f.logo + '" alt="">';
  }
  function slug(area) { return encodeURIComponent(area); }
  var LINGUA = { pt: 'Portuguese', en: 'English', es: 'Spanish', fr: 'French', de: 'German' };
  function mk(nome) { var pal = nome.split(' ').filter(function (w) { return w.length > 2; }); return (pal.length > 1 ? pal[0][0] + pal[pal.length - 1][0] : nome.slice(0, 2)).toUpperCase(); }
  // Empty state: what happened, what to do, and a button that does it
  function vazio(titulo, texto, botao) {
    return '<div class="empty"><span class="empty-ic">' + ic('lupa') + '</span><h3>' + titulo + '</h3><p>' + texto + '</p>' + (botao ? '<button type="button" class="btn btn-outline" data-limpar>' + botao + '</button>' : '') + '</div>';
  }
  // Marco quilométrico como o da estrada: autoestrada em cima (azul), km em baixo (branco)
  function marco(info, grande) {
    var km = String(info.km).replace(/^km\s*/, '');
    return '<span class="marco' + (grande ? ' lg' : '') + '" role="img" aria-label="Motorway ' + info.via + ', km ' + km + '" title="' + info.via + ', km ' + km + '"><b>' + info.via + '</b><span>' + km + '</span></span>';
  }
  function semAcentos(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function nEstrelas(n) { return n === 1 ? '1 star' : n + ' stars'; }

  // ---------- transições ----------
  var REDUZ = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function entrar(el) {
    clearTimeout(el._sai);
    if (!el.hidden && el.classList.contains('is-in')) return;
    el.hidden = false;
    void el.offsetWidth; // força o estado inicial antes de animar
    el.classList.add('is-in');
  }
  function sair(el, ms) {
    el.classList.remove('is-in');
    clearTimeout(el._sai);
    el._sai = setTimeout(function () { if (!el.classList.contains('is-in')) el.hidden = true; }, REDUZ ? 0 : (ms || 320));
  }
  // Barras e anéis crescem a partir de zero depois de desenhados
  function crescer(root) {
    var els = $$('[data-w], [data-dash], [data-h], [data-flex]', root || document);
    if (!els.length) return;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        els.forEach(function (e) {
          if (e.dataset.w) e.style.width = e.dataset.w;
          if (e.dataset.h) e.style.height = e.dataset.h;
          if (e.dataset.flex) e.style.flex = '0 0 ' + e.dataset.flex + '%';
          if (e.dataset.dash) e.setAttribute('stroke-dasharray', e.dataset.dash);
        });
      });
    });
  }

  // ---------- estado ----------
  var st = {
    periodo: 3, area: '', datas: { de: '2026-11-23', ate: '2026-11-29' },
    casos: { q: '', estrelas: '', lingua: '', tema: '', foco: '', agrupar: 'estado' },
    abertos: {}, mostrar: {}, voz: 0, drawer: null, actTipo: '', alertTipo: '', original: false,
    areasF: { q: '', via: '', servico: '', abertos: '', ordem: 'rating' },
  };
  var alterado = {};      // id -> estado escolhido nesta sessão
  var respondidoAgora = {};

  function estadoDe(x) { return alterado[x.id] || x.estado; }
  function porTratar(x) { var e = estadoDe(x); return e === 'New' || e === 'In review'; }
  function isResp(x) { return x.respondido || !!respondidoAgora[x.id]; }
  function isNeg(x) { return x.sentimento === 'negative'; }

  // Period window. Months drive the monthly charts; day numbers (d0..d1, previous p0..p1) drive every count,
  // so a custom date range ('Custom dates', st.periodo = DATAS) works to the day.
  var DATAS = 0, DATA_MIN = '2023-12-01', DATA_MAX = '2026-11-30';
  function lerData(t) { var a = String(t).split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function isoData(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function mesIdx(d) { return (d.getFullYear() - 2024) * 12 + d.getMonth() - 11; }
  function janela() {
    if (st.periodo === DATAS) {
      var a = lerData(st.datas.de), b = lerData(st.datas.ate), d0 = diaN(a), d1 = diaN(b), n = d1 - d0 + 1;
      var de = mesIdx(a), ate2 = mesIdx(b), nm = ate2 - de + 1;
      return { desde: de, ate: ate2, pDesde: de - nm, pAte: de - 1, d0: d0, d1: d1, p0: d0 - n, p1: d0 - 1, n: n, datas: true };
    }
    var ate = 23, desde = 24 - st.periodo, ini = mesDe(desde), fim = mesDe(ate + 1);
    var z0 = diaN(ini), z1 = diaN(fim) - 1, zp = diaN(mesDe(desde - st.periodo));
    return { desde: desde, ate: ate, pDesde: desde - st.periodo, pAte: desde - 1, d0: z0, d1: z1, p0: zp, p1: z0 - 1 };
  }
  function semComparacao(j) { return st.periodo === SEM_COMP || (!!j.datas && j.p0 < diaN(lerData(DATA_MIN))); }
  function diaTxt(d, ano) { return d.getDate() + ' ' + MES[d.getMonth()] + (ano ? ' ' + d.getFullYear() : ''); }
  function periodoTxt(j) {
    if (j.datas) {
      var a = lerData(st.datas.de), b = lerData(st.datas.ate);
      return j.n === 1 ? diaTxt(a, true) : diaTxt(a, a.getFullYear() !== b.getFullYear()) + '–' + diaTxt(b, true);
    }
    return st.periodo === 1 ? 'November 2026' : mesTxt(j.desde, mesDe(j.desde).getFullYear() !== mesDe(j.ate).getFullYear()) + '–' + mesTxt(j.ate, true);
  }
  function diaDe(x) { if (x._d == null) x._d = diaN(dataDe(x)); return x._d; }
  function filtrar(d0, d1, area) {
    area = area === undefined ? st.area : area;
    return D.MENCOES.filter(function (x) { var d = diaDe(x); return d >= d0 && d <= d1 && (!area || x.area === area); });
  }
  function areaTxt() { return st.area ? st.area : 'All 35 stores'; }
  var SEM_COMP = 36; // 'Last 3 years' is the whole history, so there is nothing to compare with

  function indicadores(rows) {
    var g = rows.filter(function (x) { return x.fonte === 'google'; });
    var pedem = rows.filter(function (x) { return x.sentimento !== 'positive'; });
    var resp = pedem.filter(isResp);
    var comTempo = resp.filter(function (x) { return x.respondido; });
    return {
      total: rows.length,
      neg: rows.filter(isNeg).length,
      rating: media(g, function (x) { return x.estrelas; }),
      nReviews: g.length,
      taxa: pedem.length ? resp.length / pedem.length * 100 : null,
      tempo: media(comTempo, function (x) { return x.horas; }),
      abertos: rows.filter(porTratar).length,
    };
  }

  // Variação entre dois valores. bomSobe: true se subir é bom; null se for neutro.
  function delta(a, b, bomSobe, tipo) {
    if (semComparacao(janela()) || a == null || b == null || (tipo === 'rel' && b === 0)) return { cls: 'flat', txt: 'no comparison', v: 0 };
    var v = tipo === 'rel' ? (a - b) / b * 100 : a - b;
    var lim = tipo === 'dec' ? 0.05 : 0.5;
    if (Math.abs(v) < lim) return { cls: 'flat', txt: 'no change', v: 0 };
    var sobe = v > 0;
    var txt = tipo === 'rel' ? nf(Math.abs(v)) + '%' : tipo === 'pp' ? nf(Math.abs(v)) + ' pp' : tipo === 'h' ? nf(Math.abs(v)) + ' h' : tipo === 'dec' ? nf(Math.abs(v), 1) : nf(Math.abs(v));
    return { cls: bomSobe == null ? 'flat' : sobe === bomSobe ? 'good' : 'bad', txt: (sobe ? '↑ ' : '↓ ') + txt, v: v };
  }

  // ---------- gráficos ----------
  var charts = [];
  function chart(el, opt) {
    if (!el) return null;
    if (!window.echarts) { el.innerHTML = '<div class="chart-off">' + ic('nuvem') + '<b>Chart unavailable</b><span>The chart library needs an internet connection. The numbers on this page are still correct.</span></div>'; return null; }
    var c = echarts.init(el, null, { renderer: 'svg' });
    c.setOption(Object.assign({ animationDuration: REDUZ ? 0 : 700, animationEasing: 'cubicOut', animationDurationUpdate: REDUZ ? 0 : 400, textStyle: { fontFamily: 'Noto Sans, system-ui, sans-serif' } }, opt));
    charts.push(c);
    return c;
  }
  var EIXO = { axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: '#8F8D8A', fontSize: 12 } };
  var GRELHA = { splitLine: { lineStyle: { color: '#F1EFEB' } } };
  // Tooltips as small white cards, like the rest of the interface
  var TOOLTIP = { backgroundColor: '#FFFFFF', borderColor: '#E6E3DE', borderWidth: 1, padding: [8, 12], textStyle: { color: '#1E1E1E', fontSize: 13, fontFamily: 'Noto Sans, system-ui, sans-serif' }, extraCssText: 'border-radius:12px;box-shadow:0 10px 28px -6px rgba(20,18,16,.18)' };
  function meses12() { var a = []; for (var m = 12; m <= 23; m++) a.push(m); return a; }

  // ---------- alerts: what the nightly job sends ----------
  // 1–2 star review: email to the store manager and a Teams message to Operations, the morning after it is collected.
  // Rating drop: average of the last 30 days at least 0.4 below the 90 days before, with 8 or more reviews in each
  // (fewer reviews make the average too jumpy and the alert too noisy).
  var DIA = 864e5;
  function diaN(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA); }
  function mediaEstrelas(rs) { return media(rs, function (x) { return x.estrelas; }); }
  var ALERTAS = (function () {
    // Whole days, so the windows do not move with the time zone or the change to winter time
    var lista = [], hoje = diaN(HOJE);
    D.MENCOES.forEach(function (x) {
      var dx = diaN(dataDe(x)) + 1; // collected at 02:00 the next night
      var quando = new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() - (hoje - dx));
      if (x.estrelas <= 2 && dx >= hoje - 30 && dx <= hoje) lista.push({ id: 'AL-' + x.id.slice(3), tipo: 'low', data: quando, loja: x.area, x: x });
    });
    D.AREAS.forEach(function (a) {
      var rs = D.MENCOES.filter(function (x) { return x.area === a; });
      for (var k = 28; k >= 0; k -= 7) {
        var fim = hoje - k;
        var r30 = rs.filter(function (x) { var d = diaN(dataDe(x)); return d < fim && d >= fim - 30; });
        var r90 = rs.filter(function (x) { var d = diaN(dataDe(x)); return d < fim - 30 && d >= fim - 120; });
        if (r30.length < 8 || r90.length < 8) continue;
        var m30 = mediaEstrelas(r30), m90 = mediaEstrelas(r90);
        if (m90 - m30 >= 0.4) { lista.push({ id: 'AL-D' + D.AREAS.indexOf(a), tipo: 'drop', data: new Date(HOJE.getFullYear(), HOJE.getMonth(), HOJE.getDate() - k), loja: a, de: m90, para: m30, n: r30.length }); break; }
      }
    });
    return lista.sort(function (p, q) { return q.data - p.data || (q.tipo === 'drop') - (p.tipo === 'drop'); });
  })();
  function diasDesde(d) { return Math.max(0, Math.round((HOJE - d) / DIA)); }
  function quandoData(d) { var n = diasDesde(d); return n === 0 ? 'today' : n === 1 ? 'yesterday' : n + ' days ago'; }
  function destinatarios(al) {
    return al.tipo === 'low' ? [D.AREA_INFO[al.loja].gestor + ' by email', 'Operations on Teams'] : ['Operations on Teams', 'Management on Teams'];
  }
  function estadoAlerta(al) {
    if (al.tipo === 'drop') return { t: 'Sent', cls: 'dashed' };
    if (isResp(al.x)) return { t: 'Replied', cls: 'ok' };
    if (estadoDe(al.x) === 'Closed') return { t: 'Closed', cls: '' };
    return { t: 'Waiting for reply', cls: 'warn' };
  }

  // ---------- team profiles (Microsoft login decides the team; here it can be switched to preview each one) ----------
  var EQUIPAS = [
    { id: 'Customer', av: 'CX', desc: 'Customer care', ordem: ['baixas', 'alertas', 'volume', 'rating', 'voz', 'lojas', 'respostas', 'temas', 'sinal'] },
    { id: 'Operations', av: 'OP', desc: 'Store operations', ordem: ['alertas', 'baixas', 'rating', 'volume', 'lojas', 'respostas', 'temas', 'sinal', 'voz'] },
    { id: 'Marketing', av: 'MK', desc: 'Brand and reputation', ordem: ['rating', 'volume', 'baixas', 'alertas', 'voz', 'lojas', 'respostas', 'temas', 'sinal'] },
    { id: 'Management', av: 'MG', desc: 'Leadership', ordem: ['rating', 'baixas', 'volume', 'alertas', 'sinal', 'lojas', 'respostas', 'temas', 'voz'] },
  ];
  var CHAVE_EQUIPA = 'colibri.team';
  function equipa() {
    var id = st.equipa;
    if (!id) { try { id = localStorage.getItem(CHAVE_EQUIPA); } catch (e) { id = null; } }
    return EQUIPAS.filter(function (e) { return e.id === id; })[0] || EQUIPAS[0];
  }
  function desenharEquipa() {
    var e = equipa(), el = $('me-foot');
    el.innerHTML = '<div class="me"><span class="av av-3" aria-hidden="true">' + e.av + '</span><div><b>' + e.id + ' team</b><span>Signed in with Microsoft</span></div></div>' +
      '<div class="me-team"><label for="me-equipa">View as</label><select class="select mini" id="me-equipa">' + EQUIPAS.map(function (x) { return '<option value="' + x.id + '"' + (x.id === e.id ? ' selected' : '') + '>' + x.id + '</option>'; }).join('') + '</select></div>';
    melhorarSelects(el);
    $('me-equipa').onchange = function (ev) {
      st.equipa = ev.target.value;
      try { localStorage.setItem(CHAVE_EQUIPA, st.equipa); } catch (err) { /* ignora */ }
      desenharEquipa(); render();
      toast('Showing the ' + st.equipa + ' team view.');
    };
  }

  // ---------- navegação ----------
  var ANTIGAS = { cases: 'reviews', areas: 'stores' }; // links from earlier versions keep working
  function rota() {
    var h = location.hash.replace(/^#\/?/, '');
    var partes = h.split('/');
    var p = ANTIGAS[partes[0]] || partes[0] || 'overview';
    return { p: p, arg: partes[1] ? decodeURIComponent(partes[1]) : null };
  }
  function irCasos(filtros) {
    st.casos = Object.assign({ q: '', estrelas: '', lingua: '', tema: '', foco: '', agrupar: st.casos.agrupar }, filtros || {});
    if (location.hash === '#/reviews') render(); else location.hash = '#/reviews';
  }
  function irArea(nome) { location.hash = '#/stores/' + slug(nome); }

  var ultimaRota = null, deLoja = null;

  // Store to store on the map: the map stays, the highlight slides along the motorway to the new store,
  // and the figures on the right count to their new values (Web Animations, so it ignores the page's no-animation class)
  function fotoTroca() {
    var m = $('scd-mapa'); if (!m) return null;
    var pin = m.querySelector('.pin.atual');
    return {
      loja: m.dataset.loja, W: m.clientWidth, H: m.clientHeight,
      pin: pin ? [+pin.getAttribute('cx'), +pin.getAttribute('cy')] : null,
      nums: $$('.scd-score b, .scd-facts b').map(function (b) { return b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.nodeValue : null; }),
      bars: $$('.scd-dist .bar i').map(function (i) { return i.style.width; })
    };
  }
  function animarTroca(a) {
    var m = $('scd-mapa'); if (!a || !m || !window.requestAnimationFrame) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var DUR = 520, ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var velho = D.AREA_INFO[a.loja], novo = D.AREA_INFO[m.dataset.loja];
    var linha = m.querySelector('.vg-svg .casco'), halo = m.querySelector('.vg-svg .halo'), pin = m.querySelector('.vg-svg .pin.atual'), lbl = m.querySelector('.vg-lbl.atual');
    if (a.pin && velho && novo && velho.via === novo.via && a.W === m.clientWidth && a.H === m.clientHeight && linha && pin && linha.getPointAtLength) {
      var fim = [+pin.getAttribute('cx'), +pin.getAttribute('cy')], L = linha.getTotalLength();
      var perto = function (q) { var best = 0, bd = Infinity; for (var d = 0; d <= L; d += 1.5) { var pt_ = linha.getPointAtLength(d), e = (pt_.x - q[0]) * (pt_.x - q[0]) + (pt_.y - q[1]) * (pt_.y - q[1]); if (e < bd) { bd = e; best = d; } } return best; };
      var s0 = perto(a.pin), s1 = perto(fim), t0 = null;
      var por = function (x, y) { [halo, pin].forEach(function (c) { if (c) { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); } }); };
      if (lbl) lbl.style.opacity = '0';
      por(a.pin[0], a.pin[1]);
      var passo = function (ts) {
        if (t0 == null) t0 = ts;
        var k = Math.min(1, (ts - t0) / DUR), q = linha.getPointAtLength(s0 + (s1 - s0) * ease(k));
        if (k < 1) { por(q.x, q.y); requestAnimationFrame(passo); }
        else { por(fim[0], fim[1]); if (lbl) { lbl.style.opacity = ''; if (lbl.animate) lbl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); } }
      };
      requestAnimationFrame(passo);
    }
    // Figures count from the old value to the new one, keeping the new formatting
    var RX = /-?\d[\d,]*(\.\d+)?/;
    $$('.scd-score b, .scd-facts b').forEach(function (b, i) {
      var t = b.firstChild, velhoTxt = a.nums[i];
      if (!t || t.nodeType !== 3 || velhoTxt == null) return;
      var novoTxt = t.nodeValue, mn = novoTxt.match(RX), mv = velhoTxt.match(RX);
      if (!mn || !mv) return;
      var v1 = parseFloat(mn[0].replace(/,/g, '')), v0 = parseFloat(mv[0].replace(/,/g, '')), dec = mn[1] ? mn[1].length - 1 : 0, tt = null;
      if (v0 === v1) return;
      var conta = function (ts) {
        if (tt == null) tt = ts;
        var k = Math.min(1, (ts - tt) / DUR), v = v0 + (v1 - v0) * ease(k);
        t.nodeValue = k < 1 ? novoTxt.replace(RX, nf(v, dec)) : novoTxt;
        if (k < 1) requestAnimationFrame(conta);
      };
      requestAnimationFrame(conta);
    });
    $$('.scd-dist .bar i').forEach(function (i, n) { if (a.bars[n] != null && i.animate) i.animate([{ width: a.bars[n] }, { width: i.style.width }], { duration: DUR, easing: 'cubic-bezier(.65, 0, .35, 1)' }); });
    $$('.scd-title, .scd-comp, .profile').forEach(function (e) { if (e.animate) e.animate([{ opacity: 0, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); });
  }
  function render() {
    var r = rota();
    var chave = r.p + '/' + (r.arg || '');
    // Moving from one store to another (e.g. from the map) swaps the content in place: no fade, no scroll jump
    var trocaLoja = r.p === 'stores' && !!r.arg && !!ultimaRota && /^stores\/./.test(ultimaRota) && chave !== ultimaRota;
    // Reviews opened from a store page keep that store in the breadcrumb
    if (r.p === 'reviews') { if (ultimaRota && /^stores\/./.test(ultimaRota)) deLoja = ultimaRota.slice(7); } else deLoja = null;
    charts.forEach(function (c) { c.dispose(); }); charts = [];
    fecharMenu();

    var navId = r.p;
    $$('.nav a').forEach(function (a) { if (a.dataset.route === navId) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var abertos = D.MENCOES.filter(porTratar).length;
    $('nav-count').textContent = abertos ? nf(abertos) : '';
    $('nav-count').hidden = !abertos;


    var pg = $('page'), migalhas;
    var antes = trocaLoja ? fotoTroca() : null;
    mapaTroca = trocaLoja;
    pg.classList.toggle('sem-anim', trocaLoja); if (trocaLoja) pg.classList.add('sem-trans');
    if (r.p === 'reviews') { pg.innerHTML = pgCasos(); migalhas = deLoja && st.area === deLoja ? [['Stores', '#/stores'], [deLoja, '#/stores/' + slug(deLoja)], ['Reviews']] : [['Reviews']]; ligarCasos(); }
    else if (r.p === 'alerts') { pg.innerHTML = pgAlertas(); migalhas = [['Alerts']]; ligarAlertas(); }
    else if (r.p === 'stores' && r.arg) { pg.innerHTML = pgArea(r.arg); migalhas = [['Stores', '#/stores'], [r.arg]]; ligarArea(r.arg); }
    else if (r.p === 'stores') { pg.innerHTML = pgAreas(); migalhas = [['Stores']]; ligarAreas(); }
    else if (r.p === 'sources') { pg.innerHTML = pgFontes(); migalhas = [['Sources']]; ligarFontes(); }
    else { pg.innerHTML = pgVisao(); migalhas = [['Overview']]; ligarVisao(); }
    ligarFiltros();
    melhorarSelects(pg);

    $('crumbs').innerHTML = '<a href="#/overview">Google reviews</a>' + migalhas.map(function (m, i) {
      return '<span class="sep" aria-hidden="true">/</span>' + (m[1] ? '<a href="' + m[1] + '">' + esc(m[0]) + '</a>' : '<span aria-current="page">' + esc(m[0]) + '</span>');
    }).join('');
    document.title = migalhas[migalhas.length - 1][0] + ' · Colibri · Google reviews';

    if (trocaLoja) {
      ultimaRota = chave; pg.classList.remove('enter');
      crescer(pg);
      animarTroca(antes);
      setTimeout(function () { pg.classList.remove('sem-trans'); }, 150);
    } else {
      if (chave !== ultimaRota) {
        window.scrollTo(0, 0); ultimaRota = chave;
        pg.classList.remove('enter'); void pg.offsetWidth; pg.classList.add('enter');
      }
      crescer(pg);
    }
    if (st.drawer) desenharGaveta();
  }

  // ======================================================================
  // VISÃO GERAL
  // ======================================================================
  var sinalAtual = null, outrosSinais = [], vozes = [];

  // Filtros no cabeçalho de cada página (pílulas)
  function filtros(o) {
    o = o || {};
    var per = [[1, 'Last month'], [3, 'Last 3 months'], [6, 'Last 6 months'], [12, 'Last 12 months'], [SEM_COMP, 'Last 3 years'], [DATAS, 'Custom dates']];
    return '<div class="head-actions">' +
      '<label class="sr" for="pf-periodo">Period</label><select class="select pill" id="pf-periodo" data-padrao="3">' + per.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === st.periodo ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>' +
      (st.periodo === DATAS ? '<span class="datas' + (datasEntrar ? ' entrar' : '') + '" role="group" aria-label="Custom dates"><label class="sr" for="pf-de">From</label><input type="date" class="input pill" id="pf-de" min="' + DATA_MIN + '" max="' + DATA_MAX + '" value="' + st.datas.de + '"><span class="datas-sep" aria-hidden="true">–</span><label class="sr" for="pf-ate">To</label><input type="date" class="input pill" id="pf-ate" min="' + DATA_MIN + '" max="' + DATA_MAX + '" value="' + st.datas.ate + '"></span>' : '') +
      (o.area ? '<label class="sr" for="pf-area">Store</label><select class="select pill" id="pf-area" data-busca="Search store"><option value="">All stores</option>' + D.AREAS.map(function (a) { return '<option' + (a === st.area ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') + '</select>' : '') +
      (o.exportar || o.organizar ? '<span class="head-sep" aria-hidden="true"></span>' : '') +
      (o.exportar ? '<button type="button" class="btn btn-dark pill" id="pf-exportar">' + ic('exportar') + 'Export to PowerPoint</button>' : '') +
      (o.organizar ? '<button type="button" class="icon-btn round' + (st.editar ? ' on' : '') + '" id="pf-organizar" aria-pressed="' + !!st.editar + '" aria-label="Arrange blocks" data-tip="Arrange blocks">' + ic('grelha') + '</button>' : '') +
      '</div>';
  }
  var datasEntrar = false; // the date fields slide in only right after "Custom dates" is picked
  function ligarFiltros() {
    datasEntrar = false;
    var ds = document.querySelector('.datas.entrar');
    if (ds) ds.addEventListener('animationend', function () { ds.classList.remove('entrar'); }, { once: true });
    if ($('pf-periodo')) $('pf-periodo').onchange = function (e) {
      var v = +e.target.value, aberto = document.querySelector('.datas');
      function ir() { st.periodo = v; st.voz = 0; datasEntrar = v === DATAS; render(); }
      // Leaving "Custom dates": the fields slide out first, then the page updates
      if (aberto && v !== DATAS && !REDUZ) { aberto.classList.remove('entrar'); aberto.classList.add('sair'); setTimeout(ir, 200); }
      else ir();
    };
    function data(id, campo) {
      if (!$(id)) return;
      $(id).onchange = function (e) {
        var v = e.target.value;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { e.target.value = st.datas[campo]; return; }
        if (v < DATA_MIN) v = DATA_MIN; if (v > DATA_MAX) v = DATA_MAX;
        st.datas[campo] = v;
        // A single day is From = To; if the range is turned around, move the other end with it
        if (st.datas.de > st.datas.ate) { if (campo === 'de') st.datas.ate = v; else st.datas.de = v; }
        st.voz = 0; render();
      };
    }
    data('pf-de', 'de'); data('pf-ate', 'ate');
    // Clicking anywhere on a date field opens the calendar, not only the icon
    $$('.datas input[type="date"]').forEach(function (i) {
      i.addEventListener('click', function () { try { if (i.showPicker) i.showPicker(); } catch (e) { /* not allowed here; typing still works */ } });
    });
    if ($('pf-area')) $('pf-area').onchange = function (e) { st.area = e.target.value; st.voz = 0; render(); };
    if ($('pf-exportar')) $('pf-exportar').onclick = exportarPptx;
  }
  // Variation pill: green when it is good news, red when it is bad, grey when neutral
  // Change next to a number: a small arrow and value tucked into the number's top-right corner.
  // Green when it is good news, red when it is bad, grey when it is neither.
  function pilula(d) {
    if (d.txt === 'no comparison') return '';
    if (d.txt === 'no change') return '<sup class="tick flat">= 0</sup>';
    var cls = d.cls === 'good' ? 'good' : d.cls === 'bad' ? 'bad' : 'neutral';
    var sobe = d.txt.indexOf('↑') === 0;
    return '<sup class="tick ' + cls + ' tnum"><span aria-hidden="true">' + (sobe ? '↑' : '↓') + '</span><span class="sr">' + (sobe ? 'up ' : 'down ') + '</span>' + esc(d.txt.replace(/^[↑↓]\s*/, '')) + '</sup>';
  }

  function pgVisao() {
    var j = janela(), semComp = semComparacao(j);
    var rows = filtrar(j.d0, j.d1), prev = filtrar(j.p0, j.p1);
    var k = indicadores(rows), kp = indicadores(prev);
    var neg = rows.filter(isNeg), negPrev = prev.filter(isNeg);
    var antTxt = j.datas ? (j.n === 1 ? 'the day before' : 'in the previous ' + j.n + ' days') : st.periodo === 1 ? 'in October' : 'in ' + mesTxt(j.pDesde) + '–' + mesTxt(j.pAte);
    function antes(v) { return semComp ? 'History starts in December 2023' : v + ' ' + antTxt; }
    var eq = equipa();

    // Opening band: a service area photo behind the headline numbers
    var capa = 'assets/lojas/capa-overview.jpg?v=1'; // wide, high-resolution image made for this band
    var h = '<div class="page-head hero cover" style="' + fotoVar(capa) + '"><div class="cover-txt"><h1>Overview</h1><p class="meta">' + esc(areaTxt()) + ' · ' + periodoTxt(j) + ' · ' + eq.id + ' view</p>' +
      '<ul class="cover-facts"><li><b>' + (k.rating == null ? '–' : nf(k.rating, 1)) + '<i aria-hidden="true">★</i></b><span>Google rating</span></li><li><b>' + nf(k.total) + '</b><span>reviews</span></li><li><b>' + nf(k.neg) + '</b><span>with 1–2 stars</span></li><li><b>' + nf(k.abertos) + '</b><span>to handle</span></li></ul></div>' +
      filtros({ area: true, exportar: true, organizar: true }) + '</div>';

    // ---- Row 1: numbers with a small chart, and the latest alerts
    var meses = meses12();
    var porMes = meses.map(function (m) { return D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && (!st.area || x.area === st.area); }).length; });
    var maxM = Math.max.apply(null, [1].concat(porMes));
    // Monthly totals are discrete counts, so columns (not a line). The selected period is the dark part.
    var barras = '<div class="mini-bars" role="img" aria-label="1–2 star reviews per month: ' + meses.map(function (m, i) { return mesTxt(m, true) + ' ' + porMes[i]; }).join(', ') + '">' + meses.map(function (m, i) {
      return '<div class="mb" data-tip="' + mesTxt(m, true) + ' · ' + porMes[i] + '"><span class="b' + (m >= j.desde && m <= j.ate ? ' on' : '') + '" style="height:0" data-h="' + Math.max(4, porMes[i] / maxM * 100).toFixed(1) + '%"></span><span class="l">' + (i % 2 === 0 ? mesTxt(m) : '&nbsp;') + '</span></div>';
    }).join('') + '</div>';
    var W = {};
    snap = { j: j, k: k, kp: kp, antTxt: antTxt, semComp: semComp, meses: meses, porMes: porMes };
    W.baixas = '<article class="kpi"><h2>1–2 star reviews</h2><div class="kpi-num"><b>' + nf(k.neg) + '</b>' + pilula(delta(k.neg, kp.neg, false, 'rel')) + '</div><p class="kpi-sub tnum">' + antes(nf(kp.neg)) + '</p>' + barras + '</article>';

    // Reviews by number of stars: five ordered rows, so horizontal bars. Red marks the 1–2 stars that trigger an alert.
    var dist = [5, 4, 3, 2, 1].map(function (n) { return { n: n, c: rows.filter(function (x) { return x.estrelas === n; }).length }; });
    var tot = Math.max(1, k.total);
    W.volume = '<article class="kpi"><h2>Reviews</h2><div class="kpi-num"><b>' + nf(k.total) + '</b>' + pilula(delta(k.total, kp.total, null, 'rel')) + '</div><p class="kpi-sub tnum">' + antes(nf(kp.total)) + '</p>' +
      '<ul class="dist" aria-label="Reviews by stars">' + dist.map(function (d) {
        var p = d.c / tot * 100;
        return '<li' + (d.n <= 2 ? ' class="low"' : '') + '><span class="k tnum">' + d.n + '<i aria-hidden="true">★</i><span class="sr"> ' + (d.n === 1 ? 'star' : 'stars') + '</span></span><span class="track"><span class="fill" style="width:0" data-w="' + p.toFixed(1) + '%"></span></span><b class="tnum">' + nf(p) + '%</b></li>';
      }).join('') + '</ul></article>';

    W.rating = '<article class="kpi kpi-line"><h2>Google rating</h2><div class="kpi-num"><b>' + (k.rating == null ? '–' : nf(k.rating, 1)) + '</b>' + pilula(delta(k.rating, kp.rating, true, 'dec')) + '</div><p class="kpi-sub tnum">' + (semComp ? 'Average of ' + nf(k.nReviews) + ' reviews' : (kp.rating == null ? 'no comparison' : nf(kp.rating, 1) + ' ' + antTxt)) + '</p><div id="ch-rating" role="img" aria-label="Average Google rating by month, last 12 months"></div></article>';

    // One line under each number saying what drives it, so the card answers "why" before the chart
    function porque(itens) { itens = itens.filter(Boolean); return itens.length ? '<ul class="kpi-why">' + itens.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : ''; }
    function topo(lista, chave) { var c = {}; lista.forEach(function (x) { c[x[chave]] = (c[x[chave]] || 0) + 1; }); var m = Object.keys(c).sort(function (p, q) { return c[q] - c[p]; })[0]; return m ? { v: m, n: c[m] } : null; }
    var tTema = topo(neg, 'tema'), tLoja = st.area ? null : topo(neg, 'area');
    W.baixas = W.baixas.replace('</p>', '</p>' + porque([
      tTema && 'Most about <b>' + esc(tema(tTema.v).curto) + '</b> <span class="tnum">(' + tTema.n + ')</span>',
      tLoja && 'Most at <b>' + esc(tLoja.v) + '</b> <span class="tnum">(' + tLoja.n + ')</span>'
    ]));
    W.volume = W.volume.replace('</p>', '</p>' + porque([
      k.taxa != null && '<b class="tnum">' + nf(k.taxa) + '%</b> of the reviews that ask for one got a reply',
      k.tempo != null && 'First reply in <b class="tnum">' + nf(k.tempo) + ' h</b> on average'
    ]));
    var rl = st.area ? [] : D.AREAS.map(function (a) { var g = rows.filter(function (x) { return x.area === a && x.fonte === 'google'; }); return { a: a, r: g.length >= 5 ? mediaEstrelas(g) : null }; }).filter(function (x) { return x.r != null; }).sort(function (p, q) { return q.r - p.r; });
    W.rating = W.rating.replace('</p>', '</p>' + porque(rl.length > 1 ? [
      'Best: <b>' + esc(rl[0].a) + '</b> <span class="tnum">' + nf(rl[0].r, 1) + '★</span>',
      'Lowest: <b>' + esc(rl[rl.length - 1].a) + '</b> <span class="tnum">' + nf(rl[rl.length - 1].r, 1) + '★</span>'
    ] : []));
    snap.dist = dist;
    W.alertas = '<article class="kpi kpi-act"><div class="kpi-head"><h2>Alerts</h2><label class="sr" for="act-tipo">Alert type</label><select class="select mini" id="act-tipo">' +
      [['', 'All'], ['low', '1–2 stars'], ['drop', 'Rating drops']].map(function (o) { return '<option value="' + o[0] + '"' + (st.actTipo === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<ul class="act" id="act-list">' + listaAtividade() + '</ul><a class="link-u act-all" href="#/alerts">View all alerts</a></article>';

    // ---- Row 2: stores, replies chart, topics
    var porArea = D.AREAS.map(function (a) { return { a: a, n: neg.filter(function (x) { return x.area === a; }).length }; }).sort(function (p, q) { return q.n - p.n; });
    var totA = Math.max(1, soma(porArea, function (x) { return x.n; }));
    var colA = '<section class="col"><div class="col-head"><h2>Stores</h2><a class="link-u" href="#/stores">View all 35</a></div><ul class="dest">' + porArea.slice(0, 5).map(function (x) {
      var p = x.n / totA * 100;
      return '<li><button type="button" data-area="' + esc(x.a) + '">' + (fotoLoja(x.a) ? '<span class="mk mk-foto" style="background-image:url(\'' + fotoUrl(fotoLoja(x.a).src) + '\')" aria-hidden="true"></span>' : '<span class="mk">' + esc(mk(x.a)) + '</span>') + '<span class="t"><span class="row"><span>' + esc(x.a) + '</span><b class="tnum">' + nf(p) + '%<small> · ' + x.n + '</small></b></span><span class="bar"><span class="fill" style="width:0" data-w="' + p.toFixed(1) + '%"></span></span></span></button></li>';
    }).join('') + '</ul><p class="col-note">Share of all 1–2 star reviews</p></section>';

    snap.porArea = porArea;
    var colG = '<section class="col"><div class="col-head"><h2>Replies by month</h2><div class="legend"><span><i class="dot" style="background:#2E8B57"></i>Replied</span><span><i class="dot" style="background:#E5807A"></i>No reply</span></div></div><div class="chart-fill"><div id="ch-volume" role="img" aria-label="Reviews with 1 to 3 stars by month, replied and not replied"></div></div></section>';

    var temas = D.TEMAS.map(function (t) {
      var n = neg.filter(function (x) { return x.tema === t.nome; }).length;
      var np = negPrev.filter(function (x) { return x.tema === t.nome; }).length;
      var todas = rows.filter(function (x) { return x.tema === t.nome; });
      return { t: t, n: n, d: n - np, med: mediaEstrelas(todas) };
    }).filter(function (x) { return x.n > 0; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
    var colT = '<section class="col"><div class="col-head"><h2>Topics</h2><a class="link-u" href="#/reviews">View reviews</a></div><table class="tt"><thead><tr><th>Topic</th><th class="num" title="Driver NPS from the VoC survey">VoC NPS</th><th class="num">1–2★</th></tr></thead><tbody>' + temas.map(function (x) {
      var d = semComp ? (x.med == null ? '' : 'Avg ' + nf(x.med, 1) + ' ★') : x.d === 0 ? 'No change' : (x.d > 0 ? '↑ ' + x.d + ' more' : '↓ ' + Math.abs(x.d) + ' fewer');
      return '<tr data-tema="' + esc(x.t.nome) + '" tabindex="0"><td><span class="tt-name"><span class="ic-circle t-' + x.t.icone + '">' + ic(x.t.icone) + '</span><span><b>' + esc(x.t.curto) + '</b><span class="' + (semComp ? '' : x.d > 0 ? 'bad' : x.d < 0 ? 'good' : '') + '">' + d + '</span></span></span></td><td class="num">' + (x.t.nps == null ? '–' : x.t.nps) + '</td><td class="num strong">' + x.n + '</td></tr>';
    }).join('') + '</tbody></table><p class="col-note">Google reviews next to the VoC survey drivers</p></section>';
    W.lojas = colA; W.respostas = colG; W.temas = colT;
    snap.temas = temas;

    // ---- Row 3: what changed + latest reviews
    var combos = [];
    if (!semComp) D.AREAS.forEach(function (a) {
      if (st.area && a !== st.area) return;
      D.TEMAS.forEach(function (t) {
        var n = neg.filter(function (x) { return x.area === a && x.tema === t.nome; });
        var np = negPrev.filter(function (x) { return x.area === a && x.tema === t.nome; }).length;
        if (n.length >= 4 && n.length > np) combos.push({ a: a, t: t, n: n.length, np: np });
      });
    });
    combos.sort(function (x, y) { return (y.n - y.np) - (x.n - x.np) || y.n - x.n; });
    sinalAtual = combos[0] || null;

    outrosSinais = [];
    var semResp = rows.filter(function (x) { return isNeg(x) && !isResp(x) && porTratar(x) && diasAtras(x) > 3; });
    if (semResp.length) {
      outrosSinais.push({ html: '<b>' + nf(semResp.length) + (semResp.length === 1 ? ' low rating has' : ' low ratings have') + ' no reply</b> after more than 3 days. Google shows unanswered reviews to everyone who looks at the store.', acao: function () { irCasos({ foco: 'late' }); } });
    }
    var quedas = ALERTAS.filter(function (a) { return a.tipo === 'drop' && (!st.area || a.loja === st.area); });
    if (quedas.length) {
      var q0 = quedas.slice().sort(function (p, q) { return (q.de - q.para) - (p.de - p.para); })[0];
      outrosSinais.push({ html: '<b>The rating at ' + esc(q0.loja) + ' fell from ' + nf(q0.de, 1) + ' to ' + nf(q0.para, 1) + '</b> in the last 30 days.' + (quedas.length > 1 ? ' ' + (quedas.length - 1) + ' more ' + (quedas.length === 2 ? 'store' : 'stores') + ' had a drop alert.' : ''), acao: function () { irArea(q0.loja); } });
    }
    if (combos[1]) {
      var c2 = combos[1];
      outrosSinais.push({ html: '<b>' + esc(c2.t.curto) + ' at ' + esc(c2.a) + '</b> went from ' + c2.np + ' to ' + c2.n + ' low ratings.', acao: function () { st.area = c2.a; irCasos({ tema: c2.t.nome }); } });
    }
    var lista = '<ul class="more-signals">' + outrosSinais.map(function (s, i) { return '<li><button type="button" data-sinal="' + i + '"><span class="txt">' + s.html + '</span>' + ic('chevron') + '</button></li>'; }).join('') + '</ul>';

    var sig, frase = '';
    var lado = '<aside class="signal-side"><h4>Also this period</h4>' + (outrosSinais.length ? lista : '<p class="empty-line">Nothing else stood out.</p>') + '</aside>';
    if (sinalAtual) {
      var c = sinalAtual;
      var dRat = delta(mediaEstrelas(filtrar(j.d0, j.d1, c.a)), mediaEstrelas(filtrar(j.p0, j.p1, c.a)), true, 'dec');
      frase = '1–2 star reviews about ' + c.t.nome.toLowerCase() + ' at ' + c.a + ' went from ' + c.np + ' to ' + c.n + ' compared with the previous period' +
        (dRat.cls === 'bad' ? ', and the store\'s Google rating fell ' + nf(Math.abs(dRat.v), 1) + ' points.' : '.');
      sig = '<article class="panel signal" aria-labelledby="t-sinal"><div class="signal-main"><div class="signal-top"><p class="eyebrow">What changed</p><h3 id="t-sinal">' + esc(c.t.curto) + ' at ' + esc(c.a) + '</h3><p class="lead">' + esc(frase) + '</p></div>' +
        '<div class="signal-chart"><div id="ch-signal" role="img" aria-label="1–2 star reviews per month about ' + esc(c.t.nome.toLowerCase()) + ' at ' + esc(c.a) + ', compared with the store average"></div>' +
        '<div class="chip-row"><span class="float-chip">' + ic(c.t.icone) + esc(c.t.curto) + '<span class="pt-delta bad tnum">↑ ' + (c.n - c.np) + '</span></span>' +
        (dRat.cls !== 'flat' ? '<span class="float-chip"><img src="' + LOGO.Google + '" alt="">Store rating<span class="pt-delta ' + dRat.cls + ' tnum">' + dRat.txt + '</span></span>' : '') + '</div>' +
        '</div><div class="signal-foot"><span class="legend"><span><i style="background:#C2362E;height:3px"></i>' + esc(c.a) + '</span><span><i style="background:repeating-linear-gradient(90deg,#9A9895 0 4px,transparent 4px 7px);height:2px"></i>Store average</span></span>' +
        '<button type="button" class="link" id="btn-sinal">View the ' + c.n + ' reviews' + ic('seta') + '</button></div></div>' + lado + '</article>';
    } else {
      sig = '<article class="panel signal" aria-labelledby="t-sinal"><div class="signal-main"><div class="signal-top"><p class="eyebrow">What changed</p><h3 id="t-sinal">' + (semComp ? 'Pick a shorter period to compare' : 'No clear increase') + '</h3><p class="lead">' + (semComp ? 'The last 3 years are the whole history, so there is no earlier period to compare with.' : 'No store and topic combination rose clearly in this period.') + '</p></div></div>' + lado + '</article>';
    }

    // Latest reviews: the three most recent, any rating, shown in English with the original language noted
    var vistos = {};
    vozes = rows.slice().sort(function (a, b) { return dataDe(b) - dataDe(a) || (b.id > a.id ? 1 : -1); })
      .filter(function (x) { if (vistos[x.texto]) return false; vistos[x.texto] = 1; return true; }).slice(0, 3);
    var TAG = { negative: 'Low rating', neutral: 'Mixed', positive: 'Praise' };
    var vozHtml = '<section class="voices" aria-labelledby="t-voz"><div class="col-head"><h2 id="t-voz">Latest reviews</h2><a class="link-u" href="#/reviews">View all reviews</a></div>' +
      (vozes.length ? '<div class="voice-row">' + vozes.map(function (x) {
        var cls = x.sentimento === 'positive' ? '' : x.sentimento === 'neutral' ? ' neu' : ' neg';
        var fv = fotoLoja(x.area);
        return '<figure class="voice' + cls + (fv ? ' com-foto' : '') + '">' + (fv ? '<div class="voice-foto" style="' + fotoVar(fv.src) + '"><span class="tag">' + TAG[x.sentimento] + ' · ' + nEstrelas(x.estrelas) + '</span><span class="voice-loja">' + esc(x.area) + '</span></div>' : '<span class="tag">' + TAG[x.sentimento] + ' · ' + nEstrelas(x.estrelas) + '</span>') +
          '<blockquote>' + esc(x.texto) + '</blockquote>' +
          (x.original ? '<p class="tr-note">Translated from ' + LINGUA[x.lingua] + '</p>' : '') +
          '<figcaption class="who"><span class="src"><img src="' + LOGO.Google + '" alt=""></span><div><b>' + esc(x.area) + '</b><span>' + esc(x.autor) + ' · ' + esc(tema(x.tema).curto) + ' · ' + quando(x) + '</span></div>' +
          '<button type="button" class="link" data-abrir="' + x.id + '">Open' + ic('seta') + '</button></figcaption></figure>';
      }).join('') + '</div>' : '<p class="empty-line">No reviews in this period.</p>') + '</section>';
    snap.sinal = sinalAtual; snap.frase = frase; snap.outros = outrosSinais.map(function (o) { return o.html.replace(/<[^>]+>/g, ''); }); snap.vozes = vozes;
    W.sinal = sig; W.voz = vozHtml;
    h += '<div class="edit-bar" id="edit-hint" role="region" aria-label="Arrange blocks"' + (st.editar ? '' : ' hidden') + '>' + ic('grelha') + '<p><b>Arranging the overview.</b> Drag the blocks to change the order. It is saved in this browser for the ' + eq.id + ' team.</p>' +
      '<button type="button" class="btn btn-ghost" id="pf-repor">Reset order</button><button type="button" class="btn btn-dark" id="pf-feito">Done</button></div>' + quadro(W);
    return h;
  }

  // Alerts block: the three most recent alerts, optionally of one type
  // Latest alerts as a short feed: what happened (the customer's own words, or the rating change), where, when.
  // Each row is one button; the badge on the left says the kind of alert.
  var AL_CHEV = '<svg class="al-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>';
  function listaAtividade() {
    var recentes = ALERTAS.filter(function (a) { return (!st.actTipo || a.tipo === st.actTipo) && (!st.area || a.loja === st.area); }).slice(0, 3);
    if (!recentes.length) return '<li class="act-empty">No alerts of this type in the last 30 days.</li>';
    return recentes.map(function (a) {
      if (a.tipo === 'drop') return '<li class="al-item"><button type="button" class="al-row" data-loja="' + esc(a.loja) + '" aria-label="Rating drop at ' + esc(a.loja) + ', open the store">' +
        '<span class="al-sev queda" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7l6 6 4-4 6 6M20 10v5h-5"/></svg></span>' +
        '<span class="al-t"><span class="al-top"><b>' + esc(a.loja) + '</b></span>' +
        '<span class="al-q">Rating ' + nf(a.de, 1) + ' → <b>' + nf(a.para, 1) + '</b> in 30 days</span>' +
        '<span class="al-meta">Rating drop · ' + quandoData(a.data) + '</span></span>' + AL_CHEV + '</button></li>';
      return '<li class="al-item"><button type="button" class="al-row" data-abrir="' + a.x.id + '" aria-label="' + a.x.estrelas + ' star review at ' + esc(a.loja) + ', open it">' +
        '<span class="al-sev low" aria-hidden="true">' + a.x.estrelas + '<i>★</i></span>' +
        '<span class="al-t"><span class="al-top"><b>' + esc(a.loja) + '</b></span>' +
        '<span class="al-q">“' + esc(a.x.texto) + '”</span>' +
        '<span class="al-meta">' + esc(tema(a.x.tema).curto) + ' · ' + quandoData(a.data) + '</span></span>' + AL_CHEV + '</button></li>';
    }).join('');
  }

  function ligarVisao() {
    ligarQuadro();
    var j = janela();
    $$('.dest [data-area]').forEach(function (b) { b.onclick = function () { irArea(b.dataset.area); }; });
    if ($('act-list')) $('act-list').onclick = function (e) { var b = e.target.closest('[data-abrir]'), l = e.target.closest('[data-loja]'); if (b) abrirGaveta(b.dataset.abrir); else if (l) irArea(l.dataset.loja); };
    if ($('act-tipo')) $('act-tipo').onchange = function (e) { st.actTipo = e.target.value; var l = $('act-list'); l.innerHTML = listaAtividade(); l.classList.remove('swap'); void l.offsetWidth; l.classList.add('swap'); };
    $$('.tt tr[data-tema]').forEach(function (tr) {
      var go = function () { irCasos({ tema: tr.dataset.tema }); };
      tr.onclick = go; tr.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    });
    $$('[data-sinal]').forEach(function (b) { b.onclick = function () { outrosSinais[+b.dataset.sinal].acao(); }; });
    if ($('btn-sinal')) $('btn-sinal').onclick = function () { st.area = sinalAtual.a; irCasos({ tema: sinalAtual.t.nome }); };
    $$('.voices [data-abrir]').forEach(function (b) { b.onclick = function () { abrirGaveta(b.dataset.abrir); }; });

    var meses = meses12();
    // Rating: linha com área, sem eixos, ponto no último mês
    var serie = meses.map(function (m) {
      var g = D.MENCOES.filter(function (x) { return x.m === m && (!st.area || x.area === st.area); });
      return g.length ? +(soma(g, function (x) { return x.estrelas; }) / g.length).toFixed(2) : null;
    });
    var vals = serie.filter(function (v) { return v != null; });
    var ult = serie.length - 1; while (ult > 0 && serie[ult] == null) ult--;
    // An average rating is a level that moves over time: a line. The scale is labelled so small moves do not look dramatic.
    var yMin = vals.length ? Math.max(1, Math.floor((Math.min.apply(null, vals) - 0.3) * 2) / 2) : 1;
    var yMax = vals.length ? Math.min(5, Math.ceil((Math.max.apply(null, vals) + 0.3) * 2) / 2) : 5;
    snap.rating = serie;
    var iSel = meses.indexOf(j.desde);
    chart($('ch-rating'), {
      grid: { left: 24, right: 14, top: 12, bottom: 24 },
      tooltip: Object.assign({ trigger: 'axis', valueFormatter: function (v) { return v == null ? '–' : nf(v, 2) + ' out of 5'; } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: meses.map(function (m) { return mesTxt(m); }) }, EIXO, { axisLabel: { color: '#8F8D8A', fontSize: 12, interval: 2, margin: 8 } }),
      yAxis: { type: 'value', min: yMin, max: yMax, interval: 0.5, axisLabel: { color: '#8F8D8A', fontSize: 11, inside: false, margin: 4, formatter: function (v) { return nf(v, 1); } }, splitLine: { lineStyle: { color: '#ECE9E4' } } },
      series: [{
        type: 'line', smooth: 0.2, smoothMonotone: 'x', data: serie, symbol: 'none', connectNulls: true,
        markArea: iSel >= 0 ? { silent: true, itemStyle: { color: 'rgba(0,85,85,.06)' }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] } : undefined,
        lineStyle: { width: 2.5, color: '#005555' },
        areaStyle: window.echarts ? { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(0,85,85,.2)' }, { offset: 1, color: 'rgba(0,85,85,0)' }]) } : null,
        markPoint: { symbol: 'circle', symbolSize: 11, itemStyle: { color: '#005555', borderColor: '#FFFFFF', borderWidth: 2.5 }, label: { show: false }, data: [{ coord: [ult, serie[ult]] }] },
      }],
    });

    // Sinal: área × tema vs. média das áreas
    if (sinalAtual) {
      var c = sinalAtual;
      var sA = meses.map(function (m) { return D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && x.area === c.a && x.tema === c.t.nome; }).length; });
      var sM = meses.map(function (m) { return +(D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && x.tema === c.t.nome; }).length / D.AREAS.length).toFixed(1); });
      snap.sA = sA; snap.sM = sM;
      var iSel2 = meses.indexOf(j.desde);
      chart($('ch-signal'), {
        grid: { left: 30, right: 22, top: 48, bottom: 22 },
        tooltip: Object.assign({ trigger: 'axis' }, TOOLTIP),
        xAxis: Object.assign({ type: 'category', boundaryGap: false, data: meses.map(function (m) { return mesTxt(m); }) }, EIXO),
        yAxis: { type: 'value', min: 0, minInterval: 1, splitNumber: 3, axisLabel: { color: '#8F8D8A', fontSize: 11 }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
        series: [
          { name: 'Store average', type: 'line', smooth: 0.2, smoothMonotone: 'x', data: sM, symbol: 'none', lineStyle: { width: 1.5, type: [4, 3], color: '#9A9895' },
            markArea: iSel2 >= 0 ? { silent: true, itemStyle: { color: 'rgba(0,85,85,.06)' }, label: { show: true, position: 'insideTop', color: '#5E7F7F', fontSize: 11, formatter: 'Selected period' }, data: [[{ xAxis: iSel2 }, { xAxis: meses.length - 1 }]] } : undefined },
          { name: c.a, type: 'line', smooth: 0.2, smoothMonotone: 'x', data: sA, symbol: 'circle', symbolSize: 7, showSymbol: false, lineStyle: { width: 2.5, color: '#C2362E' }, itemStyle: { color: '#C2362E' },
            areaStyle: window.echarts ? { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(194,54,46,.10)' }, { offset: 1, color: 'rgba(194,54,46,0)' }]) } : null,
            markPoint: { symbol: 'circle', symbolSize: 10, itemStyle: { color: '#C2362E', borderColor: '#FFFFFF', borderWidth: 2 }, label: { show: false }, data: [{ coord: [meses.length - 1, sA[sA.length - 1]] }] } },
        ],
      });
    }

    // Replies by month: replied vs. not replied, for reviews with 1 to 3 stars (the ones that ask for a reply)
    var pedem = D.MENCOES.filter(function (x) { return x.m >= 12 && x.sentimento !== 'positive' && (!st.area || x.area === st.area); });
    var resp = meses.map(function (m) { return pedem.filter(function (x) { return x.m === m && isResp(x); }).length; });
    var sem = meses.map(function (m) { return pedem.filter(function (x) { return x.m === m && !isResp(x); }).length; });
    snap.resp = resp; snap.sem = sem;
    chart($('ch-volume'), {
      grid: { left: 6, right: 2, top: 12, bottom: 2, containLabel: true },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(30,30,30,.04)' } },
        formatter: function (ps) { var i = ps[0].dataIndex, t = resp[i] + sem[i]; return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[i], true) + '</div>' + ps.map(function (p) { return p.marker + p.seriesName + ' <b style="margin-left:6px">' + p.value + '</b>'; }).join('<br>') + (t ? '<div style="margin-top:4px;opacity:.85">Reply rate <b>' + nf(resp[i] / t * 100) + '%</b></div>' : ''); } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', data: meses.map(function (m) { return mesTxt(m); }) }, EIXO),
      yAxis: { type: 'value', splitNumber: 4, axisLabel: { color: '#8F8D8A', fontSize: 12 }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: [
        { name: 'Replied', type: 'bar', stack: 't', barWidth: '52%', data: resp, itemStyle: { color: '#2E8B57', borderRadius: [0, 0, 4, 4], borderColor: '#FFFFFF', borderWidth: 1 } },
        { name: 'No reply', type: 'bar', stack: 't', data: sem, itemStyle: { color: '#E5807A', borderRadius: [4, 4, 0, 0], borderColor: '#FFFFFF', borderWidth: 1 } },
      ],
    });
  }

  // ======================================================================
  // ORGANIZAR A VISÃO GERAL (arrastar blocos, como no ecrã do iPhone)
  // ======================================================================
  // Each team starts from its own order (see EQUIPAS) and can change it; the order is saved per team.
  var LARGURA = { baixas: 'w-kpi', volume: 'w-kpi', rating: 'w-kpi', alertas: 'w-kpi', lojas: 'w-areas', respostas: 'w-resp', temas: 'w-temas', sinal: 'w-full', voz: 'w-full' };
  var NOME_BLOCO = { baixas: '1–2 star reviews', volume: 'Reviews', rating: 'Google rating', alertas: 'Alerts', lojas: 'Stores', respostas: 'Replies by month', temas: 'Topics', sinal: 'What changed', voz: 'Latest reviews' };
  function ordemPadrao() { return equipa().ordem.slice(); }
  function chaveOrdem() { return 'colibri.overview.order.' + equipa().id; }
  function lerOrdem() {
    var padrao = ordemPadrao();
    try {
      var o = JSON.parse(localStorage.getItem(chaveOrdem()));
      if (Array.isArray(o) && o.length === padrao.length && padrao.every(function (k) { return o.indexOf(k) >= 0; })) return o;
    } catch (e) { /* sem acesso ao armazenamento: usa a ordem da equipa */ }
    return padrao;
  }
  function guardarOrdem(o) { try { localStorage.setItem(chaveOrdem(), JSON.stringify(o)); } catch (e) { /* ignora */ } }
  function quadro(W) {
    return '<div class="board' + (st.editar ? ' editing' : '') + '" id="board">' + lerOrdem().map(function (k, i) {
      return '<div class="w ' + LARGURA[k] + '" data-wid="' + k + '" style="--i:' + i + '" aria-label="' + NOME_BLOCO[k] + '">' + W[k] + '</div>';
    }).join('') + '</div>';
  }
  function aplicarEdicao() {
    var b = $('board'); if (!b) return;
    b.classList.toggle('editing', !!st.editar);
    var bt = $('pf-organizar');
    bt.classList.toggle('on', !!st.editar);
    bt.setAttribute('aria-pressed', String(!!st.editar));
    $('edit-hint').hidden = !st.editar;
  }
  function flip(b, mudar, fixo) {
    var els = $$('.w', b).filter(function (x) { return x !== fixo; });
    var antes = els.map(function (el) { return el.getBoundingClientRect(); });
    mudar();
    els.forEach(function (el, i) {
      el.style.transition = 'none'; el.style.transform = '';
      var n = el.getBoundingClientRect();
      var dx = antes[i].left - n.left, dy = antes[i].top - n.top;
      if (!dx && !dy) { el.style.transition = ''; return; }
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      void el.offsetWidth;
      el.style.transition = REDUZ ? 'none' : 'transform .34s cubic-bezier(.2, .8, .2, 1)';
      el.style.transform = '';
    });
  }
  var arrasto = null;
  function ligarQuadro() {
    var b = $('board'); if (!b) return;
    $('pf-organizar').onclick = function () { st.editar = !st.editar; aplicarEdicao(); if (st.editar) $('pf-feito').focus(); };
    $('pf-feito').onclick = function () { st.editar = false; aplicarEdicao(); $('pf-organizar').focus(); };
    $('pf-repor').onclick = function () {
      var porId = {}; $$('.w', b).forEach(function (el) { porId[el.dataset.wid] = el; });
      flip(b, function () { ordemPadrao().forEach(function (k) { b.appendChild(porId[k]); }); }, null);
      guardarOrdem(ordemPadrao());
      toast('Order reset to the ' + equipa().id + ' team default.');
      setTimeout(function () { charts.forEach(function (c) { c.resize(); }); }, 360);
    };
    b.addEventListener('pointerdown', function (e) {
      var w = e.target.closest('.w');
      if (!w || e.button > 0) return;
      if (!st.editar) {
        // Carregar sem soltar durante meio segundo entra no modo de organizar
        var sx = e.clientX, sy = e.clientY;
        var t = setTimeout(function () { st.editar = true; aplicarEdicao(); limpar(); }, 550);
        var mv = function (ev) { if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 8) limpar(); };
        var limpar = function () { clearTimeout(t); window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', limpar); window.removeEventListener('pointercancel', limpar); };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', limpar); window.addEventListener('pointercancel', limpar);
        return;
      }
      e.preventDefault();
      var r = w.getBoundingClientRect();
      arrasto = { b: b, w: w, ox: e.clientX - r.left, oy: e.clientY - r.top, x: e.clientX, y: e.clientY, ultimo: null };
      w.style.transition = 'none';
      w.classList.add('dragging');
      posicionar();
      window.addEventListener('pointermove', mover);
      window.addEventListener('pointerup', largar);
      window.addEventListener('pointercancel', largar);
    });
  }
  function posicionar() {
    var a = arrasto, br = a.b.getBoundingClientRect();
    var tx = a.x - a.ox - br.left - a.w.offsetLeft, ty = a.y - a.oy - br.top - a.w.offsetTop;
    a.w.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
  }
  function mover(e) {
    var a = arrasto; if (!a) return;
    a.x = e.clientX; a.y = e.clientY;
    posicionar();
    var br = a.b.getBoundingClientRect(), alvo = null;
    $$('.w', a.b).forEach(function (el) {
      if (el === a.w) return;
      var l = br.left + el.offsetLeft, t = br.top + el.offsetTop;
      if (a.x >= l && a.x <= l + el.offsetWidth && a.y >= t && a.y <= t + el.offsetHeight) alvo = el;
    });
    if (!alvo) { a.ultimo = null; return; }
    if (alvo === a.ultimo) return;
    a.ultimo = alvo;
    var irmaos = $$('.w', a.b);
    var depois = irmaos.indexOf(a.w) < irmaos.indexOf(alvo);
    flip(a.b, function () { a.b.insertBefore(a.w, depois ? alvo.nextSibling : alvo); }, a.w);
    posicionar();
  }
  function largar() {
    var a = arrasto; if (!a) return;
    arrasto = null;
    window.removeEventListener('pointermove', mover);
    window.removeEventListener('pointerup', largar);
    window.removeEventListener('pointercancel', largar);
    a.w.style.transition = REDUZ ? 'none' : 'transform .3s cubic-bezier(.2, .8, .2, 1)';
    a.w.style.transform = '';
    setTimeout(function () { a.w.classList.remove('dragging'); a.w.style.transition = ''; charts.forEach(function (c) { c.resize(); }); }, REDUZ ? 0 : 310);
    guardarOrdem($$('.w', a.b).map(function (el) { return el.dataset.wid; }));
  }

  // ======================================================================
  // CASOS
  // ======================================================================
  function pgCasos() {
    var j = janela();
    var base = filtrar(j.d0, j.d1);
    var abertos = base.filter(porTratar).length;
    var c = st.casos;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    var temasPresentes = D.TEMAS.filter(function (t) { return base.some(function (x) { return x.tema === t.nome; }); });
    return '<div class="page-head"><div><h1>Reviews</h1><p class="meta">' + esc(areaTxt()) + ' · ' + periodoTxt(j) + ' · <b class="tnum">' + nf(base.length) + '</b> Google reviews, <b class="tnum">' + nf(abertos) + '</b> to handle</p></div>' + filtros({ area: true }) + '</div>' +
      '<div class="todo-strip" id="todo-strip" role="group" aria-label="To handle"></div>' +
      '<div class="toolbar">' +
      '<div class="input-wrap">' + ic('lupa') + '<label class="sr" for="c-q">Search</label><input class="input" id="c-q" type="search" placeholder="Search text, ID, store or author" value="' + esc(c.q) + '" autocomplete="off"></div>' +
      '<label class="sr" for="c-estrelas">Rating</label><select class="select" id="c-estrelas">' + opt('', 'Any rating', c.estrelas) + opt('low', '1–2 stars', c.estrelas) + opt('3', '3 stars', c.estrelas) + opt('high', '4–5 stars', c.estrelas) + '</select>' +
      '<label class="sr" for="c-lingua">Language</label><select class="select" id="c-lingua">' + opt('', 'Any language', c.lingua) + D.LINGUAS.filter(function (l) { return D.MENCOES.some(function (x) { return x.lingua === l; }); }).map(function (l) { return opt(l, LINGUA[l], c.lingua); }).join('') + '</select>' +
      '<label class="sr" for="c-tema">Topic</label><select class="select" id="c-tema">' + opt('', 'All topics', c.tema) + temasPresentes.map(function (t) { return opt(t.nome, t.nome, c.tema); }).join('') + '</select>' +
      '<span class="spacer"></span>' +
      '<span class="inline">Group by <select class="select" id="c-agrupar" data-label="Group by">' + [['estado', 'Status'], ['area', 'Store'], ['estrelas', 'Rating'], ['tema', 'Topic']].map(function (o) { return opt(o[0], o[1], c.agrupar); }).join('') + '</select></span>' +
      '</div><section class="panel"><div class="tbl-wrap" id="casos-tabela"></div></section>';
  }

  // To handle: open reviews by status. Clicking a number filters the table; clicking it again clears it.
  var FOCOS = [
    { id: 'New', k: 'New', s: 'Not looked at yet', f: function (x) { return estadoDe(x) === 'New'; } },
    { id: 'In review', k: 'In review', s: 'Someone is on it', f: function (x) { return estadoDe(x) === 'In review'; } },
    { id: 'high', k: 'High severity', s: 'Open and high severity', f: function (x) { return porTratar(x) && x.gravidade === 'High'; }, bad: true },
    { id: 'late', k: 'No reply after 3 days', s: '1–2 stars, still open', f: function (x) { return isNeg(x) && porTratar(x) && !isResp(x) && diasAtras(x) > 3; }, bad: true },
  ];
  function desenharFaixa() {
    var el = $('todo-strip'); if (!el) return;
    var j = janela(), base = filtrar(j.d0, j.d1);
    el.innerHTML = '<p class="todo-title">To handle</p>' + FOCOS.map(function (o) {
      var n = base.filter(o.f).length, on = st.casos.foco === o.id;
      return '<button type="button" class="todo-stat' + (on ? ' on' : '') + (o.bad && n ? ' bad' : '') + '" data-foco="' + o.id + '" aria-pressed="' + on + '"><span class="k">' + o.k + '</span><b class="tnum">' + nf(n) + '</b><span class="s">' + o.s + '</span></button>';
    }).join('') + (st.casos.foco ? '<button type="button" class="link todo-clear" data-foco="">Show all reviews</button>' : '');
    $$('[data-foco]', el).forEach(function (b) {
      b.onclick = function () { var v = b.dataset.foco; st.casos.foco = st.casos.foco === v ? '' : v; desenharFaixa(); desenharTabela(); };
    });
  }

  function casosFiltrados() {
    var j = janela(), c = st.casos, q = norm(c.q.trim());
    var foco = FOCOS.filter(function (o) { return o.id === c.foco; })[0];
    var EST = { low: function (n) { return n <= 2; }, '3': function (n) { return n === 3; }, high: function (n) { return n >= 4; } };
    return filtrar(j.d0, j.d1).filter(function (x) {
      return (!foco || foco.f(x)) && (!c.estrelas || EST[c.estrelas](x.estrelas)) && (!c.lingua || x.lingua === c.lingua) && (!c.tema || x.tema === c.tema) &&
        (!q || norm(x.texto + ' ' + (x.original || '') + ' ' + x.id + ' ' + x.area + ' ' + x.tema + ' ' + x.responsavel + ' ' + x.autor).indexOf(q) >= 0);
    });
  }

  function grupos(lista) {
    var a = st.casos.agrupar;
    if (a === 'estado') return ESTADOS.map(function (e) { return { id: e.id, nome: e.id, cor: e.cor, itens: lista.filter(function (x) { return estadoDe(x) === e.id; }) }; });
    if (a === 'estrelas') return [1, 2, 3, 4, 5].map(function (n) { return { id: String(n), nome: nEstrelas(n), cor: n <= 2 ? '#B3261E' : n === 3 ? '#A3A19D' : '#005555', itens: lista.filter(function (x) { return x.estrelas === n; }) }; });
    if (a === 'area') return D.AREAS.map(function (ar) { return { id: ar, nome: ar, cor: '#005555', itens: lista.filter(function (x) { return x.area === ar; }) }; })
      .sort(function (p, q) { return q.itens.length - p.itens.length; });
    return D.TEMAS.map(function (t) { return { id: t.nome, nome: t.nome, cor: '#005555', itens: lista.filter(function (x) { return x.tema === t.nome; }) }; })
      .sort(function (p, q) { return q.itens.length - p.itens.length; });
  }

  // Expand or collapse a group's rows: each row grows from zero height (or shrinks to zero),
  // pushing the rows below, instead of fading in. Content is wrapped for the duration and unwrapped after.
  function expandirLinhas(trs, abrir, fim) {
    if (REDUZ || !trs.length || !Element.prototype.animate) { if (fim) fim(); return; }
    var EASE = 'cubic-bezier(.2, .8, .2, 1)', anims = [], caixas = [];
    trs.forEach(function (tr, i) {
      var atraso = abrir ? Math.min(i, 12) * 16 : 0, dur = abrir ? 280 : 220;
      Array.prototype.forEach.call(tr.children, function (td) {
        var cx = document.createElement('div'); cx.className = 'xp';
        while (td.firstChild) cx.appendChild(td.firstChild);
        td.appendChild(cx); caixas.push(cx);
        var cs = getComputedStyle(td), alto = cs.height, borda = cs.borderBottomColor, h = cx.offsetHeight + 'px';
        var tdK = [{ height: alto, borderBottomColor: borda }, { height: '0px', borderBottomColor: 'transparent' }];
        var cxK = [{ height: h }, { height: '0px' }];
        if (abrir) { tdK.reverse(); cxK.reverse(); }
        var o = { duration: dur, delay: atraso, easing: abrir ? EASE : 'cubic-bezier(.4, 0, .2, 1)', fill: abrir ? 'backwards' : 'forwards' };
        anims.push(td.animate(tdK, o), cx.animate(cxK, o));
      });
    });
    var feito = false;
    function acabar() {
      if (feito) return; feito = true;
      if (abrir) caixas.forEach(function (cx) { var td = cx.parentNode; if (!td) return; while (cx.firstChild) td.insertBefore(cx.firstChild, cx); td.removeChild(cx); });
      if (fim) fim();
    }
    Promise.all(anims.map(function (a) { return a.finished; })).then(acabar, acabar);
  }

  function desenharTabela() {
    var el = $('casos-tabela'); if (!el) return;
    var lista = casosFiltrados();
    if (!lista.length) {
      el.innerHTML = vazio('No reviews match these filters', 'Nothing ' + (st.area ? 'at ' + esc(st.area) : 'in the 35 stores') + ' for ' + periodoTxt(janela()) + ' with this search and these filters.', 'Clear filters');
      el.querySelector('[data-limpar]').onclick = function () { irCasos({}); };
      return;
    }
    var gs = grupos(lista).filter(function (g) { return g.itens.length; });
    var EST = {}; ESTADOS.forEach(function (e) { EST[e.id] = e; });
    var html = '<table class="tbl cases"><colgroup><col class="c-id"><col class="c-txt"><col class="c-src"><col class="c-area"><col class="c-tema"><col class="c-grav"><col class="c-est"><col class="c-resp"><col class="c-when"></colgroup>' +
      '<thead><tr><th>ID</th><th>Review</th><th>Rating</th><th>Store</th><th>Topic</th><th>Severity</th><th style="text-align:center">Status</th><th>Owner</th><th>Received</th></tr></thead><tbody>';
    gs.forEach(function (g) {
      var chave = st.casos.agrupar + ':' + g.id;
      var aberto = st.abertos[chave] != null ? st.abertos[chave] : !(st.casos.agrupar === 'estado' && g.id === 'Closed');
      var n = st.mostrar[chave] || 12;
      g.itens.sort(function (p, q) { return (porTratar(q) - porTratar(p)) || ORDEM_GRAV[p.gravidade] - ORDEM_GRAV[q.gravidade] || dataDe(q) - dataDe(p); });
      html += '<tr class="group-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" class="group-toggle" data-grupo="' + esc(chave) + '" aria-expanded="' + aberto + '">' + ic('baixo') + esc(g.nome) + '<span class="n tnum">' + g.itens.length + '</span></button></td></tr>';
      if (!aberto) return;
      g.itens.slice(0, n).forEach(function (x) {
        var e = EST[estadoDe(x)], t = tema(x.tema);
        var gcls = x.gravidade === 'High' ? 'alta' : x.gravidade === 'Medium' ? 'media' : '';
        html += '<tr class="row-link' + (st.drawer === x.id ? ' is-open' : '') + '" data-id="' + x.id + '" data-grupo-de="' + esc(chave) + '" tabindex="0" style="--g:' + g.cor + '">' +
          '<td class="id">' + x.id + '</td>' +
          '<td class="txt" title="' + esc(x.texto) + '">' + esc(x.texto) + (x.original ? '<span class="lang" title="Translated from ' + LINGUA[x.lingua] + '">' + x.lingua.toUpperCase() + '</span>' : '') + '</td>' +
          '<td>' + estrelas(x.estrelas) + '</td>' +
          '<td class="ell">' + esc(x.area) + '</td>' +
          '<td class="ell" title="' + esc(x.tema) + '">' + esc(t ? t.curto : x.tema) + '</td>' +
          '<td><span class="grav ' + gcls + '"><i></i>' + x.gravidade + '</span></td>' +
          '<td class="state-cell"><span class="state st-' + e.cls + '">' + e.id + '</span></td>' +
          '<td><span class="who-cell">' + avatar(x.responsavel) + '<span>' + esc(x.responsavel) + '</span></span></td>' +
          '<td class="ell tnum" style="color:var(--muted)">' + quando(x) + '</td></tr>';
      });
      if (g.itens.length > n) html += '<tr class="more-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" data-mais="' + esc(chave) + '">Show ' + Math.min(12, g.itens.length - n) + ' more of ' + (g.itens.length - n) + '</button></td></tr>';
    });
    el.innerHTML = html + '</tbody></table>';

    $$('.group-toggle', el).forEach(function (b) {
      b.onclick = function () {
        if (el.dataset.anim) return;
        var abrir = b.getAttribute('aria-expanded') !== 'true', g = b.dataset.grupo;
        function linhas() { return $$('tr[data-grupo-de="' + g + '"]', el).concat($$('tr.more-row [data-mais="' + g + '"]', el).map(function (x) { return x.closest('tr'); })); }
        function focar() { var nb = $$('.group-toggle', el).filter(function (x) { return x.dataset.grupo === g; })[0]; if (nb) nb.focus(); }
        st.abertos[g] = abrir;
        if (abrir) { desenharTabela(); focar(); expandirLinhas(linhas(), true); return; }
        // Closing: the arrow turns at once, the rows fold up, then the table is redrawn without them
        b.setAttribute('aria-expanded', 'false'); el.dataset.anim = '1';
        expandirLinhas(linhas(), false, function () { delete el.dataset.anim; desenharTabela(); focar(); });
      };
    });
    $$('[data-mais]', el).forEach(function (b) { b.onclick = function () { st.mostrar[b.dataset.mais] = (st.mostrar[b.dataset.mais] || 12) + 12; desenharTabela(); }; });
    $$('tr[data-id]', el).forEach(function (tr) {
      tr.onclick = function () { abrirGaveta(tr.dataset.id); };
      tr.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirGaveta(tr.dataset.id); } };
    });
  }

  function ligarCasos() {
    var t;
    $('c-q').oninput = function (e) { clearTimeout(t); t = setTimeout(function () { st.casos.q = e.target.value; desenharTabela(); }, 120); };
    ['estrelas', 'lingua', 'tema', 'agrupar'].forEach(function (k) { $('c-' + k).onchange = function (e) { st.casos[k] = e.target.value; desenharTabela(); }; });
    desenharFaixa();
    desenharTabela();
  }

  // ======================================================================
  // GAVETA DO CASO
  // ======================================================================
  var MODELOS = {
    'Restrooms': 'We are sorry about the state of the restrooms. We have passed this on to the store team so they step up cleaning and checks throughout the day.',
    'Customer service': 'We are sorry the service was not up to our standard. We have shared your comment with the store manager.',
    'Food and drinks': 'Thank you for telling us. The quality of what we serve is a priority and we have reported this to the kitchen team.',
    'Price': 'We understand your point about prices. We will share it with the commercial team, who review our range and prices regularly.',
    'Checkout and payment': 'We are sorry for the trouble at the till. If you were overcharged, send us the receipt by private message so we can arrange a refund.',
    'Refunds and invoicing': 'We apologise for the delay. To move this forward, please send us the receipt number and date of purchase by private message.',
  };
  function modelo(x) {
    if (x.sentimento === 'positive') return 'Hello. Thank you very much for your kind words. We will share them with the team' + (x.area ? ' at ' + x.area : '') + '.\n\nThe Colibri team';
    return 'Hello. ' + (MODELOS[x.tema] || 'Thank you for sharing your experience. We have passed your comment on to the team in charge.') + '\n\nThe Colibri team';
  }
  function destino() { return 'Google Business Profile'; }

  var focoAntes = null;
  function abrirGaveta(id) {
    if (!st.drawer) focoAntes = document.activeElement;
    st.drawer = id;
    desenharGaveta();
    $$('#casos-tabela tr[data-id]').forEach(function (tr) { tr.classList.toggle('is-open', tr.dataset.id === id); });
    var b = $('dr-fechar'); if (b) b.focus();
  }
  function fecharGaveta() {
    st.drawer = null;
    sair($('drawer'), 360); sair($('drawer-scrim'), 360);
    $$('#casos-tabela tr.is-open').forEach(function (tr) { tr.classList.remove('is-open'); });
    if (focoAntes && document.body.contains(focoAntes)) focoAntes.focus();
  }

  function desenharGaveta() {
    var x = D.MENCOES.filter(function (y) { return y.id === st.drawer; })[0];
    if (!x) { fecharGaveta(); return; }
    var e = estadoDe(x), resp = isResp(x);
    var gcls = x.gravidade === 'High' ? 'alta' : x.gravidade === 'Medium' ? 'media' : '';
    var recolha = new Date(dataDe(x).getTime() + DIA);
    var passos = [
      { ok: true, ic: 'entrada', t: 'Posted on Google', s: dataLonga(x) + ' · collected at 02:00 on ' + recolha.getDate() + ' ' + MES[recolha.getMonth()] },
      { ok: true, ic: 'etiqueta', t: 'Analysed by AI', s: x.tema + ' · ' + x.sentimento + (x.original ? ' · translated from ' + LINGUA[x.lingua] : '') },
      { ok: true, ic: 'pessoaSeta', t: 'Assigned to ' + x.responsavel, s: 'Manager of ' + x.area },
    ];
    if (x.estrelas <= 2) passos.push({ ok: true, ic: 'conversa', t: 'Alert sent', s: 'Email to ' + x.responsavel + ', Teams message to Operations' });
    passos.push(resp ? { ok: true, ic: 'conversa', t: 'Replied', s: respondidoAgora[x.id] ? 'Just now, in this session' : nf(x.horas) + ' h after it arrived' }
        : { ok: false, ic: 'relogio', t: 'Reply not posted yet', s: 'Waiting for ' + diasAtras(x) + (diasAtras(x) === 1 ? ' day' : ' days') });
    if (e === 'Closed') passos.push({ ok: true, ic: 'certo', t: 'Closed', s: resp ? 'Case closed' : 'Closed without a reply' });

    var el = $('drawer');
    var orig = x.original && st.original;
    el.innerHTML = '<div class="dr-head"><img class="src-logo" src="' + LOGO.Google + '" alt=""><span class="id">' + x.id + '</span><span class="sp"></span><button type="button" class="icon-btn" id="dr-fechar" aria-label="Close">' + ic('fechar') + '</button></div>' +
      '<div class="dr-body"><h2 id="drawer-title"' + (orig ? ' lang="' + x.lingua + '"' : '') + '>' + esc(orig ? x.original : x.texto) + '</h2>' +
      (x.original ? '<p class="tr-line">' + (orig ? 'Original in ' + LINGUA[x.lingua] : 'Translated from ' + LINGUA[x.lingua]) + '<span aria-hidden="true">·</span><button type="button" class="link" id="dr-orig" aria-pressed="' + !!orig + '">' + (orig ? 'Show translation' : 'Show original') + '</button></p>' : '') +
      '<p class="q-meta">' + estrelas(x.estrelas) + '<span>Google review by ' + esc(x.autor) + '</span><span aria-hidden="true">·</span><span>' + quando(x) + '</span></p>' +
      '<dl class="kv">' +
      '<dt><label for="dr-estado">Status</label></dt><dd><select class="select" id="dr-estado">' + ESTADOS.map(function (s) { return '<option' + (s.id === e ? ' selected' : '') + '>' + s.id + '</option>'; }).join('') + '</select></dd>' +
      '<dt>Owner</dt><dd>' + avatar(x.responsavel) + esc(x.responsavel) + '</dd>' +
      '<dt>Store</dt><dd><a class="link" href="#/stores/' + slug(x.area) + '">' + esc(x.area) + '</a></dd>' +
      '<dt>Severity</dt><dd><span class="grav ' + gcls + '"><i></i>' + x.gravidade + '</span></dd>' +
      '</dl><div class="ai-box"><p class="ai-h">' + ic('etiqueta') + 'Read by AI<span>Azure OpenAI, EU region</span></p><dl>' +
      '<div><dt>Topic</dt><dd>' + esc(x.tema) + '</dd></div>' +
      '<div><dt>Sentiment</dt><dd>' + x.sentimento.charAt(0).toUpperCase() + x.sentimento.slice(1) + '</dd></div>' +
      '<div><dt>Language</dt><dd>' + LINGUA[x.lingua] + '</dd></div></dl>' +
      '<p class="ai-note">Only the text is sent, never the author. The author is kept as initials.</p></div><h3>History</h3><ol class="steps">' + passos.map(function (p) {
        return '<li><span class="dot ' + (p.ok ? 'done' : 'todo') + '">' + ic(p.ic) + '</span><div><b>' + esc(p.t) + '</b><span>' + esc(p.s) + '</span></div></li>';
      }).join('') + '</ol>' +
      (resp ? '' : '<div class="reply"><h3>Reply</h3><label for="dr-texto">Template for ' + esc(x.sentimento === 'positive' ? 'praise' : x.tema.toLowerCase()) + '. Edit it before posting' + (x.lingua !== 'en' ? ', and reply in ' + LINGUA[x.lingua] : '') + '.</label><textarea id="dr-texto">' + esc(modelo(x)) + '</textarea></div>') +
      '</div>' +
      (resp ? '' : '<div class="dr-foot"><span class="hint">Post it in ' + destino() + '.</span><button type="button" class="btn btn-outline" id="dr-copiar">' + ic('copiar') + 'Copy</button><button type="button" class="btn btn-primary" id="dr-feito">' + ic('certo') + 'Mark as replied</button></div>');
    var trocou = el.dataset.caso && el.dataset.caso !== x.id && el.classList.contains('is-in');
    el.dataset.caso = x.id;
    melhorarSelects(el);
    entrar(el); entrar($('drawer-scrim'));
    if (trocou) { var bd = el.querySelector('.dr-body'); bd.classList.add('swap'); }

    $('dr-fechar').onclick = fecharGaveta;
    if ($('dr-orig')) $('dr-orig').onclick = function () { st.original = !st.original; desenharGaveta(); $('dr-orig').focus(); };
    $('dr-estado').onchange = function (ev) { alterado[x.id] = ev.target.value; toast(x.id + ' moved to ' + ev.target.value + '.'); atualizarDepoisDeMudar(); };
    if ($('dr-copiar')) $('dr-copiar').onclick = function () {
      var ta = $('dr-texto');
      var falha = function () { ta.select(); toast('Could not copy. The text is selected, press Ctrl+C.', 'erro'); };
      try { navigator.clipboard.writeText(ta.value).then(function () { toast('Reply copied.'); }, falha); } catch (err) { falha(); }
    };
    if ($('dr-feito')) $('dr-feito').onclick = function () { respondidoAgora[x.id] = true; alterado[x.id] = 'Replied'; toast(x.id + ' marked as replied.'); atualizarDepoisDeMudar(); };
    $$('.kv a', el).forEach(function (a) { a.addEventListener('click', function () { fecharGaveta(); }); });
  }
  function atualizarDepoisDeMudar() {
    var r = rota();
    if (r.p === 'reviews') { desenharFaixa(); desenharTabela(); var n = D.MENCOES.filter(porTratar).length; $('nav-count').textContent = n ? nf(n) : ''; desenharGaveta(); }
    else render();
  }
  $('drawer-scrim').onclick = fecharGaveta;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (st.drawer) fecharGaveta(); else if (st.editar && $('board')) { st.editar = false; aplicarEdicao(); } else fecharMenu(); }
  });

  // ======================================================================
  // ÁREAS DE SERVIÇO
  // ======================================================================
  function linhasAreas() {
    var j = janela(), f = st.areasF, q = norm(f.q.trim());
    var linhas = D.AREAS.map(function (a) {
      var rows = filtrar(j.d0, j.d1, a), prev = filtrar(j.p0, j.p1, a);
      var k = indicadores(rows), kp = indicadores(prev);
      var neg = rows.filter(isNeg);
      var top = D.TEMAS.map(function (t) { return [t, neg.filter(function (x) { return x.tema === t.nome; }).length]; }).sort(function (p, q) { return q[1] - p[1]; })[0];
      return { a: a, info: D.AREA_INFO[a], k: k, kp: kp, top: top };
    }).filter(function (l) {
      return (!q || norm(l.a + ' ' + l.info.gestor + ' ' + l.info.via + ' ' + l.info.area).indexOf(q) >= 0) &&
        (!f.via || l.info.via === f.via) &&
        (!f.servico || l.info.servicos.indexOf(f.servico) >= 0) &&
        (!f.abertos || l.k.abertos > 0);
    });
    var ORD = {
      rating: function (p, r) { return (p.k.rating == null ? 9 : p.k.rating) - (r.k.rating == null ? 9 : r.k.rating); },
      abertos: function (p, r) { return r.k.abertos - p.k.abertos || r.k.neg - p.k.neg; },
      nome: function (p, r) { return p.a.localeCompare(r.a, 'pt'); },
      'nome-desc': function (p, r) { return r.a.localeCompare(p.a, 'pt'); },
      'rating-desc': function (p, r) { return (r.k.rating == null ? -1 : r.k.rating) - (p.k.rating == null ? -1 : p.k.rating) || r.k.nReviews - p.k.nReviews; },
      total: function (p, r) { return r.k.total - p.k.total; },
    };
    return linhas.sort(ORD[f.ordem] || ORD.rating);
  }
  function pgAreas() {
    var j = janela(), f = st.areasF;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    var vias = D.AREAS.map(function (a) { return D.AREA_INFO[a].via; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).sort();
    var servs = [].concat.apply([], D.AREAS.map(function (a) { return D.AREA_INFO[a].servicos; })).filter(function (v, i, arr) { return arr.indexOf(v) === i; });
    return '<div class="page-head"><div><h1>Stores</h1><p class="meta" id="areas-meta">' + D.AREAS.length + ' stores · ' + periodoTxt(j) + '</p></div>' + filtros() + '</div>' +
      '<div class="toolbar areas-toolbar">' +
      '<div class="input-wrap">' + ic('lupa') + '<label class="sr" for="a-q">Search stores</label><input class="input" id="a-q" type="search" placeholder="Search store or manager" value="' + esc(f.q) + '" autocomplete="off"></div>' +
      '<label class="sr" for="a-via">Motorway</label><select class="select" id="a-via">' + opt('', 'All motorways', f.via) + vias.map(function (v) { return opt(v, v, f.via); }).join('') + '</select>' +
      '<label class="sr" for="a-servico">Service</label><select class="select" id="a-servico">' + opt('', 'Any service', f.servico) + servs.map(function (v) { return opt(v, v, f.servico); }).join('') + '</select>' +
      '<label class="sr" for="a-abertos">Reviews to handle</label><select class="select" id="a-abertos">' + opt('', 'With or without reviews to handle', f.abertos) + opt('1', 'Only with reviews to handle', f.abertos) + '</select>' +
      '<span class="spacer"></span>' +
      '<span class="inline">Sort by <select class="select" id="a-ordem" data-label="Sort by">' + [['rating-desc', 'Highest rated'], ['rating', 'Lowest rated'], ['total', 'Most reviews'], ['abertos', 'Most to handle'], ['nome', 'Name A–Z'], ['nome-desc', 'Name Z–A']].map(function (o) { return opt(o[0], o[1], f.ordem); }).join('') + '</select></span>' +
      '</div><div id="areas-corpo"></div>';
  }
  // To handle: open reviews as a link to them, and how many are overdue (waiting more than 3 days)
  function celulaTratar(l, j) {
    if (!l.k.abertos) return '<span class="handle-none">All done</span>';
    var atr = filtrar(j.d0, j.d1, l.a).filter(porTratar).filter(function (x) { return diasAtras(x) > 3; }).length;
    return '<button type="button" class="handle-n" data-tratar="' + esc(l.a) + '" aria-label="' + l.k.abertos + ' open reviews at ' + esc(l.a) + ', see them">' + l.k.abertos + ' open</button>' +
      (atr ? '<span class="handle-age late" title="Waiting more than 3 days for a reply">' + atr + ' overdue</span>' : '<span class="handle-age">on time</span>');
  }
  function desenharAreas() {
    var el = $('areas-corpo'); if (!el) return;
    var j = janela(), linhas = linhasAreas();
    $('areas-meta').textContent = (linhas.length === D.AREAS.length ? D.AREAS.length + ' stores' : linhas.length + ' of ' + D.AREAS.length + ' stores') + ' · ' + periodoTxt(j);
    if (!linhas.length) {
      el.innerHTML = '<section class="panel">' + vazio('No store matches', 'None of the 35 stores fits this search and these filters.', 'Clear filters') + '</section>';
      el.querySelector('[data-limpar]').onclick = function () { st.areasF = { q: '', via: '', servico: '', abertos: '', ordem: st.areasF.ordem }; render(); };
      return;
    }
    var h = '<section class="panel"><div class="lojas-wrap"><table class="tbl tbl-lojas"><thead><tr><th class="loja-th">Store</th><th>Manager</th><th class="num">Reviews</th><th class="num">1–2★</th><th class="num">Google rating</th><th class="num">Replied</th><th class="num">To handle</th><th>Main topic</th></tr></thead><tbody>' +
      linhas.map(function (l) {
        var d = delta(l.k.neg, l.kp.neg, false, 'abs');
        return '<tr class="row-link" data-area="' + esc(l.a) + '" tabindex="0"><td' + (fotoLoja(l.a) ? ' class="loja-td com-foto" style="--foto:url(\'' + new URL(fotoLoja(l.a).src, location.href).href + '\')"' : ' class="loja-td"') + '><span class="loja-cell"><span><span class="strong">' + esc(l.a) + '</span><span class="sub">' + l.info.via + ' · ' + l.info.km + ' · ' + l.info.sentido + '</span></span></span></td>' +
          '<td class="c-gestor"><span class="who-cell">' + avatar(l.info.gestor) + '<span>' + esc(l.info.gestor) + '</span></span></td>' +
          '<td class="num" data-l="Reviews"><span class="n">' + nf(l.k.total) + '</span></td>' +
          '<td class="num" data-l="1–2★"><span class="n">' + nf(l.k.neg) + '</span>' + (d.cls === 'flat' ? '' : pilula(d)) + '</td>' +
          '<td class="num" data-l="Rating">' + (l.k.rating == null ? '–' : '<span class="n">' + nf(l.k.rating, 1) + '</span><span class="rate-star" aria-hidden="true">★</span>') + '</td>' +
          '<td class="num" data-l="Replied">' + (l.k.taxa == null ? '–' : '<span class="resp"><span class="resp-bar" aria-hidden="true"><i style="width:' + Math.round(l.k.taxa) + '%"></i></span><span class="n">' + nf(l.k.taxa) + '%</span></span>') + '</td>' +
          '<td class="num c-handle" data-l="To handle">' + celulaTratar(l, j) + '</td>' +
          '<td class="c-topic" data-l="Main topic">' + (l.top && l.top[1] ? '<span class="topic">' + esc(l.top[0].nome) + '</span><span class="topic-n">' + l.top[1] + (l.top[1] === 1 ? ' review' : ' reviews') + '</span>' : '–') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';

    // Topics by store: a grid of counts, so a heatmap (one hue, darker = more)
    var areas = linhas.map(function (l) { return l.a; });
    var neg = filtrar(j.d0, j.d1, '').filter(function (x) { return isNeg(x) && areas.indexOf(x.area) >= 0; });
    var top = D.TEMAS.map(function (t) { return { t: t, n: neg.filter(function (x) { return x.tema === t.nome; }).length }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 7);
    var vals = areas.map(function (a) { return top.map(function (x) { return neg.filter(function (y) { return y.area === a && y.tema === x.t.nome; }).length; }); });
    var vmax = Math.max.apply(null, [1].concat([].concat.apply([], vals)));
    h += '<div class="sec-head"><h2>1–2 star reviews by topic and store</h2><span class="heat-key">fewer<i></i>more</span></div><section class="panel panel-body"><div class="tbl-wrap"><table class="heat"><colgroup><col class="first">' + top.map(function () { return '<col>'; }).join('') + '</colgroup><thead><tr><th></th>' +
      top.map(function (x) { return '<th title="' + esc(x.t.nome) + '">' + esc(x.t.curto) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      areas.map(function (a, i) {
        return '<tr><td class="a">' + esc(a) + '</td>' + vals[i].map(function (v, k) {
          var p = v / vmax;
          return '<td class="c" title="' + esc(a + ' · ' + top[k].t.nome + ': ' + v) + '" style="background:' + (v ? 'rgba(0,85,85,' + (0.07 + p * 0.85).toFixed(2) + ')' : '#FAFAF8') + ';color:' + (p > 0.5 ? '#FFFFFF' : '#003C3C') + '">' + (v || '') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div></section>';
    el.innerHTML = h;
    $$('[data-tratar]', el).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); st.area = b.dataset.tratar; irCasos({ agrupar: 'estado' }); }; });
    $$('tr[data-area]', el).forEach(function (tr) {
      tr.onclick = function () { irArea(tr.dataset.area); };
      tr.onkeydown = function (e) { if (e.key === 'Enter') irArea(tr.dataset.area); };
    });
  }
  function ligarAreas() {
    var t;
    $('a-q').oninput = function (e) { clearTimeout(t); t = setTimeout(function () { st.areasF.q = e.target.value; desenharAreas(); }, 120); };
    $('a-via').onchange = function (e) { st.areasF.via = e.target.value; desenharAreas(); };
    $('a-servico').onchange = function (e) { st.areasF.servico = e.target.value; desenharAreas(); };
    $('a-abertos').onchange = function (e) { st.areasF.abertos = e.target.value; desenharAreas(); };
    $('a-ordem').onchange = function (e) { st.areasF.ordem = e.target.value; desenharAreas(); };
    desenharAreas();
  }

  // Motorway strip map: the Colibri service areas along the store's motorway, placed by km,
  // with this store highlighted and the neighbours' Google rating in the period (same direction where there is one).
  var VIAS = {
    A1: { de: 'Lisboa', ate: 'Porto', km: 303, para: 'North' }, A2: { de: 'Lisboa', ate: 'Algarve', km: 240, para: 'South' },
    A3: { de: 'Porto', ate: 'Valença', km: 111, para: 'North' }, A4: { de: 'Porto', ate: 'Amarante', km: 50, para: 'East' },
    A5: { de: 'Lisboa', ate: 'Cascais', km: 24, para: 'West' }, A6: { de: 'Marateca', ate: 'Caia', km: 158, para: 'East' },
  };
  function paradasVia(nome, info, j) {
    var v = VIAS[info.via]; if (!v) return null;
    var lado = nome.split(' ').pop(), vaiFim = lado === v.para;
    var areas = [];
    D.AREAS.forEach(function (a) { var x = D.AREA_INFO[a]; if (x.via === info.via && areas.indexOf(x.area) < 0) areas.push(x.area); });
    var paradas = areas.map(function (ar) {
      var lojas = D.AREAS.filter(function (a) { return D.AREA_INFO[a].area === ar; });
      var loja = ar === info.area ? nome : (lojas.filter(function (a) { return a.split(' ').pop() === lado; })[0] || lojas[0]);
      var km = parseInt(String(D.AREA_INFO[loja].km).replace(/\D/g, ''), 10);
      return { area: ar, loja: loja, km: km, atual: ar === info.area, r: indicadores(filtrar(j.d0, j.d1, loja)).rating };
    }).sort(function (a, b) { return a.km - b.km; });
    var ordem = vaiFim ? paradas.slice() : paradas.slice().reverse(), n = ordem.map(function (p) { return p.atual; }).indexOf(true);
    return { v: v, vaiFim: vaiFim, paradas: paradas, antes: ordem[n - 1] || null, depois: ordem[n + 1] || null, origem: vaiFim ? v.de : v.ate, destino: vaiFim ? v.ate : v.de };
  }
  function rtVia(p) { return p.r == null ? '–' : nf(p.r, 1) + '<i aria-hidden="true">★</i>'; }
  function havKm(a, b) { var t = Math.PI / 180, dl = (b[1] - a[1]) * t, dn = (b[0] - a[0]) * t, h = Math.pow(Math.sin(dl / 2), 2) + Math.cos(a[1] * t) * Math.cos(b[1] * t) * Math.pow(Math.sin(dn / 2), 2); return 12742 * Math.asin(Math.sqrt(h)); }

  // Real map (Leaflet + OpenStreetMap tiles): streets, towns and rivers around the store, with the
  // Colibri areas of this motorway on top. One map is kept and moved between store pages, so going store to store
  // the map glides to the new store and the highlight slides along the motorway. Without Leaflet, the drawn map is used.
  var LF = null, mapaTroca = false, TRILHOS = {};
  // Encoded polyline (precision 5) to [[lat, lon], ...]
  function trilho(via) {
    if (TRILHOS[via]) return TRILHOS[via];
    var s = window.COLIBRI_GEO.trilhos && window.COLIBRI_GEO.trilhos[via]; if (!s) return null;
    var o = [], i = 0, la = 0, lo = 0;
    while (i < s.length) {
      for (var w = 0; w < 2; w++) {
        var r = 0, sh = 0, b;
        do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32);
        var d = r & 1 ? ~(r >> 1) : r >> 1;
        if (w) lo += d; else la += d;
      }
      o.push([la / 1e5, lo / 1e5]);
    }
    return (TRILHOS[via] = o);
  }
  function desenharMapa(el) {
    var nome = el.dataset.loja, info = D.AREA_INFO[nome], G = window.COLIBRI_GEO, linha = G && info && G.vias[info.via];
    if (!linha) return;
    if (!window.L || !el.clientWidth) return desenharMapaSvg(el);
    var pv = paradasVia(nome, info, janela()), v = pv.v;
    var acum = [0]; for (var n = 1; n < linha.length; n++) acum.push(acum[n - 1] + havKm(linha[n - 1], linha[n]));
    var total = acum[acum.length - 1];
    function noKm(km) {
      var d = Math.min(km / v.km * total, total), m = 1;
      while (m < acum.length - 1 && acum[m] < d) m++;
      var f = (d - acum[m - 1]) / ((acum[m] - acum[m - 1]) || 1), a = linha[m - 1], b = linha[m];
      return [a[1] + (b[1] - a[1]) * f, a[0] + (b[0] - a[0]) * f];
    }
    function sitio(p) { var c = G.lojas && G.lojas[p.area]; return c ? [c[1], c[0]] : noKm(p.km); }
    var pos = pv.paradas.map(function (p) { return { p: p, ll: sitio(p) }; });
    var atual = pos.filter(function (o) { return o.p.atual; })[0];
    var de = mapaTroca && LF && LF.via === info.via && LF.loja !== nome ? LF.ll : null;
    mapaTroca = false;
    if (!LF) {
      var div = document.createElement('div'); div.className = 'lf-mapa';
      el.appendChild(div);
      var map = L.map(div, { zoomControl: false, scrollWheelZoom: false, dragging: !L.Browser.mobile, tap: false, zoomSnap: 0.25, minZoom: 6, maxZoom: 17, keyboard: false });
      L.control.zoom({ position: 'topright', zoomInTitle: 'Zoom in', zoomOutTitle: 'Zoom out' }).addTo(map);
      L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);
      map.attributionControl.setPrefix(false);
      // OpenStreetMap's own tiles (no key needed; CARTO now asks for one). Colours are softened in CSS so the Colibri pins lead
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
      }).addTo(map);
      // Labels that would touch one already shown are hidden; the current store always shows
      map.on('zoomend moveend', function () { arrumarRotulos(); });
      LF = { div: div, map: map, grupo: L.layerGroup().addTo(map) };
    }
    if (LF.div.parentNode !== el) { el.textContent = ''; el.appendChild(LF.div); }
    var velhoMarco = el.querySelector('.vg-marco'); if (velhoMarco) el.removeChild(velhoMarco);
    el.insertAdjacentHTML('beforeend', '<span class="vg-marco">' + marco(info, true) + '</span>');
    LF.map.invalidateSize(false);
    LF.via = info.via; LF.loja = nome; LF.ll = atual.ll;
    // View: this store and the Colibri before and after it, so the stretch of motorway around it is in sight
    var perto = [atual.ll].concat(pos.filter(function (o) { return o.p === pv.antes || o.p === pv.depois; }).map(function (o) { return o.ll; }));
    var caixa = L.latLngBounds(perto), pad = { paddingTopLeft: [60, 56], paddingBottomRight: [76, 44], maxZoom: 11 };
    var mexer = !!de && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (mexer) LF.map.flyToBounds(caixa, L.extend({ duration: 0.7, easeLinearity: 0.3 }, pad)); else LF.map.fitBounds(caixa, pad);
    LF.grupo.clearLayers();
    // The motorway itself, traced in Colibri green over the road (drawn in on arrival, as before)
    var tr = trilho(info.via) || linha.map(function (c) { return [c[1], c[0]]; });
    L.polyline(tr, { className: 'lf-casco', interactive: false, smoothFactor: 1 }).addTo(LF.grupo);
    var via_ = L.polyline(tr, { className: 'lf-via' + (mexer ? '' : ' desenhar'), interactive: false, smoothFactor: 1 }).addTo(LF.grupo);
    if (via_.getElement()) via_.getElement().setAttribute('pathLength', '1');
    // Label sides are worked out on the final view
    var alvoZ = LF.map.getBoundsZoom(caixa, false, L.point(136, 100)); alvoZ = Math.min(alvoZ, 11);
    var W = el.clientWidth, cen = caixa.getCenter(), dx_ = (60 - 76) / 2;
    var px_ = function (ll) { var a = LF.map.project(ll, alvoZ), c = LF.map.project(cen, alvoZ); return L.point(a.x - c.x + W / 2 + dx_, a.y - c.y); };
    var ca = px_(atual.ll);
    pos.forEach(function (o) {
      if (o.p.atual) return;
      var q = px_(o.ll), lado = Math.abs(q.x - ca.x) < 30 ? (ca.x > W * 0.6 ? 'esq' : 'dir') : (q.x > ca.x ? 'dir' : 'esq');
      var html = '<span class="lf-pin" data-vg="' + esc(o.p.area) + '" data-ir="#/stores/' + slug(o.p.loja) + '" title="Open ' + esc(o.p.loja) + '"></span><a class="vg-lbl ' + lado + '" href="#/stores/' + slug(o.p.loja) + '" data-vg="' + esc(o.p.area) + '" aria-label="Open ' + esc(o.p.loja) + '"><span class="nm">' + esc(o.p.area) + '</span><span class="rt tnum">' + rtVia(o.p) + '</span></a>';
      L.marker(o.ll, { icon: L.divIcon({ className: 'lf-loja', html: html, iconSize: [0, 0], iconAnchor: [0, 0] }), keyboard: false }).addTo(LF.grupo);
    });
    var ladoA = ca.x > W * 0.62 ? 'esq' : 'dir';
    var mk_ = L.marker(de || atual.ll, { zIndexOffset: 1000, keyboard: false, interactive: false, icon: L.divIcon({ className: 'lf-loja lf-atual', iconSize: [0, 0], iconAnchor: [0, 0],
      html: '<span class="lf-halo"></span><span class="lf-pin atual"></span><span class="vg-lbl atual ' + ladoA + '"><span class="nm">' + esc(nome) + '</span><span class="rt tnum">' + rtVia(atual.p) + '</span></span>' }) }).addTo(LF.grupo);
    LF.atual = mk_;
    if (mexer) {
      // Slide the highlight along the motorway from the old store to the new one, while the map glides
      var lbl = mk_.getElement() && mk_.getElement().querySelector('.vg-lbl');
      var px = tr;
      var achar = function (ll) { var b = 0, bd = Infinity; px.forEach(function (c, i) { var d = (c[0] - ll[0]) * (c[0] - ll[0]) + (c[1] - ll[1]) * (c[1] - ll[1]); if (d < bd) { bd = d; b = i; } }); return b; };
      var i0 = achar(de), i1 = achar(atual.ll), passo_ = i1 >= i0 ? 1 : -1, rota_ = [de];
      for (var k = i0 + passo_; passo_ > 0 ? k < i1 : k > i1; k += passo_) rota_.push(px[k]);
      rota_.push(atual.ll);
      var seg = [0]; for (var r = 1; r < rota_.length; r++) seg.push(seg[r - 1] + Math.hypot(rota_[r][0] - rota_[r - 1][0], rota_[r][1] - rota_[r - 1][1]));
      var tot = seg[seg.length - 1] || 1, t0 = null, DUR = 700, ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
      if (lbl) lbl.style.opacity = '0';
      var anda = function (ts) {
        if (LF.atual !== mk_) return;
        if (t0 == null) t0 = ts;
        var k2 = Math.min(1, (ts - t0) / DUR), d = ease(k2) * tot, m2 = 1;
        while (m2 < seg.length - 1 && seg[m2] < d) m2++;
        var f = (d - seg[m2 - 1]) / ((seg[m2] - seg[m2 - 1]) || 1), a = rota_[m2 - 1], b = rota_[m2];
        mk_.setLatLng(k2 < 1 ? [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] : atual.ll);
        if (k2 < 1) requestAnimationFrame(anda);
        else if (lbl) { lbl.style.opacity = ''; if (lbl.animate) lbl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); arrumarRotulos(); }
      };
      requestAnimationFrame(anda);
    }
    arrumarRotulos();
  }
  function arrumarRotulos() {
    if (!LF || !LF.div.isConnected) return;
    var caixa = LF.div.getBoundingClientRect();
    var feitos = $$('.vg-lbl.atual', LF.div).map(function (e) { return e.getBoundingClientRect(); });
    var marco_ = LF.div.parentNode && LF.div.parentNode.querySelector('.vg-marco');
    if (marco_) feitos.push(marco_.getBoundingClientRect());
    $$('.leaflet-control', LF.div).forEach(function (c) { feitos.push(c.getBoundingClientRect()); });
    function mal(r) { return r.left < caixa.left + 2 || r.right > caixa.right - 2 || r.top < caixa.top + 2 || r.bottom > caixa.bottom - 2 || feitos.some(function (f) { return r.left < f.right + 4 && f.left < r.right + 4 && r.top < f.bottom + 2 && f.top < r.bottom + 2; }); }
    var TROCA = { dir: 'esq', esq: 'dir' };
    $$('.vg-lbl:not(.atual)', LF.div).forEach(function (e) {
      e.hidden = false;
      if (mal(e.getBoundingClientRect())) {
        var l2 = e.classList.contains('dir') ? 'dir' : 'esq';
        e.classList.replace(l2, TROCA[l2]);
        if (mal(e.getBoundingClientRect())) { e.classList.replace(TROCA[l2], l2); e.hidden = true; return; }
      }
      feitos.push(e.getBoundingClientRect());
    });
  }

  // Draws the real motorway into the box at its current size: the country around it, the other motorways in grey,
  // the Colibri areas placed by km, this store highlighted. Labels are placed in pixels, then spread so none touch.
  function desenharMapaSvg(el) {
    var nome = el.dataset.loja, info = D.AREA_INFO[nome], G = window.COLIBRI_GEO, linha = G && info && G.vias[info.via];
    if (!linha) return;
    var pv = paradasVia(nome, info, janela()), v = pv.v;
    var W = el.clientWidth, H = el.clientHeight; if (!W || !H) return;
    var lat0 = (Math.min.apply(null, linha.map(function (c) { return c[1]; })) + Math.max.apply(null, linha.map(function (c) { return c[1]; }))) / 2;
    var kx = Math.cos(lat0 * Math.PI / 180);
    var xs = linha.map(function (c) { return c[0] * kx; }), ys = linha.map(function (c) { return -c[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    // Fit the motorway with a margin, keeping the map undistorted in the box
    var esc_ = Math.min(W / (Math.max(x1 - x0, 0.25) * 1.3 + 0.0001), (H - 56) / (Math.max(y1 - y0, 0.25) * 1.05 + 0.0001));
    function pt(c) { return [W / 2 + (c[0] * kx - cx) * esc_, H / 2 + (-c[1] - cy) * esc_]; }
    function caminho(rr, fechar) { return rr.map(function (c, n) { var q = pt(c); return (n ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + (fechar ? 'Z' : ''); }
    var acum = [0]; for (var n = 1; n < linha.length; n++) acum.push(acum[n - 1] + havKm(linha[n - 1], linha[n]));
    var total = acum[acum.length - 1];
    function noKm(km) {
      var d = Math.min(km / v.km * total, total), m = 1;
      while (m < acum.length - 1 && acum[m] < d) m++;
      var f = (d - acum[m - 1]) / ((acum[m] - acum[m - 1]) || 1), a = linha[m - 1], b = linha[m];
      return pt([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
    }
    var deitada = (x1 - x0) > (y1 - y0);
    var fimA = pt(linha[0]), fimB = pt(linha[linha.length - 1]);
    var pos = pv.paradas.map(function (p) { return { p: p, q: noKm(p.km) }; });
    var svg = '<svg class="vg-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><rect width="' + W + '" height="' + H + '" class="mar"/>' +
      G.terra.es.map(function (rr) { return '<path class="es" d="' + caminho(rr, true) + '"/>'; }).join('') +
      G.terra.pt.map(function (rr) { return '<path class="pt" d="' + caminho(rr, true) + '"/>'; }).join('') +
      Object.keys(G.vias).filter(function (r) { return r !== info.via; }).map(function (r) { return '<path class="outra" d="' + caminho(G.vias[r]) + '"/>'; }).join('') +
      '<path class="casco" d="' + caminho(linha) + '"/><path class="via' + (el.dataset.feito ? ' sem-anim' : '') + '" pathLength="1" d="' + caminho(linha) + '"/>' +
      '<circle class="cidade" cx="' + fimA[0].toFixed(1) + '" cy="' + fimA[1].toFixed(1) + '" r="4"/><circle class="cidade" cx="' + fimB[0].toFixed(1) + '" cy="' + fimB[1].toFixed(1) + '" r="4"/>' +
      pos.map(function (o) { var c = ' cx="' + o.q[0].toFixed(1) + '" cy="' + o.q[1].toFixed(1) + '"'; return o.p.atual ? '<circle class="halo"' + c + ' r="15"/><circle class="pin atual"' + c + ' r="7.5"/>' : '<circle class="pin" data-vg="' + esc(o.p.area) + '"' + c + ' r="5"/><circle class="pin-alvo" data-vg="' + esc(o.p.area) + '" data-ir="#/stores/' + slug(o.p.loja) + '"' + c + ' r="13"><title>Open ' + esc(o.p.loja) + '</title></circle>'; }).join('') + '</svg>';
    function cidade(txt, q, dentro) {
      var dx = q[0] - dentro[0], dy = q[1] - dentro[1], l = Math.hypot(dx, dy) || 1;
      var meia = txt.length * 4.2 + 6, x = Math.max(meia + 4, Math.min(W - meia - 4, q[0] + dx / l * (12 + txt.length * 4))), y = Math.max(12, Math.min(H - 12, q[1] + dy / l * 14));
      return '<span class="vg-cidade" style="left:' + x.toFixed(0) + 'px;top:' + y.toFixed(0) + 'px">' + esc(txt) + '</span>';
    }
    var pxKm = Math.hypot(fimB[0] - fimA[0], fimB[1] - fimA[1]) / (havKm(linha[0], linha[linha.length - 1]) || 1);
    var kmBarra = [5, 10, 20, 25, 50].filter(function (x) { return x * pxKm <= W * 0.2; }).pop() || 5;
    var rotulos = pos.map(function (o, m) {
      var lado2 = deitada ? (m % 2 ? 'abaixo' : 'acima') : (o.q[0] > W * 0.55 ? 'esq' : 'dir');
      var corpo = '<span class="nm">' + esc(o.p.atual ? nome : o.p.area) + '</span><span class="rt tnum">' + rtVia(o.p) + '</span>';
      var st_ = ' style="left:' + o.q[0].toFixed(0) + 'px;top:' + o.q[1].toFixed(0) + 'px"';
      return o.p.atual ? '<span class="vg-lbl atual ' + lado2 + '"' + st_ + '>' + corpo + '</span>' :
        '<a class="vg-lbl ' + lado2 + '" href="#/stores/' + slug(o.p.loja) + '" data-vg="' + esc(o.p.area) + '" aria-label="Open ' + esc(o.p.loja) + '"' + st_ + '>' + corpo + '</a>';
    }).join('');
    el.innerHTML = svg + rotulos +
      cidade(v.de, fimA, pt(linha[Math.min(4, linha.length - 1)])) + cidade(v.ate, fimB, pt(linha[Math.max(0, linha.length - 5)])) +
      '<span class="vg-marco">' + marco(info, true) + '</span>' +
      '<span class="vg-escala"><i style="width:' + (kmBarra * pxKm).toFixed(0) + 'px"></i>' + kmBarra + ' km</span>' +
      '<span class="vg-fonte">© OpenStreetMap · Natural Earth</span>';
    el.dataset.feito = '1';
    // Labels that would touch another one (or leave the box) move to the other side of their pin, else hide
    var caixa = el.getBoundingClientRect();
    var feitos = $$('.vg-lbl.atual', el).map(function (e) { return e.getBoundingClientRect(); });
    function mal(r) { return r.left < caixa.left + 2 || r.right > caixa.right - 2 || r.top < caixa.top + 2 || r.bottom > caixa.bottom - 2 || feitos.some(function (f) { return r.left < f.right + 4 && f.left < r.right + 4 && r.top < f.bottom + 2 && f.top < r.bottom + 2; }); }
    var TROCA = { dir: 'esq', esq: 'dir', acima: 'abaixo', abaixo: 'acima' };
    $$('.vg-lbl:not(.atual)', el).forEach(function (e) {
      if (mal(e.getBoundingClientRect())) {
        var l2 = ['dir', 'esq', 'acima', 'abaixo'].filter(function (c) { return e.classList.contains(c); })[0];
        e.classList.replace(l2, TROCA[l2]);
        if (mal(e.getBoundingClientRect())) { e.hidden = true; return; }
      }
      feitos.push(e.getBoundingClientRect());
    });
  }
  var tMapa;
  window.addEventListener('resize', function () { clearTimeout(tMapa); tMapa = setTimeout(function () { var m = document.getElementById('scd-mapa'); if (!m) return; if (LF && LF.div.parentNode === m) { LF.map.invalidateSize(); arrumarRotulos(); } else desenharMapa(m); }, 150); });

  var ICONE_SERVICO = { 'Restaurant': 'mesa', 'Colibri Express': 'chavena', 'Shop': 'saco', 'EV charging': 'raio', 'Kids area': 'pessoa' };
  function pgArea(nome) {
    var info = D.AREA_INFO[nome];
    if (!info) return '<section class="panel">' + vazio('Store not found', 'There is no store called ' + esc(nome) + '. The link may be old.', '') + '<p style="text-align:center;padding-bottom:28px"><a class="link" href="#/stores">Back to the 35 stores</a></p></section>';
    var j = janela();
    var rows = filtrar(j.d0, j.d1, nome), prev = filtrar(j.p0, j.p1, nome);
    var k = indicadores(rows), kp = indicadores(prev);
    var neg = rows.filter(isNeg);
    var marca = mk(nome);
    var queda = ALERTAS.filter(function (a) { return a.loja === nome && a.tipo === 'drop'; })[0];

    var pend = rows.filter(porTratar).sort(function (a, b) { return ORDEM_GRAV[a.gravidade] - ORDEM_GRAV[b.gravidade] || dataDe(b) - dataDe(a); });

    var fl = fotoLoja(nome), pv = paradasVia(nome, info, j);
    var todas = filtrar(j.d0, j.d1, ''), rTodas = indicadores(todas).rating;
    var rVia = indicadores(todas.filter(function (x) { return D.AREA_INFO[x.area] && D.AREA_INFO[x.area].via === info.via && x.area !== nome; })).rating;
    // Previous and next Colibri in this store's direction of travel
    function viz(p, qual, cidade) {
      var meu = parseInt(String(info.km).replace(/\D/g, ''), 10);
      if (!p) return '<span class="viz ' + qual + ' fim"><span class="d">' + (qual === 'antes' ? 'From' : 'Towards') + '</span><b>' + esc(cidade) + '</b><span class="d">no other Colibri ' + (qual === 'antes' ? 'before' : 'ahead') + '</span></span>';
      return '<a class="viz ' + qual + '" href="#/stores/' + slug(p.loja) + '" data-vg="' + esc(p.area) + '"><span class="d">' + (qual === 'antes' ? '← Previous · ' : 'Next · ') + Math.abs(p.km - meu) + ' km' + (qual === 'antes' ? '' : ' →') + '</span><b>' + esc(p.area) + '</b><span class="r tnum">' + rtVia(p) + '</span></a>';
    }

    // Position among the 35 stores by Google rating (ties: more reviews first), now and in the previous period
    function ranking(d0, d1) {
      return D.AREAS.map(function (a) { var x = indicadores(filtrar(d0, d1, a)); return { a: a, r: x.rating == null ? -1 : x.rating, n: x.nReviews }; })
        .sort(function (p, q) { return q.r - p.r || q.n - p.n; }).map(function (x) { return x.a; });
    }
    var rk = ranking(j.d0, j.d1).indexOf(nome) + 1, rkp = semComparacao(j) ? 0 : ranking(j.p0, j.p1).indexOf(nome) + 1, rkd = rkp ? rkp - rk : null;
    var rkTick = rkd == null ? '' : rkd === 0 ? '<sup class="tick flat">= 0</sup>' :
      '<sup class="tick ' + (rkd > 0 ? 'good' : 'bad') + ' tnum"><span aria-hidden="true">' + (rkd > 0 ? '↑' : '↓') + '</span><span class="sr">' + (rkd > 0 ? 'up ' : 'down ') + '</span>' + Math.abs(rkd) + '</sup>';

    // Star breakdown of the period, like the Google Maps profile
    var g = rows.filter(function (x) { return x.fonte === 'google'; });
    var dist = [5, 4, 3, 2, 1].map(function (n) { return { n: n, c: g.filter(function (x) { return x.estrelas === n; }).length }; });
    var dmax = Math.max.apply(null, [1].concat(dist.map(function (x) { return x.c; })));
    var mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Colibri ' + info.area + ' ' + info.via);

    var h = '<div class="area-top"><a class="link back" href="#/stores">' + ic('voltar') + 'Stores</a>' + filtros() + '</div>' +
      '<section class="store-card" aria-labelledby="t-loja">' +
      (pv && window.COLIBRI_GEO ? '<div class="scd-mapa" id="scd-mapa" data-loja="' + esc(nome) + '" role="img" aria-label="Map of the ' + info.via + ' from ' + esc(pv.v.de) + ' to ' + esc(pv.v.ate) + ' with the ' + pv.paradas.length + ' Colibri service areas on it"></div>' :
        '<figure class="scd-foto' + (fl ? '' : ' sem-foto') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '"' : '') + '>' + (fl ? '<figcaption>' + (fl.propria ? 'Photo: Colibri' : 'Illustrative photo of another Colibri store') + '</figcaption>' : marco(info, true)) + '</figure>') +
      '<div class="scd-info">' +
      '<div class="scd-title">' + (pv && window.COLIBRI_GEO ? '' : marco(info, true)) + '<div><h1 id="t-loja">' + esc(nome) + '</h1><p>' + esc(info.area) + ' service area · ' + info.sentido + (pv ? ', towards ' + esc(pv.destino) : '') + '</p></div></div>' +
      '<div class="scd-rating">' +
      '<div class="scd-score"><b class="tnum">' + (k.rating == null ? '–' : nf(k.rating, 1)) + '</b>' + (k.rating == null ? '' : estrelas(Math.round(k.rating))) + '<span>' + nf(k.nReviews) + ' Google ' + (k.nReviews === 1 ? 'review' : 'reviews') + '<br>' + periodoTxt(j) + '</span></div>' +
      '<ul class="scd-dist" aria-label="Reviews by number of stars">' + dist.map(function (x) {
        return '<li><span class="s tnum">' + x.n + '</span><span class="bar" aria-hidden="true"><i style="width:' + (x.c / dmax * 100).toFixed(1) + '%"></i></span><span class="c tnum">' + x.c + '<span class="sr"> with ' + nEstrelas(x.n) + '</span></span></li>';
      }).join('') + '</ul></div>' +
      '<p class="scd-comp">' + (k.rating == null ? '' : 'Compared with ' + (rVia == null ? '' : '<b class="tnum">' + nf(rVia, 1) + '</b> on the ' + info.via + ' and ') + '<b class="tnum">' + nf(rTodas, 1) + '</b> across the ' + D.AREAS.length + ' stores') + '</p>' +
      '<ul class="scd-facts">' +
      '<li><span>Ranking</span><b class="tnum">#' + rk + rkTick + '</b><small>of ' + D.AREAS.length + ' by rating</small></li>' +
      '<li><span>Reviews</span><b class="tnum">' + nf(k.total) + '</b><small>in the period</small></li>' +
      '<li><span>Replied</span><b class="tnum">' + (k.taxa == null ? '–' : nf(k.taxa) + '<i>%</i>') + '</b><small>' + (k.tempo == null ? 'of those asking' : 'first reply ' + nf(k.tempo) + ' h') + '</small></li>' +
      '<li class="' + (k.abertos ? 'tem' : '') + '"><span>To handle</span><b class="tnum">' + nf(k.abertos) + '</b>' + (k.abertos ? '<button type="button" class="link" id="a-tratar">See them' + ic('seta') + '</button>' : '<small>all done</small>') + '</li></ul>' +
      '<div class="scd-actions"><button type="button" class="btn btn-primary" id="a-casos">View store reviews</button><a class="btn btn-outline" href="' + mapa + '" target="_blank" rel="noopener">Open in Google Maps' + ic('seta') + '</a></div>' +
      '</div></section>' +
      '<div class="profile"><aside class="profile-side">' +
      // Store details as a plain label/value sheet (no cover, nothing centred)
      // The manager on a wide photo of their store, name over the photo (the store list uses the same look)
      '<section class="ficha' + (CORPO[info.gestor] ? ' com-palco' : '') + '" aria-labelledby="t-ficha"><h2 id="t-ficha" class="sr">Store details</h2>' +
      (CORPO[info.gestor] ?
        // Manager standing in front of the store: cover on top, the cut-out breaks out of its bottom edge, details to her right
        '<div class="ficha-palco"><div class="ficha-capa palco-capa' + (fl ? '' : ' sem') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '" role="img" aria-label="' + (fl.propria ? 'Photo of the store' : 'Illustrative photo of another Colibri store') + '"' : '') + '>' + '</div>' +
        '<img class="corpo" src="assets/gestores/' + CORPO[info.gestor] + '" alt="" decoding="async">' +
        '<div class="palco-info"><b>' + esc(info.gestor) + '</b><span class="sub">Manager of Colibri ' + esc(nome) + '</span>' +
        '<span class="ficha-acoes"><button type="button" class="act-ic" data-contacto="Email" data-tip="Email ' + esc(info.gestor.split(' ')[0]) + '" aria-label="Email ' + esc(info.gestor) + '">' + IC_OUTLOOK + '</button><button type="button" class="act-ic" data-contacto="Teams" data-tip="Chat on Teams" aria-label="Chat with ' + esc(info.gestor) + ' on Teams">' + IC_TEAMS + '</button></span></div></div>' +
        '<div class="ficha-corpo"><dl>' :
        '<div class="ficha-capa' + (fl ? '' : ' sem') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '" role="img" aria-label="' + (fl.propria ? 'Photo of the store' : 'Illustrative photo of another Colibri store') + '"' : '') + '>' + (fl && !fl.propria ? '<span class="capa-cred">Illustrative photo</span>' : '') +
        '<span class="ficha-quem">' + avatar(info.gestor) + '<span><b>' + esc(info.gestor) + '</b><span class="sub">Manager of Colibri ' + esc(nome) + '</span></span></span></div>' +
        '<div class="ficha-corpo"><span class="ficha-acoes"><button type="button" class="act-ic" data-contacto="Email" data-tip="Email ' + esc(info.gestor.split(' ')[0]) + '" aria-label="Email ' + esc(info.gestor) + '">' + IC_OUTLOOK + '</button><button type="button" class="act-ic" data-contacto="Teams" data-tip="Chat on Teams" aria-label="Chat with ' + esc(info.gestor) + ' on Teams">' + IC_TEAMS + '</button></span><dl>') +
      '<div><dt>Google profile</dt><dd><a class="link ficha-link" href="' + mapa + '" target="_blank" rel="noopener"><img class="pf-ic" src="' + LOGO.Google + '" alt="">Colibri ' + esc(nome) + '</a></dd></div>' +
      '<div><dt>Services</dt><dd class="servs">' + info.servicos.map(function (sv) { return '<span class="serv">' + ic(ICONE_SERVICO[sv] || 'certo') + esc(sv) + '</span>'; }).join('') + '</dd></div>' +
      '</dl><a class="link ficha-comp" href="#/stores">Compare with other stores' + ic('seta') + '</a></div></section>' +
      '</aside><div class="profile-main">';

    // Por tratar
    if (queda) h += '<div class="drop-alert" role="note"><span class="al-ic queda" aria-hidden="true">↓</span><div><b>Rating drop alert, ' + quandoData(queda.data) + '</b><span>The last 30 days average ' + nf(queda.para, 1) + ' against ' + nf(queda.de, 1) + ' in the 90 days before. Sent to Operations and Management on Teams.</span></div></div>';
    h += '<section class="pending" aria-labelledby="t-pend"><div class="pending-head"><h2 id="t-pend">To handle</h2><span class="tnum">' + (pend.length ? pend.length + (pend.length === 1 ? ' open review' : ' open reviews') : 'Nothing pending') + '</span></div>' +
      (pend.length ? pend.slice(0, 3).map(function (x) {
        var gcls = x.gravidade === 'High' ? 'alta' : x.gravidade === 'Medium' ? 'media' : '';
        return '<div class="pending-item"><div class="t"><b>' + esc(x.texto) + '</b><span class="m">' + estrelas(x.estrelas) + esc(x.tema) + '<span aria-hidden="true">·</span>' + quando(x) + '<span aria-hidden="true">·</span><span class="grav ' + gcls + '"><i></i>' + x.gravidade + '</span></span></div><button type="button" class="btn btn-outline" data-abrir="' + x.id + '">Open</button></div>';
      }).join('') + (pend.length > 3 ? '<div style="padding:10px 12px 4px"><button type="button" class="link" id="a-pend">View all ' + pend.length + ' open reviews' + ic('seta') + '</button></div>' : '')
        : '<div class="pending-item"><div class="t"><b style="font-weight:500">Every review at this store is replied or closed.</b></div></div>') + '</section>';

    // Números
    function stat(kx, v, unid, d) { return '<div class="stat"><p class="k">' + kx + '</p><p class="v tnum">' + v + (unid ? '<small>' + unid + '</small>' : '') + pilula(d) + '</p></div>'; }
    h += '<section class="panel"><div class="panel-head"><h2>Summary</h2><p>' + periodoTxt(j) + ', compared with the previous period</p></div><div class="stat-row">' +
      stat('Reviews', nf(k.total), '', delta(k.total, kp.total, null, 'rel')) +
      stat('1–2 star reviews', nf(k.neg), '', delta(k.neg, kp.neg, false, 'rel')) +
      stat('Google rating', k.rating == null ? '–' : nf(k.rating, 1), k.rating == null ? '' : 'out of 5', delta(k.rating, kp.rating, true, 'dec')) +
      stat('Replied', k.taxa == null ? '–' : nf(k.taxa), k.taxa == null ? '' : '%', delta(k.taxa, kp.taxa, true, 'pp')) +
      stat('First reply', k.tempo == null ? '–' : nf(k.tempo), k.tempo == null ? '' : 'h', delta(k.tempo, kp.tempo, false, 'h')) +
      '</div></section>';

    // Temas vs. média
    var todasNeg = filtrar(j.d0, j.d1, '').filter(isNeg);
    var temas = D.TEMAS.map(function (t) {
      return { t: t, n: neg.filter(function (x) { return x.tema === t.nome; }).length, avg: todasNeg.filter(function (x) { return x.tema === t.nome; }).length / D.AREAS.length };
    }).filter(function (x) { return x.n || x.avg >= 1; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);
    var mx = Math.max.apply(null, [1].concat(temas.map(function (x) { return Math.max(x.n, x.avg); })));
    h += '<section class="panel"><div class="panel-head"><h2>1–2 star reviews by topic</h2><p>' + periodoTxt(j) + '</p></div><div class="panel-body"><div class="bars">' +
      (temas.length ? temas.map(function (x, i) {
        return '<button type="button" class="bar-row' + (i === 0 && x.n ? ' top' : '') + '" data-tema="' + esc(x.t.nome) + '" aria-label="' + esc(x.t.nome) + ': ' + x.n + ' low ratings, store average ' + nf(x.avg, 1) + '"><span class="lbl">' + esc(x.t.nome) + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.n / mx * 100).toFixed(1) + '%"></span><span class="avg" style="left:' + (x.avg / mx * 100).toFixed(1) + '%"></span></span><span class="n tnum">' + x.n + '</span></button>';
      }).join('') : '<p class="empty-line">No 1–2 star reviews in this period.</p>') +
      '</div><p class="bar-key"><span><i></i>Average of the ' + D.AREAS.length + ' stores</span></p></div></section>';

    // Evolução
    h += '<section class="panel"><div class="panel-head"><h2>1–2 star reviews by month</h2><p>Last 12 months, compared with the store average</p></div><div class="panel-body" style="padding-top:8px"><div id="ch-area" role="img" aria-label="1–2 star reviews by month at ' + esc(nome) + ' and the store average"></div></div></section>';

    // Recentes
    var rec = rows.slice().sort(function (a, b) { return dataDe(b) - dataDe(a); }).slice(0, 5);
    h += '<section class="panel"><div class="panel-head"><h2>Recent reviews</h2><p>Shown in English, translated where needed</p></div>' + (rec.length ? '<ul class="feed-list">' + rec.map(function (x) {
      return '<li><button type="button" data-abrir="' + x.id + '"><img src="' + LOGO.Google + '" alt="Google"><span class="t"><p>' + esc(x.texto) + '</p><span>' + estrelas(x.estrelas) + ' · ' + esc(x.autor) + ' · ' + esc(x.tema) + ' · ' + quando(x) + (x.original ? ' · translated from ' + LINGUA[x.lingua] : '') + '</span></span></button></li>';
    }).join('') + '</ul>' : '<p class="panel-body empty-line">No reviews in this period.</p>') + '</section>';

    return h + '</div></div>';
  }
  function ligarArea(nome) {
    if (!D.AREA_INFO[nome]) return;
    if ($('scd-mapa')) desenharMapa($('scd-mapa'));
    // Pointing at a neighbour (map label, pin or the previous/next link) lights it up everywhere it appears
    var card = document.querySelector('.store-card');
    if (card) ['mouseover', 'mouseout', 'focusin', 'focusout'].forEach(function (ev) {
      card.addEventListener(ev, function (e) {
        var t = e.target.closest && e.target.closest('[data-vg]'); if (!t) return;
        var on = ev === 'mouseover' || ev === 'focusin';
        $$('[data-vg="' + t.dataset.vg + '"]', card).forEach(function (x) { x.classList.toggle('hl', on); });
      });
    });
    if (card) card.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-ir]'); if (t) location.hash = t.dataset.ir; });
    $('a-casos').onclick = function () { st.area = nome; irCasos({}); };
    $$('[data-contacto]').forEach(function (b) { b.onclick = function () { toast((b.dataset.contacto === 'Email' ? 'An email to ' : 'A Teams chat with ') + D.AREA_INFO[nome].gestor + ' would open here.'); }; });
    if ($('a-tratar')) $('a-tratar').onclick = function () { st.area = nome; irCasos({ agrupar: 'estado' }); };
    if ($('a-pend')) $('a-pend').onclick = function () { st.area = nome; irCasos({ agrupar: 'estado' }); };
    $$('[data-abrir]').forEach(function (b) { b.onclick = function () { abrirGaveta(b.dataset.abrir); }; });
    $$('.bar-row').forEach(function (b) { b.onclick = function () { st.area = nome; irCasos({ tema: b.dataset.tema }); }; });
    var meses = meses12();
    var sA = meses.map(function (m) { return D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && x.area === nome; }).length; });
    var sM = meses.map(function (m) { return +(D.MENCOES.filter(function (x) { return x.m === m && isNeg(x); }).length / D.AREAS.length).toFixed(1); });
    chart($('ch-area'), {
      grid: { left: 4, right: 12, top: 18, bottom: 4, containLabel: true },
      tooltip: Object.assign({ trigger: 'axis' }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: meses.map(function (m) { return mesTxt(m); }) }, EIXO),
      yAxis: Object.assign({ type: 'value', min: 0, splitNumber: 3, axisLabel: { color: '#8F8D8A', fontSize: 12 } }, GRELHA),
      series: [
        { name: 'Store average', type: 'line', smooth: 0.35, smoothMonotone: 'x', data: sM, symbol: 'none', lineStyle: { width: 1.5, type: [4, 3], color: '#9A9895' } },
        { name: nome, type: 'line', smooth: 0.35, smoothMonotone: 'x', data: sA, symbol: 'circle', symbolSize: 6, lineStyle: { width: 2.5, color: '#005555' }, itemStyle: { color: '#FFFFFF', borderColor: '#005555', borderWidth: 2 },
          areaStyle: window.echarts ? { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(0,85,85,.14)' }, { offset: 1, color: 'rgba(0,85,85,0)' }]) } : null },
      ],
    });
  }

  // ======================================================================
  // FONTES
  // ======================================================================
  var API = [
    { nome: 'Google reviews', logo: LOGO.Google, via: 'Google Business Profile API', estado: 'In the MVP', cls: 'ok',
      campos: ['Author name', 'Stars 1 to 5', 'Review text', 'Created and updated', 'Our reply'],
      precisa: ['Access request approved by Google (up to 14 days)', 'Manager access to the 35 store profiles, today held with the agency'],
      nao: 'reviews of profiles we do not manage. Replying from here is possible later.' },
    { nome: 'Jira', logo: LOGO.Jira, via: 'Jira Cloud REST API, JQL search', estado: 'Later phase', cls: 'dashed',
      campos: ['Key', 'Summary', 'Description', 'Status', 'Priority', 'Assignee', 'Custom fields (store, topic)'],
      precisa: ['A service account with an API token', 'The complaints project and its fields confirmed'],
      nao: 'calls straight from the browser.' },
    { nome: 'Facebook', logo: LOGO.Facebook, via: 'Graph API, Pages', estado: 'Later phase', cls: 'dashed',
      campos: ['Comments on our posts', 'Recommendations: yes or no', 'Recommendation text'],
      precisa: ['A Brisa Meta app with the page permissions', 'Meta App Review before going live'],
      nao: 'posts by other people or groups outside our page.' },
    { nome: 'Instagram', logo: LOGO.Instagram, via: 'Instagram Graph API', estado: 'Later phase', cls: 'dashed',
      campos: ['Comments on our posts', 'Replies', '@mentions of our account'],
      precisa: ['The same Meta app', 'The professional account linked to the Facebook page'],
      nao: 'comments on other accounts\' posts, Stories and private accounts.' },
  ];
  function pgFontes() {
    var g = D.MENCOES.length;
    var h = '<div class="page-head"><div><h1>Sources</h1><p class="meta">Where the reviews come from, how they arrive and how they are read</p></div></div>' +
      '<section class="panel"><div class="tbl-wrap"><table class="tbl" style="min-width:860px"><thead><tr><th>Source</th><th class="num">Reviews</th><th>Period covered</th><th>Last sync</th><th>Connection</th></tr></thead><tbody>' +
      '<tr><td><span class="src-name"><span class="lg"><img class="src-logo" src="' + LOGO.Google + '" alt=""></span><span><span class="strong">Google reviews</span><span class="sub">Google Business Profile API · 35 store profiles · every night at 02:00</span></span></span></td>' +
      '<td class="num strong">' + nf(g) + '</td><td>Dec 2023 – Nov 2026</td><td>Today, 02:14</td><td><span class="badge ok">Connected</span></td></tr>' +
      D.FONTES.filter(function (f) { return f.fase === 'later'; }).map(function (f) {
        return '<tr class="later"><td><span class="src-name"><span class="lg">' + logoFonte(f) + '</span><span><span class="strong">' + esc(f.nome) + '</span><span class="sub">' + (f.id === 'jira' ? 'Complaints project, Jira Cloud' : 'Comments and recommendations, Meta') + '</span></span></span></td>' +
          '<td class="num">–</td><td>–</td><td>–</td><td><span class="badge dashed">Later phase</span></td></tr>';
      }).join('') + '</tbody></table></div></section>';

    // How the MVP runs, end to end
    h += '<section class="panel api-panel"><div class="panel-head"><h2>How the MVP works</h2><p>Everything runs in Brisa\'s Azure, in the EU. This site only reads the results.</p></div>' +
      '<ol class="api-flow" aria-label="How the reviews reach this site">' +
      '<li><b>Google Business Profile</b><span>Reviews and replies of the 35 stores</span></li>' +
      '<li><b>Nightly sync</b><span>Azure Functions at 02:00. Keys stay in Key Vault</span></li>' +
      '<li><b>AI reading, EU</b><span>Azure OpenAI gets the text only: topic, sentiment, translation</span></li>' +
      '<li><b>This site</b><span>Microsoft login, a view per team, alerts by email and Teams</span></li></ol>' +
      '<div class="api-grid">' + API.map(function (a) {
        return '<article class="api-card' + (a.cls === 'dashed' ? ' later' : '') + '"><header><img src="' + a.logo + '" alt=""><div><h3>' + a.nome + '</h3><p>' + a.via + '</p></div><span class="badge ' + a.cls + '">' + a.estado + '</span></header>' +
          '<p class="api-k">Data we get</p><ul class="api-chips">' + a.campos.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
          '<p class="api-k">What it takes</p><ul class="api-list">' + a.precisa.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
          '<p class="api-no"><b>Not available:</b> ' + a.nao + '</p></article>';
      }).join('') + '</div>' +
      '<p class="api-foot">Google Analytics only measures website traffic, so it is not a source of reviews. Jira, Facebook and Instagram join after the MVP, through the same nightly job.</p></section>';

    h += '<div class="two-col" style="margin-top:20px"><section class="panel"><div class="panel-head"><h2>Load history</h2><p>Once, before go-live</p></div><div class="panel-body">' +
      '<p class="load-note">The agency that runs the Google profiles exports the past reviews of the 35 stores. That file fills the first three years; after it, the nightly sync keeps the data up to date.</p>' +
      '<label class="drop" id="drop" for="ficheiros">' + ic('nuvem') + '<b>Drag the agency export here</b><p>Or click to choose. Accepts .xlsx and .csv. In this prototype the file is read on this computer and nothing is sent anywhere.</p><input id="ficheiros" type="file" multiple accept=".xlsx,.xls,.csv" class="sr"></label>' +
      '<ul class="file-list" id="file-list"></ul></div></section>' +
      '<section class="panel"><div class="panel-head"><h2>How reviews are read</h2><p>The same rules for every store</p></div><div class="panel-body"><dl class="rules">' +
      '<dt>Topic</dt><dd>The AI picks one of the 12 VoC drivers, plus Price and Refunds and invoicing. Anything that does not fit goes to Other.</dd>' +
      '<dt>Sentiment</dt><dd>From the stars (1–2 negative, 3 mixed, 4–5 positive), checked by the AI against the text.</dd>' +
      '<dt>Translation</dt><dd>Every review is shown in English. The original stays one click away, and replies go out in the customer\'s language.</dd>' +
      '<dt><span class="grav alta"><i></i></span>High severity</dt><dd>A 1-star review, or a legal, safety or reputational risk.</dd>' +
      '<dt><span class="grav media"><i></i></span>Medium severity</dt><dd>A specific complaint about the store.</dd>' +
      '<dt>' + ic('cadeado') + 'Privacy</dt><dd>Only the review text goes to the AI. Authors are kept as initials, and reviews older than three years are deleted.</dd>' +
      '</dl></div></section></div>';
    return h;
  }
  function ligarFontes() {
    var drop = $('drop'), inp = $('ficheiros');
    function listar(files) {
      var todos = Array.prototype.slice.call(files || []);
      var arr = todos.filter(function (f) { return /\.(xlsx|xls|csv)$/i.test(f.name); });
      var fora = todos.length - arr.length;
      $('file-list').innerHTML = arr.map(function (f) {
        return '<li><b>' + esc(f.name) + '</b><span class="tnum">' + nf(f.size / 1024, 0) + ' KB</span></li>';
      }).join('') + (arr.length ? '<li><span>In this prototype the file is listed but not imported. In the MVP it is loaded once into the database.</span></li>' : '');
      if (fora) toast(fora === 1 ? 'One file was skipped. Only .xlsx and .csv are accepted.' : fora + ' files were skipped. Only .xlsx and .csv are accepted.', 'erro');
      else if (arr.length) toast(arr.length === 1 ? '1 file added.' : arr.length + ' files added.');
    }
    inp.onchange = function () { listar(inp.files); };
    ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
    drop.addEventListener('drop', function (e) { listar(e.dataTransfer.files); });
  }

  // ======================================================================
  // ALERTAS
  // ======================================================================
  function pgAlertas() {
    var nLow = ALERTAS.filter(function (a) { return a.tipo === 'low'; }).length, nDrop = ALERTAS.length - nLow;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    return '<div class="page-head"><div><h1>Alerts</h1><p class="meta" id="al-meta">Last 30 days · <b class="tnum">' + nf(ALERTAS.length) + '</b> alerts sent</p></div></div>' +
      '<div class="rule-grid">' +
      '<article class="rule"><span class="al-ic big" aria-hidden="true">1–2★</span><div><h2>Low rating</h2><p>A review with 1 or 2 stars. Sent the morning after it is collected.</p>' +
      '<ul class="rule-to"><li>Email to the store manager</li><li>Teams message to Operations</li></ul></div><b class="rule-n tnum">' + nf(nLow) + '</b></article>' +
      '<article class="rule"><span class="al-ic big queda" aria-hidden="true">↓</span><div><h2>Rating drop</h2><p>A store\'s last 30 days average at least 0.4 below the 90 days before, with 8 or more reviews in each.</p>' +
      '<ul class="rule-to"><li>Teams message to Operations</li><li>Teams message to Management</li></ul></div><b class="rule-n tnum">' + nf(nDrop) + '</b></article></div>' +
      '<div class="toolbar"><label class="sr" for="al-tipo">Alert type</label><select class="select" id="al-tipo">' + opt('', 'All alerts', st.alertTipo) + opt('low', 'Low rating', st.alertTipo) + opt('drop', 'Rating drop', st.alertTipo) + '</select>' +
      '<label class="sr" for="al-loja">Store</label><select class="select" id="al-loja">' + opt('', 'All stores', st.area) + D.AREAS.map(function (a) { return opt(a, a, st.area); }).join('') + '</select></div>' +
      '<section class="panel"><div class="tbl-wrap" id="al-tabela"></div></section>';
  }
  function desenharAlertas() {
    var el = $('al-tabela'); if (!el) return;
    var lista = ALERTAS.filter(function (a) { return (!st.alertTipo || a.tipo === st.alertTipo) && (!st.area || a.loja === st.area); });
    $('al-meta').innerHTML = 'Last 30 days · <b class="tnum">' + nf(lista.length) + '</b> ' + (lista.length === 1 ? 'alert' : 'alerts') + ' sent';
    if (!lista.length) {
      el.innerHTML = vazio('No alerts for this choice', 'No alert of this type was sent for ' + esc(st.area || 'these stores') + ' in the last 30 days.', 'Show all alerts');
      el.querySelector('[data-limpar]').onclick = function () { st.alertTipo = ''; st.area = ''; render(); };
      return;
    }
    el.innerHTML = '<table class="tbl alerts" style="min-width:980px"><colgroup><col style="width:118px"><col style="width:138px"><col style="width:156px"><col><col style="width:196px"><col style="width:148px"></colgroup><thead><tr><th>Sent</th><th>Type</th><th>Store</th><th>What happened</th><th>Sent to</th><th>Status</th></tr></thead><tbody>' +
      lista.map(function (a) {
        var e = estadoAlerta(a);
        var oque = a.tipo === 'low' ? estrelas(a.x.estrelas) + ' <span class="al-txt">' + esc(a.x.texto) + '</span>' : 'Average ' + nf(a.de, 1) + ' → <b class="bad-txt">' + nf(a.para, 1) + '</b> <span class="al-sub">(' + a.n + ' reviews in 30 days)</span>';
        return '<tr class="row-link" tabindex="0" ' + (a.tipo === 'low' ? 'data-abrir="' + a.x.id + '"' : 'data-loja="' + esc(a.loja) + '"') + '>' +
          '<td class="tnum ell" style="color:var(--muted)">' + a.data.getDate() + ' ' + MES[a.data.getMonth()] + ', 02:' + String(10 + (a.loja.length * 7) % 40) + '</td>' +
          '<td><span class="al-type"><span class="al-ic' + (a.tipo === 'drop' ? ' queda' : '') + '" aria-hidden="true">' + (a.tipo === 'drop' ? '↓' : a.x.estrelas + '★') + '</span>' + (a.tipo === 'drop' ? 'Rating drop' : 'Low rating') + '</span></td>' +
          '<td class="ell">' + esc(a.loja) + '</td><td class="txt">' + oque + '</td>' +
          '<td class="to">' + destinatarios(a).map(function (d) { return '<span>' + esc(d) + '</span>'; }).join('') + '</td>' +
          '<td><span class="badge ' + e.cls + '">' + e.t + '</span></td></tr>';
      }).join('') + '</tbody></table>';
    $$('tr[data-abrir], tr[data-loja]', el).forEach(function (tr) {
      var go = function () { if (tr.dataset.abrir) abrirGaveta(tr.dataset.abrir); else irArea(tr.dataset.loja); };
      tr.onclick = go; tr.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
  }
  function ligarAlertas() {
    $('al-tipo').onchange = function (e) { st.alertTipo = e.target.value; desenharAlertas(); };
    $('al-loja').onchange = function (e) { st.area = e.target.value; desenharAlertas(); };
    desenharAlertas();
  }

  // ======================================================================
  // EXPORT: the Overview as an editable PowerPoint (native charts, tables and text boxes)
  // Uses PptxGenJS (MIT), loaded only when someone exports.
  // ======================================================================
  var snap = null;
  function carregarScript(src) {
    return new Promise(function (res, rej) {
      if (window.PptxGenJS) return res();
      var sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc);
    });
  }
  function exportarPptx() {
    if (!snap) return;
    aCarregar('Preparing the PowerPoint');
    carregarScript('js/vendor/pptxgen.bundle.js')
      .then(construirPptx)
      .then(function () { pronto(); toast('PowerPoint downloaded.'); },
        function (e) { pronto(); toast('Could not create the PowerPoint. Try again.', 'erro'); if (window.console) console.error(e); });
  }
  function logoDataUrl() {
    try {
      var img = document.querySelector('.brand img'), c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0);
      return { data: c.toDataURL('image/png'), r: img.naturalHeight / img.naturalWidth };
    } catch (e) { return null; } // opened from disk: the browser blocks reading the image
  }
  function construirPptx() {
    var S = snap, j = S.j;
    var C = { ink: '1E1E1E', ink2: '484747', muted: '6E6D6B', line: 'E9E7E3', surf: 'F6F4F2', teal: '005555', teal50: 'E8F3F3', pink: 'B62454', good: '1B7A4B', bad: 'B3261E', red: 'C2362E', grey: '9A9895' };
    var F = 'Noto Sans';
    var pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
    pptx.author = 'Colibri · Google reviews';
    pptx.title = 'Google reviews · Overview';
    var sub = areaTxt() + ' · ' + periodoTxt(j);
    var logo = logoDataUrl();
    var mesesTxt = S.meses.map(function (m) { return mesTxt(m); });
    var EIXOS = { fontFace: F, catAxisLabelColor: C.muted, valAxisLabelColor: C.muted, catAxisLabelFontSize: 10, valAxisLabelFontSize: 10, catAxisLineShow: false, valAxisLineShow: false,
      valGridLine: { color: 'E4E1DC', size: 0.5 }, catGridLine: { style: 'none' }, legendFontSize: 10, legendColor: C.ink2, legendFontFace: F };
    function deltaCor(d) { return d.cls === 'good' ? C.good : d.cls === 'bad' ? C.bad : C.muted; }
    function deltaTxt(d) { return d.txt === 'no comparison' ? 'No comparison' : d.txt === 'no change' ? 'No change' : d.txt.replace('↑ ', '+').replace('↓ ', '−'); }
    function cabecalho(sl, t, n) {
      sl.background = { color: 'FFFFFF' };
      sl.addText(t, { x: 0.6, y: 0.35, w: 9.5, h: 0.6, fontFace: F, fontSize: 24, bold: true, color: C.ink, margin: 0 });
      sl.addText(sub, { x: 0.6, y: 0.92, w: 9.5, h: 0.35, fontFace: F, fontSize: 13, color: C.muted, margin: 0 });
      if (logo) sl.addImage({ data: logo.data, x: 11.45, y: 0.4, w: 1.3, h: 1.3 * logo.r });
      sl.addText(String(n), { x: 12.2, y: 7.0, w: 0.6, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, align: 'right', margin: 0 });
    }
    function kpi(sl, x, titulo, valor, d, antes) {
      sl.addShape(pptx.ShapeType.roundRect, { x: x, y: 1.55, w: 3.9, h: 1.55, fill: { color: C.surf }, line: { color: C.surf }, rectRadius: 0.18 });
      sl.addText(titulo, { x: x + 0.25, y: 1.7, w: 3.4, h: 0.3, fontFace: F, fontSize: 13, color: C.ink2, margin: 0 });
      sl.addText([{ text: valor, options: { fontSize: 30, bold: true, color: C.ink } }, { text: '   ' + deltaTxt(d), options: { fontSize: 14, bold: true, color: deltaCor(d) } }],
        { x: x + 0.25, y: 2.05, w: 3.4, h: 0.6, fontFace: F, margin: 0, valign: 'middle' });
      sl.addText(antes, { x: x + 0.25, y: 2.68, w: 3.4, h: 0.3, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });
    }
    var n = 1;

    // 1. Cover
    var sl = pptx.addSlide(); sl.background = { color: 'FFFFFF' };
    if (logo) sl.addImage({ data: logo.data, x: 0.8, y: 0.8, w: 2.4, h: 2.4 * logo.r });
    sl.addText('Google reviews', { x: 0.8, y: 2.6, w: 11, h: 0.9, fontFace: F, fontSize: 40, bold: true, color: C.ink, margin: 0 });
    sl.addText('Overview · ' + sub, { x: 0.8, y: 3.5, w: 11, h: 0.5, fontFace: F, fontSize: 18, color: C.ink2, margin: 0 });
    sl.addText('Google reviews of the 35 Colibri stores · ' + equipa().id + ' view · exported ' + dataLonga({ m: 23, dia: HOJE.getDate() }), { x: 0.8, y: 6.6, w: 11, h: 0.35, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });
    sl.addShape(pptx.ShapeType.rect, { x: 0, y: 7.38, w: 13.33, h: 0.12, fill: { color: C.teal }, line: { color: C.teal } });

    // 2. Headline numbers and trends
    sl = pptx.addSlide(); cabecalho(sl, 'Headline numbers', ++n);
    var k = S.k, kp = S.kp;
    var ant = function (v) { return S.semComp ? 'Whole history' : v + ' ' + S.antTxt; };
    kpi(sl, 0.6, '1–2 star reviews', nf(k.neg), delta(k.neg, kp.neg, false, 'rel'), ant(nf(kp.neg)));
    kpi(sl, 4.72, 'Reviews', nf(k.total), delta(k.total, kp.total, null, 'rel'), ant(nf(kp.total)));
    kpi(sl, 8.84, 'Google rating', k.rating == null ? '–' : nf(k.rating, 1), delta(k.rating, kp.rating, true, 'dec'), nf(k.nReviews) + ' reviews' + (kp.rating == null || S.semComp ? '' : ' · ' + nf(kp.rating, 1) + ' ' + S.antTxt));
    sl.addText('1–2 star reviews per month', { x: 0.6, y: 3.4, w: 6, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    sl.addChart(pptx.ChartType.bar, [{ name: '1–2 star reviews', labels: mesesTxt, values: S.porMes }], Object.assign({}, EIXOS,
      { x: 0.6, y: 3.75, w: 6, h: 3.1, barDir: 'col', barGapWidthPct: 45, chartColors: [C.teal], showLegend: false, showValue: false }));
    sl.addText('Average Google rating per month', { x: 6.9, y: 3.4, w: 5.8, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    var rat = (S.rating || []).map(function (v) { return v == null ? 0 : v; });
    sl.addChart(pptx.ChartType.line, [{ name: 'Google rating', labels: mesesTxt, values: rat }], Object.assign({}, EIXOS,
      { x: 6.9, y: 3.75, w: 5.8, h: 3.1, chartColors: [C.teal], lineSize: 2, lineDataSymbol: 'none', showLegend: false, valAxisMinVal: 1, valAxisMaxVal: 5, valAxisMajorUnit: 1, valAxisLabelFormatCode: '0.0' }));

    // 3. Ratings, and which stores
    sl = pptx.addSlide(); cabecalho(sl, 'Ratings and stores', ++n);
    sl.addText('Reviews by stars', { x: 0.6, y: 1.55, w: 5.8, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    var di = S.dist.slice().reverse(); // 1 star at the bottom of the chart, 5 at the top
    sl.addChart(pptx.ChartType.bar, [{ name: 'Reviews', labels: di.map(function (d) { return d.n + ' ★'; }), values: di.map(function (d) { return d.c; }) }], Object.assign({}, EIXOS,
      { x: 0.6, y: 1.9, w: 5.8, h: 2.6, barDir: 'bar', barGapWidthPct: 45, chartColors: di.map(function (d) { return d.n <= 2 ? C.bad : C.teal; }), showLegend: false, showValue: true, dataLabelColor: C.ink2, dataLabelFontSize: 10, dataLabelPosition: 'outEnd', valAxisHidden: true, valGridLine: { style: 'none' } }));
    sl.addTable([[{ text: 'Stars', options: { bold: true, color: C.muted } }, { text: 'Reviews', options: { bold: true, color: C.muted, align: 'right' } }, { text: 'Share', options: { bold: true, color: C.muted, align: 'right' } }]].concat(
      S.dist.map(function (d) { return [d.n === 1 ? '1 star' : d.n + ' stars', { text: nf(d.c), options: { align: 'right' } }, { text: nf(d.c / Math.max(1, k.total) * 100) + '%', options: { align: 'right' } }]; })),
      { x: 0.6, y: 4.7, w: 5.8, colW: [3.2, 1.3, 1.3], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.34 });
    sl.addText('1–2 star reviews, top 12 stores', { x: 6.9, y: 1.55, w: 5.8, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    var pa = S.porArea.slice(0, 12).reverse();
    sl.addChart(pptx.ChartType.bar, [{ name: '1–2 star reviews', labels: pa.map(function (x) { return x.a; }), values: pa.map(function (x) { return x.n; }) }], Object.assign({}, EIXOS,
      { x: 6.9, y: 1.9, w: 5.8, h: 5.0, barDir: 'bar', barGapWidthPct: 55, chartColors: [C.teal], showLegend: false, showValue: true, dataLabelColor: C.ink2, dataLabelFontSize: 10, dataLabelPosition: 'outEnd', valAxisHidden: true, valGridLine: { style: 'none' } }));

    // 4. Replies
    sl = pptx.addSlide(); cabecalho(sl, 'Replies by month', ++n);
    var tR = soma(S.resp, function (v) { return v; }), tS = soma(S.sem, function (v) { return v; });
    sl.addText('Reviews with 1 to 3 stars, last 12 months. ' + nf(tR / Math.max(1, tR + tS) * 100) + '% replied.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
    sl.addChart(pptx.ChartType.bar, [{ name: 'Replied', labels: mesesTxt, values: S.resp }, { name: 'No reply', labels: mesesTxt, values: S.sem }], Object.assign({}, EIXOS,
      { x: 0.6, y: 2.0, w: 12.1, h: 4.9, barDir: 'col', barGrouping: 'stacked', barGapWidthPct: 50, chartColors: ['2E8B57', 'E5807A'], showLegend: true, legendPos: 't' }));

    // 5. Topics
    sl = pptx.addSlide(); cabecalho(sl, '1–2 star reviews by topic', ++n);
    var hd = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
    sl.addTable([[hd('Topic'), hd('1–2★ reviews', 'right'), hd('vs previous period', 'right'), hd('Avg ★', 'right'), hd('VoC NPS', 'right')]].concat(S.temas.map(function (x) {
      return [x.t.nome, { text: String(x.n), options: { align: 'right', bold: true } },
        { text: S.semComp ? '–' : x.d === 0 ? 'No change' : (x.d > 0 ? '+' : '−') + Math.abs(x.d), options: { align: 'right', color: S.semComp ? C.muted : x.d > 0 ? C.bad : x.d < 0 ? C.good : C.muted } },
        { text: x.med == null ? '–' : nf(x.med, 1), options: { align: 'right' } },
        { text: x.t.nps == null ? '–' : String(x.t.nps), options: { align: 'right' } }];
    })), { x: 0.6, y: 1.6, w: 12.1, colW: [5.1, 1.9, 2.1, 1.4, 1.6], fontFace: F, fontSize: 14, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.5, valign: 'middle' });

    // 6. What changed
    sl = pptx.addSlide(); cabecalho(sl, 'What changed', ++n);
    if (S.sinal) {
      sl.addText(S.sinal.t.curto + ' at ' + S.sinal.a, { x: 0.6, y: 1.5, w: 8, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: C.ink, margin: 0 });
      sl.addText(S.frase, { x: 0.6, y: 1.95, w: 8, h: 0.7, fontFace: F, fontSize: 13, color: C.ink2, margin: 0, valign: 'top' });
      sl.addChart(pptx.ChartType.line, [{ name: S.sinal.a, labels: mesesTxt, values: S.sA || [] }, { name: 'Store average', labels: mesesTxt, values: S.sM || [] }], Object.assign({}, EIXOS,
        { x: 0.6, y: 2.75, w: 8, h: 4.15, chartColors: [C.red, C.grey], lineSize: 2, lineDataSymbol: 'none', showLegend: true, legendPos: 't', valAxisMinVal: 0 }));
    } else {
      sl.addText(S.semComp ? 'Pick a shorter period to compare.' : 'No clear increase in this period.', { x: 0.6, y: 1.5, w: 8, h: 0.45, fontFace: F, fontSize: 18, bold: true, color: C.ink, margin: 0 });
    }
    sl.addText('Also this period', { x: 9.0, y: 1.5, w: 3.7, h: 0.35, fontFace: F, fontSize: 13, bold: true, color: C.muted, margin: 0 });
    sl.addText(S.outros.length ? S.outros.map(function (t) { return { text: t, options: { bullet: true, paraSpaceAfter: 10 } }; }) : [{ text: 'Nothing else stood out.' }],
      { x: 9.0, y: 1.9, w: 3.7, h: 5.0, fontFace: F, fontSize: 13, color: C.ink, valign: 'top', margin: 0 });

    // 7. Latest comments
    sl = pptx.addSlide(); cabecalho(sl, 'Latest reviews', ++n);
    S.vozes.forEach(function (x, i) {
      var xx = 0.6 + i * 4.12, neg = x.sentimento === 'negative', pos = x.sentimento === 'positive';
      sl.addShape(pptx.ShapeType.roundRect, { x: xx, y: 1.6, w: 3.95, h: 4.6, fill: { color: neg ? 'FBEFED' : pos ? 'EEF7F1' : C.surf }, line: { color: neg ? 'F3D6D2' : pos ? 'D5EBDD' : C.line }, rectRadius: 0.18 });
      sl.addText((pos ? 'PRAISE' : neg ? 'LOW RATING' : 'MIXED') + ' · ' + nEstrelas(x.estrelas).toUpperCase(), { x: xx + 0.3, y: 1.85, w: 3.4, h: 0.3, fontFace: F, fontSize: 11, bold: true, color: neg ? C.bad : pos ? C.good : C.muted, margin: 0 });
      sl.addText(x.texto, { x: xx + 0.3, y: 2.3, w: 3.4, h: 2.6, fontFace: F, fontSize: 16, color: C.ink, valign: 'top', margin: 0 });
      sl.addText(x.area + ' · ' + x.autor, { x: xx + 0.3, y: 5.15, w: 3.4, h: 0.3, fontFace: F, fontSize: 12, bold: true, color: C.ink, margin: 0 });
      sl.addText(tema(x.tema).curto + ' · ' + quando(x) + (x.original ? ' · translated from ' + LINGUA[x.lingua] : '') + ' · ' + x.id, { x: xx + 0.3, y: 5.45, w: 3.4, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    });

    var nome = 'Colibri Google reviews - Overview - ' + (st.area || 'All stores') + ' - ' + periodoTxt(j).replace(/[^\w\s–-]/g, '') + '.pptx';
    return pptx.writeFile({ fileName: nome });
  }

  // ======================================================================
  // MENUS: select-only combobox (W3C ARIA Authoring Practices pattern)
  // The native <select> stays in the page, hidden, as the source of truth.
  // The menu sets its value and fires 'change', so the existing handlers keep working.
  // ======================================================================
  var ddAberto = null, ddSeq = 0;
  var CHEV = '<svg class="dd-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  function textoLabel(sel) {
    if (sel.dataset.label) return sel.dataset.label;
    var l = sel.id && document.querySelector('label[for="' + sel.id + '"]');
    return l ? l.textContent.trim() : '';
  }
  var NAO_FILTRO = { 'me-equipa': 1, 'dr-estado': 1, 'c-agrupar': 1, 'a-ordem': 1 };
  function melhorarSelects(root) {
    $$('select.select', root).forEach(function (sel) {
      if (sel._dd) return;
      var id = 'dd' + (++ddSeq), nome = textoLabel(sel);
      var dd = document.createElement('div');
      dd.className = 'dd' + (sel.classList.contains('pill') ? ' dd-pill' : '') + (sel.classList.contains('mini') ? ' dd-mini' : '');
      var btn = document.createElement('div');
      btn.className = sel.className.replace(/\bdd-native\b/, '') + ' dd-btn';
      btn.tabIndex = 0;
      btn.setAttribute('role', 'combobox');
      btn.setAttribute('aria-haspopup', 'listbox');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', id + '-l');
      btn.setAttribute('aria-label', nome);
      var list = document.createElement('div'), pesq = sel.dataset.busca, input = null;
      list.className = 'dd-list' + (pesq ? ' com-busca' : ''); list.tabIndex = -1;
      var opcoesHtml = Array.prototype.map.call(sel.options, function (o, i) {
        return '<div class="dd-opt" role="option" id="' + id + '-' + i + '" data-i="' + i + '" data-txt="' + esc(semAcentos(o.textContent)) + '" aria-selected="false"><span>' + esc(o.textContent) + '</span>' + ic('certo').replace('<svg', '<svg class="ck"') + '</div>';
      }).join('');
      if (pesq) {
        // Searchable menu (stores): a text box on top filters the options as you type
        list.innerHTML = '<div class="dd-search">' + ic('lupa') + '<input type="text" class="dd-q" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="' + id + '-l" aria-label="' + esc(pesq) + '" placeholder="' + esc(pesq) + '" autocomplete="off" spellcheck="false"></div>' +
          '<div class="dd-opts" role="listbox" id="' + id + '-l" aria-label="' + esc(nome) + '">' + opcoesHtml + '</div><p class="dd-none" hidden>No store found</p>';
        input = list.querySelector('.dd-q');
      } else {
        list.id = id + '-l'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', nome);
        list.innerHTML = opcoesHtml;
      }
      sel.parentNode.insertBefore(dd, sel);
      dd.appendChild(btn); dd.appendChild(list); dd.appendChild(sel);
      sel.classList.add('dd-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
      sel._dd = { btn: btn };

      var ativo = sel.selectedIndex, busca = '', tBusca;
      function opts() { return $$('.dd-opt', list).filter(function (x) { return !x.hidden; }); }
      function idx() { var o = opts()[ativo]; return o ? +o.dataset.i : sel.selectedIndex; }
      function filtrarOpts() {
        var q = semAcentos(input.value.trim()), n = 0;
        $$('.dd-opt', list).forEach(function (x) { var ok = !q || x.dataset.txt.indexOf(q) >= 0; x.hidden = !ok; if (ok) n++; });
        list.querySelector('.dd-none').hidden = n > 0;
        if (n) marcar(0); else { ativo = -1; input.removeAttribute('aria-activedescendant'); }
      }
      function pintar() {
        var o = sel.options[sel.selectedIndex];
        btn.innerHTML = '<span class="dd-val">' + esc(o ? o.textContent : '') + '</span>' + CHEV;
        // A filter that is not on its default is marked, so it is clear the data is narrowed
        var padrao = sel.dataset.padrao != null ? sel.dataset.padrao : (sel.options[0] ? sel.options[0].value : '');
        var ligado = !NAO_FILTRO[sel.id] && sel.value !== padrao;
        btn.classList.toggle('is-set', ligado); dd.classList.toggle('is-set', ligado);
        opts().forEach(function (x, i) { x.classList.toggle('is-value', i === sel.selectedIndex); });
      }
      function marcar(i) {
        var os = opts(); if (!os.length) return;
        ativo = Math.max(0, Math.min(os.length - 1, i));
        $$('.dd-opt', list).forEach(function (x) { x.classList.toggle('active', false); x.setAttribute('aria-selected', 'false'); });
        os[ativo].classList.add('active'); os[ativo].setAttribute('aria-selected', 'true');
        (input || btn).setAttribute('aria-activedescendant', os[ativo].id);
        var o = os[ativo], topo = input ? list.querySelector('.dd-search').offsetHeight : 0;
        if (o.offsetTop - topo < list.scrollTop) list.scrollTop = o.offsetTop - topo - 6;
        else if (o.offsetTop + o.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = o.offsetTop + o.offsetHeight - list.clientHeight + 6;
      }
      function abrir(i) {
        if (ddAberto && ddAberto.dd !== dd) ddAberto.fechar();
        if (!dd.classList.contains('open')) {
          dd.classList.remove('up', 'right');
          dd.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
          // Open below unless there is no room; align right if it would leave the screen
          var r = btn.getBoundingClientRect(), baixo = window.innerHeight - r.bottom, alto = Math.min(320, list.scrollHeight + 16);
          dd.classList.toggle('up', baixo < alto && r.top > baixo);
          dd.classList.toggle('right', r.left + Math.max(list.offsetWidth, r.width) > document.documentElement.clientWidth - 8);
          var host = dd.closest('.w, .page-head, .toolbar, .area-top'); if (host) host.classList.add('dd-host');
          ddAberto = { dd: dd, fechar: fechar };
          if (input) { input.value = ''; filtrarOpts(); list.scrollTop = 0; input.focus({ preventScroll: true }); }
        }
        marcar(i == null ? sel.selectedIndex : i);
      }
      function fechar() {
        dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.removeAttribute('aria-activedescendant');
        var host = dd.closest('.dd-host'); if (host) host.classList.remove('dd-host');
        if (ddAberto && ddAberto.dd === dd) ddAberto = null;
      }
      function escolher(i, manterFoco) {
        var mudou = i !== sel.selectedIndex, tinhaFoco = document.activeElement === btn || (!!input && document.activeElement === input);
        sel.selectedIndex = i; pintar(); fechar();
        if (tinhaFoco && input && document.body.contains(btn)) btn.focus();
        if (!mudou) return;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        // If the page was redrawn, put focus back on the same menu
        if (manterFoco && tinhaFoco && !document.body.contains(btn) && sel.id) {
          var n = document.getElementById(sel.id); if (n && n._dd) n._dd.btn.focus();
        }
      }
      function procurar(ch) {
        clearTimeout(tBusca); tBusca = setTimeout(function () { busca = ''; }, 600);
        busca += ch.toLowerCase();
        var os = opts(), n = os.length, de = busca.length === 1 ? ativo + 1 : ativo;
        for (var k = 0; k < n; k++) { var i = (de + k) % n; if (os[i].textContent.trim().toLowerCase().indexOf(busca) === 0) return i; }
        return null;
      }
      btn.addEventListener('keydown', function (e) {
        var k = e.key, n = sel.options.length, letra = k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (!dd.classList.contains('open')) {
          if (k === 'ArrowDown' || k === 'Enter' || k === ' ') { e.preventDefault(); abrir(); }
          else if (k === 'ArrowUp' || k === 'Home') { e.preventDefault(); abrir(0); }
          else if (k === 'End') { e.preventDefault(); abrir(n - 1); }
          else if (letra && input) { e.preventDefault(); abrir(); input.value = k; filtrarOpts(); }
          else if (letra) { var f = procurar(k); abrir(f == null ? undefined : f); }
          return;
        }
        if (k === 'Enter' || k === ' ' || (k === 'ArrowUp' && e.altKey)) { e.preventDefault(); escolher(idx(), true); }
        else if (k === 'Tab') escolher(idx(), false);
        else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); }
        else if (k === 'ArrowDown') { e.preventDefault(); marcar(ativo + 1); }
        else if (k === 'ArrowUp') { e.preventDefault(); marcar(ativo - 1); }
        else if (k === 'Home') { e.preventDefault(); marcar(0); }
        else if (k === 'End') { e.preventDefault(); marcar(n - 1); }
        else if (k === 'PageDown') { e.preventDefault(); marcar(ativo + 10); }
        else if (k === 'PageUp') { e.preventDefault(); marcar(ativo - 10); }
        else if (letra) { var f2 = procurar(k); if (f2 != null) marcar(f2); }
      });
      btn.addEventListener('click', function () { if (dd.classList.contains('open')) fechar(); else abrir(); });
      btn.addEventListener('blur', function () { setTimeout(function () { if (dd.classList.contains('open') && !dd.contains(document.activeElement) && document.activeElement !== document.body) fechar(); }, 0); });
      list.addEventListener('mousedown', function (e) { if (e.target !== input) e.preventDefault(); }); // keeps focus on the combobox
      list.addEventListener('pointermove', function (e) { var o = e.target.closest('.dd-opt'); if (o) { var k2 = opts().indexOf(o); if (k2 !== ativo) marcar(k2); } });
      if (input) {
        input.addEventListener('input', filtrarOpts);
        input.addEventListener('keydown', function (e) {
          var k = e.key, n = opts().length;
          if (k === 'ArrowDown') { e.preventDefault(); if (n) marcar(ativo + 1); }
          else if (k === 'ArrowUp') { e.preventDefault(); if (n) marcar(ativo - 1); }
          else if (k === 'PageDown') { e.preventDefault(); if (n) marcar(ativo + 10); }
          else if (k === 'PageUp') { e.preventDefault(); if (n) marcar(ativo - 10); }
          else if (k === 'Enter') { e.preventDefault(); if (n && ativo >= 0) escolher(idx(), true); }
          else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); fechar(); btn.focus(); }
          else if (k === 'Tab') { fechar(); }
        });
        input.addEventListener('blur', function () { setTimeout(function () { if (dd.classList.contains('open') && !dd.contains(document.activeElement) && document.activeElement !== document.body) fechar(); }, 0); });
      }
      list.addEventListener('click', function (e) { var o = e.target.closest('.dd-opt'); if (o) escolher(+o.dataset.i, true); });
      pintar();
    });
  }
  document.addEventListener('pointerdown', function (e) { if (ddAberto && !ddAberto.dd.contains(e.target)) ddAberto.fechar(); });
  window.addEventListener('resize', function () { if (ddAberto) ddAberto.fechar(); });

  // ======================================================================
  // Elementos fixos
  // ======================================================================
  // Toast: green with a tick when something worked, red with a cross when it failed
  function toast(msg, tipo) {
    var t = $('toast'), erro = tipo === 'erro';
    t.classList.toggle('is-error', erro); t.classList.toggle('is-ok', !erro);
    t.setAttribute('role', erro ? 'alert' : 'status');
    t.innerHTML = '<span class="toast-ic">' + ic(erro ? 'fechar' : 'certo') + '</span><span>' + esc(msg) + '</span>';
    entrar(t);
    clearTimeout(t._t); t._t = setTimeout(function () { sair(t, 250); }, 3000);
  }
  function fecharMenu() { $('sidebar').classList.remove('open'); if (!$('scrim').hidden) sair($('scrim'), 250); $('btn-menu').setAttribute('aria-expanded', 'false'); }
  $('btn-menu').onclick = function () { var o = !$('sidebar').classList.contains('open'); $('sidebar').classList.toggle('open', o); if (o) entrar($('scrim')); else sair($('scrim'), 250); this.setAttribute('aria-expanded', String(o)); };
  $('scrim').onclick = fecharMenu;


  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { charts.forEach(function (c) { c.resize(); }); }, 80); });
  window.addEventListener('hashchange', render);
  desenharEquipa();
  render();

  // Carregamento real: sai quando o primeiro ecrã está desenhado e os tipos de letra e imagens chegaram.
  // For other waits (e.g. reading files): aCarregar('Reading files') ... pronto().
  function aCarregar(txt) {
    var l = $('loader');
    $('loader-txt').textContent = txt || 'Loading';
    l.classList.remove('saindo'); l.style.opacity = ''; l.hidden = false;
    l.style.animation = 'none'; void l.offsetWidth; l.style.animation = '';
  }
  function pronto() {
    var l = $('loader');
    if (!l || l.hidden) return;
    var op = +getComputedStyle(l).opacity;
    if (!op) { l.hidden = true; return; }   // nunca chegou a aparecer: sai sem animação
    l.style.opacity = op; void l.offsetWidth; l.classList.add('saindo');
    setTimeout(function () { l.hidden = true; l.classList.remove('saindo'); l.style.opacity = ''; }, REDUZ ? 0 : 320);
  }
  window.colibriCarregamento = { mostrar: aCarregar, esconder: pronto };
  var carregou = new Promise(function (res) { if (document.readyState === 'complete') res(); else window.addEventListener('load', res); });
  var letras = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([carregou, letras]).then(pronto, pronto);
})();
