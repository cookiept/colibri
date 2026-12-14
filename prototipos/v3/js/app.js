/* Colibri · Customer feedback
   Clickable prototype of the VoC 360 view: Overview, Priorities, Stores (list and detail), Feedback and Method.
   Google reviews, the VoC survey (NPS), complaints and Facebook/Instagram comments in one shape.
   Classic script, no modules, so it opens with a double click. */
(function () {
  'use strict';

  var D = window.COLIBRI_DADOS;
  var HOJE = D.HOJE;
  var MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MES_LONGO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var LOGO = { Google: 'assets/logos/google.svg', Jira: 'assets/logos/jira.svg', Facebook: 'assets/logos/facebook.svg', Instagram: 'assets/logos/instagram.svg' };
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
    inquerito: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 11l2 2 4-4M9 17h6"/>',
    livro: '<path d="M6 3h11a2 2 0 0 1 2 2v15H8a2 2 0 0 1-2-2V3z"/><path d="M6 18a2 2 0 0 1 2-2h11M10 7h5M10 10h5"/>',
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
    periodo: 36, area: '', datas: { de: '2026-11-23', ate: '2026-11-29' },
    fb: { q: '', fonte: '', grav: '', tema: '', resp: '', agrupar: 'grav' },
    prio: { nivel: 'global', jornada: '', aberto: null, mais: 0, motivo: '' },
    ov: { vista: 'tempo', tema: '', media3: true, nivel: 'global', escala: 'pct', stema: '' },
    abertos: {}, mostrar: {}, drawer: null, original: false,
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
  var SEM_COMP = 36; // 'All time' is the whole history, so there is nothing to compare with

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
  // Fit a chart to its box only when the box really changed size; a needless resize cuts the drawing animation short
  function ajustar(c) {
    if (!c || c.isDisposed()) return;
    var d = c.getDom();
    if (Math.abs(d.clientWidth - c.getWidth()) > 1 || Math.abs(d.clientHeight - c.getHeight()) > 1) c.resize();
  }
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
  function mesesVista(j) { var a = []; for (var m = Math.max(-12, Math.min(12, j.desde)); m <= 23; m++) a.push(m); return a; }
  // Month labels: add the year when the chart spans more than 12 months
  function rotMeses(meses) { var longo = meses.length > 12; return meses.map(function (m) { return mesTxt(m, longo); }); }
  // A line in two layers: the months before the period are light, the period itself is in full colour
  function linhaPeriodo(nome, dados, cor, iSel, rotulo) {
    var base = { type: 'line', connectNulls: true, smooth: 0.25, smoothMonotone: 'x', symbol: 'circle', symbolSize: 8, showSymbol: false };
    // [month, value] pairs instead of leading nulls (ECharts misplaces the end label when a line starts with nulls)
    function parte(f) { return dados.map(function (v, i) { return [i, v]; }).filter(function (d, i) { return f(i); }); }
    var frente = Object.assign({}, base, { name: nome, data: iSel > 0 ? parte(function (i) { return i >= iSel; }) : dados,
      lineStyle: { width: 2.5, color: cor }, itemStyle: { color: cor, borderColor: '#FFFFFF', borderWidth: 2 },
      endLabel: { show: true, formatter: function (p) { return rotulo({ value: Array.isArray(p.value) ? p.value[1] : p.value }); }, color: '#1E1E1E', fontSize: 13, fontWeight: 600, distance: 8 } });
    if (!(iSel > 0)) return [frente];
    var fundo = Object.assign({}, base, { name: nome + ' (before)', data: parte(function (i) { return i <= iSel; }), z: 1,
      lineStyle: { width: 2, color: cor, opacity: .3 }, itemStyle: { color: cor, opacity: .4, borderColor: '#FFFFFF', borderWidth: 2 }, emphasis: { disabled: true } });
    return [fundo, frente];
  }

  // ---------- rating drop alerts (shown on the store page) ----------
  // Comments with severity 4–5 send their own alert (see Feedback). A rating drop is the average of the last 30 days
  // at least 0.4 below the 90 days before, with 8 or more reviews in each (fewer make the average too jumpy).
  var DIA = 864e5;
  function diaN(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DIA); }
  function mediaEstrelas(rs) { return media(rs, function (x) { return x.estrelas; }); }
  var ALERTAS = (function () {
    // Whole days, so the windows do not move with the time zone or the change to winter time
    var lista = [], hoje = diaN(HOJE);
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
  // ======================================================================
  // VOC 360: every source in one shape (source, date, score, store, journey, reason, sentiment, severity, comment)
  // ======================================================================
  var FONTE = {
    google: { nome: 'Google reviews', curto: 'Google' },
    voc: { nome: 'VoC survey', curto: 'VoC survey' },
    crm: { nome: 'Complaints', curto: 'Complaints' },
    meta: { nome: 'Facebook and Instagram', curto: 'Social' },
  };
  var ORDEM_FONTE = ['google', 'voc', 'crm', 'meta'];
  var NIVEL_GRAV = { 5: 'Critical', 4: 'High', 3: 'Medium', 2: 'Low', 1: 'None' };
  var REGRA = {}; D.REGRAS.forEach(function (r) { REGRA[r.id] = r; });
  var JORN = {}; D.JORNADA.forEach(function (jn) { JORN[jn.id] = jn; });
  var COR = { nps: '#00706B', google: '#E08A1E', neg: '#C9473F', neu: '#D9D5CF', pos: '#00706B', sent: '#4E5BA6' }; // checked for colour blindness (protan ΔE 19)

  function marcaFonte(f, canal) {
    if (f === 'google') return '<img class="sf" src="' + LOGO.Google + '" alt="">';
    if (f === 'meta') return canal ? '<img class="sf" src="' + (canal === 'Instagram' ? LOGO.Instagram : LOGO.Facebook) + '" alt="">' :
      '<span class="sf-par"><img class="sf" src="' + LOGO.Facebook + '" alt=""><img class="sf" src="' + LOGO.Instagram + '" alt=""></span>';
    return '<span class="sf sf-' + f + '" aria-hidden="true">' + ic(f === 'voc' ? 'inquerito' : 'livro') + '</span>';
  }
  function canalTxt(x) {
    return x.fonte === 'google' ? 'Google review' : x.fonte === 'voc' ? 'VoC survey answer' : x.fonte === 'crm' ? (x.canal === 'Complaints book' ? 'Complaints book' : 'Complaint by email or phone') : x.canal + ' comment';
  }
  // The customer's score: stars on Google, 0–10 on the survey, nothing for complaints and social comments
  function nota(x) {
    if (x.estrelas) return estrelas(x.estrelas);
    if (x.nps != null) return '<span class="nota10 tnum" aria-label="' + x.nps + ' out of 10">' + x.nps + '<small>/10</small></span>';
    if (x.recomenda != null) return '<span class="rec ' + (x.recomenda ? 'sim' : 'nao') + '" title="Facebook recommendation">' + (x.recomenda ? 'Recommends' : 'Doesn\'t recommend') + '</span>';
    return '<span class="nota-sem">–</span>';
  }
  function selo(g) { return '<span class="sev sev-' + g + '"><b class="tnum">' + g + '</b>' + NIVEL_GRAV[g] + '</span>'; }
  function temTexto(x) { return !!x.texto; }

  // Day-precise filter over every source. f: optional extra test.
  function filtrarF(d0, d1, area, f) {
    area = area === undefined ? st.area : area;
    return D.FEEDBACK.filter(function (x) { var d = diaDe(x); return d >= d0 && d <= d1 && (!area || x.area === area) && (!f || f(x)); });
  }
  var POR_MES = {}; D.FEEDBACK.forEach(function (x) { (POR_MES[x.m] = POR_MES[x.m] || []).push(x); });

  // Net score, -100 to 100: promoters minus detractors. VoC: 9–10 and 0–6. Google: 5 stars and 1–3 stars.
  function npsDe(rows) {
    var v = rows.filter(function (x) { return x.fonte === 'voc'; }), n = v.length;
    if (!n) return { v: null, n: 0 };
    var pr = v.filter(function (x) { return x.nps >= 9; }).length, de = v.filter(function (x) { return x.nps <= 6; }).length;
    return { v: (pr - de) / n * 100, n: n, pr: pr / n * 100, de: de / n * 100 };
  }
  function netGoogle(rows) {
    var g = rows.filter(function (x) { return x.fonte === 'google'; }), n = g.length;
    if (!n) return { v: null, n: 0 };
    var pr = g.filter(function (x) { return x.estrelas === 5; }).length, de = g.filter(function (x) { return x.estrelas <= 3; }).length;
    return { v: (pr - de) / n * 100, n: n, pr: pr / n * 100, de: de / n * 100, rating: mediaEstrelas(g) };
  }
  // Replies: Google, complaints and social comments that ask for one (not praise). Survey answers get no public reply.
  function respostas(rows) {
    var pedem = rows.filter(function (x) { return x.fonte !== 'voc' && x.sentimento !== 'positive'; });
    var r = pedem.filter(isResp);
    return { taxa: pedem.length ? r.length / pedem.length * 100 : null, n: pedem.length, r: r.length,
      tempo: media(r.filter(function (x) { return x.respondido && x.horas != null; }), function (x) { return x.horas; }) };
  }
  function sinal(v) { return v == null ? '–' : (v < 0 && Math.round(v) !== 0 ? '−' : '') + nf(Math.abs(v)); }

  // ---------- priorities ----------
  // A problem is a comment with severity 3 or more. Each topic (Colibri) or topic × store gets points on each criterion,
  // from 0 to 1, and the score is the weighted sum (0–100). The same text is on the Method page.
  function problema(x) { return x.grav >= 3 && !!x.texto; }
  function txPeriodo(areas, d0, d1) {
    var t = 0;
    for (var m = -12; m < 24; m++) {
      var a = diaN(mesDe(m)), b = diaN(mesDe(m + 1)) - 1, lo = Math.max(a, d0), hi = Math.min(b, d1);
      if (hi < lo) continue;
      var f = (hi - lo + 1) / (b - a + 1);
      areas.forEach(function (ar) { t += D.TRANSACOES[ar][m + 12] * f; });
    }
    return t;
  }
  // Sharing: Google reviews per 10,000 transactions. Joana's goal is more reviews, so stores with few are flagged.
  function partilha(areas, d0, d1) {
    var n = D.MENCOES.filter(function (x) { var d = diaDe(x); return d >= d0 && d <= d1 && areas.indexOf(x.area) >= 0; }).length, t = txPeriodo(areas, d0, d1);
    return { n: n, t: t, v: t ? n / t * 1e4 : null };
  }
  function c01(v) { return Math.max(0, Math.min(1, v)); }
  var PESOS = {
    global: [['sev', 'Severity', 25], ['inc', 'Incidence', 25], ['amp', 'Breadth', 15], ['ten', 'Trend', 20], ['con', 'Consistency', 15]],
    local: [['sev', 'Severity', 30], ['inc', 'Incidence', 30], ['ten', 'Trend', 25], ['con', 'Consistency', 15]],
  };
  var SUAVE = 2; // small numbers are pulled towards the reference: 2 comments added on both sides
  var NIVEIS = { act: 'Act now', watch: 'Watch', ok: 'Monitor' };
  var cachePrio = {};
  function prioridades(nivel, j, soLoja) {
    var chave = nivel + '|' + j.d0 + '|' + j.d1 + '|' + (soLoja || '');
    if (cachePrio[chave]) return cachePrio[chave];
    var cur = filtrarF(j.d0, j.d1, '', problema), prev = filtrarF(j.p0, j.p1, '', problema);
    var semAntes = semComparacao(j) || !prev.length;
    var txAll = txPeriodo(D.AREAS, j.d0, j.d1), txAllP = txPeriodo(D.AREAS, j.p0, j.p1);
    var temas = Object.keys(D.MOTIVOS), incTema = {};
    temas.forEach(function (t) { incTema[t] = cur.filter(function (x) { return x.tema === t; }).length / txAll * 1e5; });
    var incMedia = cur.length / temas.length / txAll * 1e5;
    var out = [];
    function item(t, area, c, p, tx, txp, ref, todos) {
      var n = c.length;
      var sev = soma(c, function (x) { return x.grav; }) / n;
      var inc = n / tx * 1e5, esperado = ref * tx / 1e5, ratio = (n + SUAVE) / (esperado + SUAVE);
      var ten = semAntes ? null : (n + SUAVE) / ((txp ? p.length * tx / txp : 0) + SUAVE) - 1;
      var porF = {}; c.forEach(function (x) { porF[x.fonte] = (porF[x.fonte] || 0) + 1; });
      // A source agrees when the topic takes at least its fair share (1 in 12) of that source's problems; at a store, when it appears at all
      var fontes = ORDEM_FONTE.filter(function (f) {
        if (area) return porF[f] > 0;
        var tf = todos.filter(function (x) { return x.fonte === f; }).length;
        return porF[f] >= 2 && porF[f] / Math.max(1, tf) >= 1 / temas.length;
      });
      var lojas = area ? null : D.AREAS.filter(function (a) { return c.some(function (x) { return x.area === a; }); }).length;
      var pts = { sev: c01(sev - 3), inc: c01(ratio - 1), ten: ten == null ? 0 : c01(ten / 0.5), con: c01((fontes.length - 1) / 3) };
      if (!area) pts.amp = c01(lojas / D.AREAS.length / 0.5);
      var score = 0; PESOS[area ? 'local' : 'global'].forEach(function (w) { score += w[2] * pts[w[0]]; });
      score = Math.round(score);
      return { id: (area ? area + '|' : '|') + t, tema: t, area: area, n: n, sev: sev, inc: inc, ratio: ratio, ten: ten, fontes: fontes, lojas: lojas, pts: pts, score: score,
        nivel: score >= 70 ? 'act' : score >= 45 ? 'watch' : 'ok', itens: c };
    }
    if (nivel === 'global') {
      temas.forEach(function (t) {
        var c = cur.filter(function (x) { return x.tema === t; });
        if (c.length) out.push(item(t, '', c, prev.filter(function (x) { return x.tema === t; }), txAll, txAllP, incMedia, cur));
      });
    } else {
      (soLoja ? [soLoja] : D.AREAS).forEach(function (a) {
        var ca = cur.filter(function (x) { return x.area === a; }), pa = prev.filter(function (x) { return x.area === a; });
        var tx = txPeriodo([a], j.d0, j.d1), txp = txPeriodo([a], j.p0, j.p1);
        temas.forEach(function (t) {
          var c = ca.filter(function (x) { return x.tema === t; });
          if (c.length >= 3) out.push(item(t, a, c, pa.filter(function (x) { return x.tema === t; }), tx, txp, incTema[t], ca));
        });
      });
    }
    out.sort(function (p, q) { return q.score - p.score || q.n - p.n; });
    cachePrio[chave] = out;
    return out;
  }
  // The two or three criteria that weigh most in an item's score, in words
  function razoes(it, max) {
    var txt = {
      sev: 'severity ' + nf(it.sev, 1),
      inc: nf(it.ratio, 1) + '× the ' + (it.area ? 'Colibri' : 'average') + ' rate',
      amp: 'in ' + it.lojas + ' stores',
      ten: it.ten == null ? '' : 'up ' + nf(it.ten * 100) + '%',
      con: 'in ' + it.fontes.length + ' of 4 sources',
    };
    return PESOS[it.area ? 'local' : 'global'].map(function (w) { return { k: w[0], v: w[2] * it.pts[w[0]] }; })
      .filter(function (r) { return r.v > 0 && txt[r.k]; }).sort(function (p, q) { return q.v - p.v; }).slice(0, max || 3)
      .map(function (r) { return txt[r.k]; });
  }
  function nivelTag(n) { return '<span class="lvl lvl-' + n + '">' + NIVEIS[n] + '</span>'; }
  function iconeTema(nome) { var t = tema(nome); return '<span class="ic-circle t-' + (t ? t.icone : 'estrela') + '" aria-hidden="true">' + ic(t ? t.icone : 'estrela') + '</span>'; }
  function curtoTema(nome) { var t = tema(nome); return t ? t.curto : nome; }

  // Signed-in person (Microsoft login in production)
  function desenharEquipa() {
    $('me-foot').innerHTML = '<div class="me"><span class="av av-3" aria-hidden="true">CX</span><div><b>Customer Experience</b><span>Signed in with Microsoft</span></div></div>';
  }

  // ---------- navegação ----------
  var ANTIGAS = { cases: 'feedback', reviews: 'feedback', alerts: 'feedback', areas: 'stores', sources: 'method' }; // links from earlier versions keep working
  function rota() {
    var h = location.hash.replace(/^#\/?/, '');
    var partes = h.split('/');
    var p = ANTIGAS[partes[0]] || partes[0] || 'overview';
    return { p: p, arg: partes[1] ? decodeURIComponent(partes[1]) : null, velha: ANTIGAS[partes[0]] ? partes[0] : '' };
  }
  // Sidebar count: severity 4–5 comments still waiting for a reply
  function contarNav() {
    var n = D.FEEDBACK.filter(function (x) { return x.grav >= 4 && x.fonte !== 'voc' && porTratar(x) && !isResp(x); }).length;
    $('nav-count').textContent = n ? nf(n) : ''; $('nav-count').hidden = !n;
    $('nav-count').title = n ? n + ' severity 4–5 comments waiting for a reply' : '';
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
  // Default period per page: no filter (All time) everywhere, except Priorities, which ranks what to act on now
  // and needs a period to compare with. Once a period is chosen, it carries across pages.
  function periodoPadrao(p) { return p === 'priorities' ? 3 : SEM_COMP; }
  function render() {
    var r = rota();
    if (!st.periodoEscolhido) st.periodo = periodoPadrao(r.p);
    // Old links: Alerts are now the severity 4–5 filter on Feedback
    if (r.velha) { if (r.velha === 'alerts') st.fb = Object.assign({}, st.fb, { grav: '45' }); history.replaceState(null, '', '#/' + r.p + (r.arg ? '/' + slug(r.arg) : '')); }
    var chave = r.p + '/' + (r.arg || '');
    // Moving from one store to another (e.g. from the map) swaps the content in place: no fade, no scroll jump
    var trocaLoja = r.p === 'stores' && !!r.arg && !!ultimaRota && /^stores\/./.test(ultimaRota) && chave !== ultimaRota;
    // Feedback opened from a store page keeps that store in the breadcrumb
    if (r.p === 'feedback') { if (ultimaRota && /^stores\/./.test(ultimaRota)) deLoja = ultimaRota.slice(7); } else deLoja = null;
    charts.forEach(function (c) { c.dispose(); }); charts = [];
    fecharMenu();

    var navId = r.p;
    $$('.nav a').forEach(function (a) { if (a.dataset.route === navId) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    contarNav();


    var pg = $('page'), migalhas;
    var antes = trocaLoja ? fotoTroca() : null;
    mapaTroca = trocaLoja;
    pg.classList.toggle('sem-anim', trocaLoja); if (trocaLoja) pg.classList.add('sem-trans');
    if (r.p === 'feedback') { pg.innerHTML = pgFeedback(); migalhas = deLoja && st.area === deLoja ? [['Stores', '#/stores'], [deLoja, '#/stores/' + slug(deLoja)], ['Feedback']] : [['Feedback']]; ligarFeedback(); }
    else if (r.p === 'priorities') { pg.innerHTML = pgPrio(); migalhas = [['Priorities']]; ligarPrio(); }
    else if (r.p === 'stores' && r.arg) { pg.innerHTML = pgArea(r.arg); migalhas = [['Stores', '#/stores'], [r.arg]]; ligarArea(r.arg); }
    else if (r.p === 'stores') { pg.innerHTML = pgAreas(); migalhas = [['Stores']]; ligarAreas(); }
    else if (r.p === 'method') { pg.innerHTML = pgMetodo(); migalhas = [['Method']]; ligarMetodo(); }
    else { pg.innerHTML = pgVisao(); migalhas = [['Overview']]; ligarVisao(); }
    ligarFiltros();
    melhorarSelects(pg);
    // The custom dropdowns can change the height around a chart, so fit the charts again
    charts.forEach(ajustar);

    $('crumbs').innerHTML = '<a href="#/overview">VoC 360</a>' + migalhas.map(function (m, i) {
      return '<span class="sep" aria-hidden="true">/</span>' + (m[1] ? '<a href="' + m[1] + '">' + esc(m[0]) + '</a>' : '<span aria-current="page">' + esc(m[0]) + '</span>');
    }).join('');
    document.title = migalhas[migalhas.length - 1][0] + ' · Colibri · VoC 360';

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

  // Filtros no cabeçalho de cada página (pílulas)
  function filtros(o) {
    o = o || {};
    // No period filter by default: the whole history. Choosing a period or dates narrows the data, and the pill shows it is set
    var per = [[SEM_COMP, 'All time'], [1, 'Last month'], [3, 'Last 3 months'], [6, 'Last 6 months'], [12, 'Last 12 months'], [DATAS, 'Custom dates']];
    return '<div class="head-actions">' +
      '<label class="sr" for="pf-periodo">Period</label><select class="select pill" id="pf-periodo" data-padrao="' + periodoPadrao(rota().p) + '" data-pref="Period">' + per.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === st.periodo ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>' +
      (st.periodo === DATAS ? '<span class="datas' + (datasEntrar ? ' entrar' : '') + '" role="group" aria-label="Custom dates"><label class="sr" for="pf-de">From</label><input type="date" class="input pill" id="pf-de" min="' + DATA_MIN + '" max="' + DATA_MAX + '" value="' + st.datas.de + '"><span class="datas-sep" aria-hidden="true">–</span><label class="sr" for="pf-ate">To</label><input type="date" class="input pill" id="pf-ate" min="' + DATA_MIN + '" max="' + DATA_MAX + '" value="' + st.datas.ate + '"></span>' : '') +
      (o.area ? '<label class="sr" for="pf-area">Store</label><select class="select pill" id="pf-area" data-busca="Search store" data-pref="Store"><option value="">All</option>' + D.AREAS.map(function (a) { return '<option' + (a === st.area ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') + '</select>' : '') +
      (o.exportar ? '<span class="head-sep" aria-hidden="true"></span>' : '') +
      (o.exportar ? '<button type="button" class="btn btn-dark pill" id="pf-exportar">' + ic('exportar') + 'Export to PowerPoint</button>' : '') +
      '</div>';
  }
  var datasEntrar = false; // the date fields slide in only right after "Custom dates" is picked
  function ligarFiltros() {
    datasEntrar = false;
    var ds = document.querySelector('.datas.entrar');
    if (ds) ds.addEventListener('animationend', function () { ds.classList.remove('entrar'); }, { once: true });
    if ($('pf-periodo')) $('pf-periodo').onchange = function (e) {
      var v = +e.target.value, aberto = document.querySelector('.datas');
      function ir() { st.periodo = v; st.periodoEscolhido = v !== periodoPadrao(rota().p); datasEntrar = v === DATAS; render(); }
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
        render();
      };
    }
    data('pf-de', 'de'); data('pf-ate', 'ate');
    // Clicking anywhere on a date field opens the calendar, not only the icon
    $$('.datas input[type="date"]').forEach(function (i) {
      i.addEventListener('click', function () { try { if (i.showPicker) i.showPicker(); } catch (e) { /* not allowed here; typing still works */ } });
    });
    if ($('pf-area')) $('pf-area').onchange = function (e) { st.area = e.target.value; render(); };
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

  // ======================================================================
  // OVERVIEW: four numbers, NPS × Google over time, and where to act
  // ======================================================================
  function pgVisao() {
    var j = janela(), semComp = semComparacao(j);
    var rows = filtrarF(j.d0, j.d1), prev = filtrarF(j.p0, j.p1);
    var antTxt = j.datas ? (j.n === 1 ? 'the day before' : 'in the previous ' + j.n + ' days') : st.periodo === 1 ? 'in October' : 'in ' + mesTxt(j.pDesde) + '–' + mesTxt(j.pAte);
    function antes(v) { return semComp ? 'History starts in December 2023' : v + ' ' + antTxt; }
    var n1 = npsDe(rows), n0 = npsDe(prev), g1 = netGoogle(rows), g0 = netGoogle(prev), r1 = respostas(rows), r0 = respostas(prev);
    var porF = ORDEM_FONTE.map(function (f) { return { f: f, n: rows.filter(function (x) { return x.fonte === f; }).length }; });
    var maxF = Math.max.apply(null, [1].concat(porF.map(function (p) { return p.n; })));
    var capa = 'assets/lojas/capa-overview.jpg?v=1';
    var h = '<div class="page-head hero cover cover-slim" style="' + fotoVar(capa) + '"><div class="cover-txt"><h1>Overview</h1><p class="meta">' + esc(areaTxt()) + ' · ' + periodoTxt(j) + ' · Google, VoC survey, complaints and social media</p></div>' +
      filtros({ area: true, exportar: true }) + '</div>';

    // Promoters, passives and detractors as one bar, the same for NPS and Google, so the two read alike
    function barra(x, rot) {
      if (x.v == null) return '';
      var pa = 100 - x.pr - x.de;
      return '<div class="mix" role="img" aria-label="' + rot[0] + ' ' + nf(x.de) + '%, ' + rot[1] + ' ' + nf(pa) + '%, ' + rot[2] + ' ' + nf(x.pr) + '%">' +
        '<i class="de" style="width:0" data-w="' + x.de.toFixed(1) + '%"></i><i class="pa" style="width:0" data-w="' + pa.toFixed(1) + '%"></i><i class="pr" style="width:0" data-w="' + x.pr.toFixed(1) + '%"></i></div>' +
        '<p class="mix-k"><span><i class="de"></i>' + rot[0] + ' <b class="tnum">' + nf(x.de) + '%</b></span><span><i class="pr"></i>' + rot[2] + ' <b class="tnum">' + nf(x.pr) + '%</b></span></p>';
    }
    var k = '<div class="kpi-grid v360">' +
      '<article class="kpi"><h2>NPS<span class="kpi-src">' + marcaFonte('voc') + 'VoC survey</span></h2><div class="kpi-num"><b>' + sinal(n1.v) + '</b>' + pilula(delta(n1.v, n0.v, true, 'abs')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(sinal(n0.v)) + '</p>' + barra(n1, ['Detractors', 'Passives', 'Promoters']) + '<p class="kpi-foot tnum">' + nf(n1.n) + ' survey answers, scored 0 to 10</p></article>' +
      '<article class="kpi"><h2>Google rating<span class="kpi-src">' + marcaFonte('google') + 'Google</span></h2><div class="kpi-num"><b>' + (g1.rating == null ? '–' : nf(g1.rating, 1)) + '<i class="kpi-star" aria-hidden="true">★</i></b>' + pilula(delta(g1.rating, g0.rating, true, 'dec')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(g0.rating == null ? '–' : nf(g0.rating, 1)) + '</p>' + barra(g1, ['1–3★', '4★', '5★']) + '<p class="kpi-foot tnum">' + nf(g1.n) + ' reviews · <b>' + nf(partilha(st.area ? [st.area] : D.AREAS, j.d0, j.d1).v, 1) + '</b> per 10,000 transactions</p></article>' +
      '<article class="kpi"><h2>Feedback<span class="kpi-src">All sources</span></h2><div class="kpi-num"><b>' + nf(rows.length) + '</b>' + pilula(delta(rows.length, prev.length, null, 'rel')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(nf(prev.length)) + '</p><ul class="src-rows">' + porF.map(function (p) {
        return '<li>' + marcaFonte(p.f) + '<span class="l">' + FONTE[p.f].curto + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (p.n / maxF * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(p.n) + '</b></li>';
      }).join('') + '</ul></article>' +
      '<article class="kpi"><h2>Replied<span class="kpi-src">Google, complaints, social</span></h2><div class="kpi-num"><b>' + (r1.taxa == null ? '–' : nf(r1.taxa) + '<small>%</small>') + '</b>' + pilula(delta(r1.taxa, r0.taxa, true, 'pp')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(r0.taxa == null ? '–' : nf(r0.taxa) + '%') + '</p><ul class="src-rows">' + ['google', 'crm', 'meta'].map(function (f) {
        var x = respostas(rows.filter(function (y) { return y.fonte === f; }));
        return '<li>' + marcaFonte(f) + '<span class="l">' + FONTE[f].curto + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.taxa || 0).toFixed(1) + '%"></span></span><b class="tnum">' + (x.taxa == null ? '–' : nf(x.taxa) + '%') + '</b></li>';
      }).join('') + '</ul><p class="kpi-foot tnum">' + (r1.tempo == null ? 'Survey answers get no public reply' : 'First reply in ' + nf(r1.tempo) + ' h on average') + '</p></article></div>';

    // NPS × Google, and where to act
    // NPS × Google card, two views: over time and by topic
    if (st.ov.vista !== 'temas') st.ov.vista = 'tempo';
    st.ov.media3 = true;
    var V = st.ov.vista, CAB = {
      tempo: ['NPS and Google, on one scale', 'Promoters minus detractors, from −100 to 100 (on Google, 5★ count as promoters and 1–3★ as detractors). Each point is the average of 3 months. The period chosen at the top is in full colour; the months before it are lighter, for comparison.'],
      temas: ['NPS and Google, by topic', 'Where the two sources agree and where they do not, for ' + periodoTxt(j) + '.'],
    }[V];
    var leg = '<span class="legend"><span><i style="background:' + COR.nps + ';height:3px"></i>NPS (VoC)</span><span><i style="background:' + COR.google + ';height:3px"></i>Google net score</span></span>';
    var graf = '<section class="panel ov-chart" aria-labelledby="t-conv"><div class="ov-head"><div><h2 id="t-conv">' + CAB[0] + '</h2><p>' + CAB[1] + '</p></div>' + ctlSwitch('View', 'data-vista', V, [['tempo', 'Trend'], ['temas', 'Topic']]) + '</div>' +
      '<div class="ov-tools">' + (V !== 'temas' ? ctlTema('ov-tema', st.ov.tema) : '') +
      leg + '</div>' +
      (V === 'tempo' ? '<div id="ch-conv" role="img" aria-label="NPS and Google net score by month, last 12 months"></div><p class="ov-read" id="ov-read"></p>' : dumbbell(rows)) + '</section>';

    // Sentiment over time: its own card, every source, not tied to NPS or Google
    var sent = '<section class="panel ov-sent" aria-labelledby="t-sent"><div class="ov-head"><div><h2 id="t-sent">Sentiment over time</h2><p>Net sentiment: % positive minus % negative, from every source, read from the score and the text. Higher is better, as with NPS. Each point is the average of 3 months; the period chosen at the top is in full colour.</p></div></div>' +
      '<div class="ov-tools">' + ctlTema('sent-tema', st.ov.stema) + '</div>' +
      '<div id="ch-sent" role="img" aria-label="Net sentiment per month"></div><p class="ov-read" id="sent-read"></p></section>';

    var acts = '<section class="panel ov-act" aria-labelledby="t-act"><div class="ov-head"><div><h2 id="t-act">Where to act</h2><p>' +
      (st.area ? 'Topics at ' + esc(st.area) + ', by priority score.' : st.ov.nivel === 'global' ? 'Each topic across all 35 stores added together, by priority score.' : 'Each topic at each store, such as Restrooms at one store, by priority score.') + '</p></div>' +
      (st.area ? '' : ctlSwitch('Ranking', 'data-nivel', st.ov.nivel, [['global', 'Whole network'], ['local', 'Per store']])) + '</div>' +
      listaPrio(st.area ? prioridades('local', j, st.area) : prioridades(st.ov.nivel, j), 5, true) +
      '<a class="link-u ov-all" href="#/priorities">All priorities and how they are scored</a></section>';
    snap = { j: j, semComp: semComp, antTxt: antTxt, n1: n1, n0: n0, g1: g1, g0: g0, r1: r1, r0: r0, total: rows.length, totalP: prev.length, porF: porF };
    return h + k + '<div class="ov-row">' + graf + acts + '</div>' + sent;
  }

  // A labelled control: "View [Trend | Topic]", "Topic [All]". Switches change how the data is shown; fields filter it.
  function ctlSwitch(rotulo, attr, atual, ops) {
    return '<div class="ctl"><span class="ctl-k" aria-hidden="true">' + rotulo + '</span><div class="segmented" role="group" aria-label="' + rotulo + '">' + ops.map(function (o) {
      return '<button type="button" ' + attr + '="' + o[0] + '" aria-pressed="' + (atual === o[0]) + '">' + o[1] + '</button>';
    }).join('') + '</div></div>';
  }
  function ctlTema(id, atual) {
    return '<div class="ctl"><label class="ctl-k" for="' + id + '">Topic</label><select class="select mini campo" id="' + id + '"><option value="">All</option>' +
      D.TEMAS.map(function (t) { return '<option value="' + esc(t.nome) + '"' + (atual === t.nome ? ' selected' : '') + '>' + esc(t.nome) + '</option>'; }).join('') + '</select></div>';
  }
  // Ranked list of priorities, used on the Overview and on a store page
  function listaPrio(lista, max, comLoja) {
    if (!lista.length) return '<p class="empty-line pr-empty">No topic has enough problem comments in this period to rank. Try a longer period.</p>';
    return '<ol class="pr-list">' + lista.slice(0, max).map(function (it, i) {
      return '<li><button type="button" data-prio="' + esc(it.id) + '"><span class="pr-rank tnum">' + (i + 1) + '</span>' + iconeTema(it.tema) +
        '<span class="pr-t"><span class="pr-top"><b>' + esc(curtoTema(it.tema)) + '</b>' + (comLoja && it.area ? '<span class="pr-where">' + esc(it.area) + '</span>' : '') + '</span>' +
        '<span class="pr-why">' + razoes(it, 2).join(' · ') + '</span></span>' + nivelTag(it.nivel) + '<span class="pr-score tnum" aria-label="Score ' + it.score + ' out of 100">' + it.score + '</span>' + AL_CHEV + '</button></li>';
    }).join('') + '</ol>';
  }
  var AL_CHEV = '<svg class="al-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>';

  // By topic: NPS and Google net score side by side for each topic, sorted by how far apart they are
  function dumbbell(rows) {
    var ls = D.TEMAS.map(function (t) {
      var r = rows.filter(function (x) { return x.tema === t.nome && (x.fonte !== 'voc' || x.texto); });
      var a = npsDe(r), b = netGoogle(r);
      return { t: t, a: a, b: b, gap: a.v != null && b.v != null ? a.v - b.v : null };
    }).filter(function (x) { return x.a.n >= 8 && x.b.n >= 8; }).sort(function (p, q) { return Math.abs(q.gap) - Math.abs(p.gap); });
    if (!ls.length) return '<p class="empty-line ov-empty">Too few answers per topic for this store and period. Pick a longer period.</p>';
    function px(v) { return ((v + 100) / 2).toFixed(1) + '%'; }
    return '<div class="db" role="list">' + '<div class="db-head" aria-hidden="true"><span></span><span class="db-axis"><span style="left:0">−100</span><span style="left:25%">−50</span><span style="left:50%">0</span><span style="left:75%">50</span><span style="left:100%">100</span></span><span class="db-gh">Gap</span>' +
      '<span></span><span class="db-dir"><span>← Worse</span><span>Better →</span></span><span></span></div>' +
      ls.map(function (x, i) {
        var lo = Math.min(x.a.v, x.b.v), hi = Math.max(x.a.v, x.b.v), longe = Math.abs(x.gap) >= 25;
        return '<div class="db-row" style="--i:' + i + '" role="listitem" aria-label="' + esc(x.t.nome) + ': NPS ' + sinal(x.a.v) + ', Google ' + sinal(x.b.v) + '"><span class="db-l">' + iconeTema(x.t.nome) + esc(x.t.curto) + '</span>' +
          '<span class="db-track"><i class="db-zero"></i><i class="db-gap" style="left:' + px(lo) + ';width:' + (hi - lo) / 2 + '%"></i>' +
          '<i class="db-dot nps" style="left:' + px(x.a.v) + '" data-tip="NPS ' + sinal(x.a.v) + ' · ' + x.a.n + ' answers"></i><i class="db-dot g" style="left:' + px(x.b.v) + '" data-tip="Google ' + sinal(x.b.v) + ' · ' + x.b.n + ' reviews"></i></span>' +
          '<span class="db-v tnum' + (longe ? ' longe' : '') + '" data-n="' + nf(Math.abs(x.gap)) + '">' + nf(Math.abs(x.gap)) + ' pts</span></div>';
      }).join('') + '</div><p class="ov-read">Topics with comments in both sources. Gap is the distance between the two dots, in points. 25 points or more is in bold: the two sources tell different stories about that topic, so it is worth a look.</p>';
  }

  // Monthly NPS and Google net score for the chart (optionally one topic, optionally pooled over 3 months)
  function serieConv(meses) {
    return meses.map(function (m) {
      var r = [];
      for (var q = st.ov.media3 ? m - 2 : m; q <= m; q++) r = r.concat(POR_MES[q] || []);
      r = r.filter(function (x) { return (!st.area || x.area === st.area) && (!st.ov.tema || (x.tema === st.ov.tema && (x.fonte !== 'voc' || x.texto))); });
      var a = npsDe(r), b = netGoogle(r);
      return { nps: a.n >= 10 ? +a.v.toFixed(1) : null, net: b.n >= 10 ? +b.v.toFixed(1) : null, na: a.n, nb: b.n };
    });
  }

  // A switch inside one Overview card redraws that card only, so the rest of the page stays still
  // With anim, the new view shows at once and only its marks move: lines draw in, topic dots spread out from zero
  function trocarCartao(sel, anim) {
    var velho = document.querySelector('#page ' + sel);
    if (!velho) { render(); return; }
    if (anim && !REDUZ) { trocarCartao(sel, false); entrar(document.querySelector('#page ' + sel)); return; }
    var guardado = snap, tmp = document.createElement('div');
    tmp.innerHTML = pgVisao();
    ['conv', 'sent'].forEach(function (k) { if (guardado && guardado[k]) snap[k] = guardado[k]; });
    var novo = tmp.querySelector(sel);
    if (!novo) { render(); return; }
    charts = charts.filter(function (c) { if (velho.contains(c.getDom())) { c.dispose(); return false; } return true; });
    var foco = document.activeElement && velho.contains(document.activeElement) ? document.activeElement : null;
    var chaveFoco = foco ? ['data-vista', 'data-suave', 'data-escala', 'data-nivel'].filter(function (a) { return foco.hasAttribute(a); }).map(function (a) { return '[' + a + '="' + foco.getAttribute(a) + '"]'; })[0] : null;
    velho.replaceWith(novo);
    melhorarSelects(novo);
    ligarVisao(novo);
    charts.forEach(ajustar);
    crescer(novo);
    if (chaveFoco) { var f = novo.querySelector(chaveFoco); if (f) f.focus({ preventScroll: true }); }
  }
  function entrar(card) {
    if (!card) return;
    var db = card.querySelector('.db');
    if (db) { db.classList.add('anim'); void db.offsetWidth; requestAnimationFrame(function () { requestAnimationFrame(function () { db.classList.remove('anim'); }); }); }
  }

  function ligarVisao(root) {
    root = root || document;
    var j = janela();
    function aqui(id) { var e = $(id); return !!e && (root === document || root.contains(e)); }
    $$('[data-vista]', root).forEach(function (b) {
      b.onclick = function () {
        if (st.ov.vista === b.dataset.vista) return;
        st.ov.vista = b.dataset.vista;
        $$('[data-vista]', b.parentNode).forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
        // the topic field belongs to the Trend view only
        trocarCartao('.ov-chart', true);
      };
    });
    $$('[data-escala]', root).forEach(function (b) { b.onclick = function () { st.ov.escala = b.dataset.escala; trocarCartao('.ov-sent'); }; });
    $$('.ov-act [data-nivel]', root).forEach(function (b) { b.onclick = function () { st.ov.nivel = b.dataset.nivel; trocarCartao('.ov-act'); }; });
    if (aqui('ov-tema')) $('ov-tema').onchange = function (e) { st.ov.tema = e.target.value; trocarCartao('.ov-chart'); };
    if (aqui('sent-tema')) $('sent-tema').onchange = function (e) { st.ov.stema = e.target.value; trocarCartao('.ov-sent'); };
    ligarPrioLinks(root);
    if (aqui('ch-sent')) graficoSentimento();
    if (!aqui('ch-conv')) return;
    var meses = mesesVista(j), s = serieConv(meses);
    var A = s.map(function (p) { return p.nps; }), B = s.map(function (p) { return p.net; });
    snap.conv = { meses: meses, nps: A, net: B };
    var todos = A.concat(B).filter(function (v) { return v != null; });
    if (!todos.length) { $('ch-conv').innerHTML = '<p class="empty-line ov-empty">Too few answers for this store and topic. Choose All topics or a busier store.</p>'; return; }
    var lo = -100, hi = 100;
    var iSel = meses.indexOf(j.desde);
    function ultimo(arr) { for (var i = arr.length - 1; i >= 0; i--) if (arr[i] != null) return i; return -1; }
    function primeiro(arr) { for (var i = 0; i < arr.length; i++) if (arr[i] != null) return i; return -1; }
    var rotS = function (p) { return sinal(p.value); };
    var ser = linhaPeriodo('NPS (VoC)', A, COR.nps, iSel, rotS).concat(linhaPeriodo('Google net score', B, COR.google, iSel, rotS));
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'insideTop', color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    ser[0].markLine = lo < 0 && hi > 0 ? { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#C9C6C0', type: 'solid', width: 1 }, data: [{ yAxis: 0 }] } : undefined;
    // One sentence on how the two moved and how far apart they are now
    var ia = Math.max(primeiro(A), iSel), ib = Math.max(primeiro(B), iSel), za = ultimo(A), zb = ultimo(B);
    // a one-month period is compared with the month before it
    if (ia >= za) ia = Math.max(primeiro(A), za - 1); if (ib >= zb) ib = Math.max(primeiro(B), zb - 1);
    function mov(arr, i, z) { var d = arr[z] - arr[i]; return Math.abs(d) < 3 ? 'held steady' : (d > 0 ? 'rose ' : 'fell ') + nf(Math.abs(d)) + ' points'; }
    var gaps = s.map(function (p) { return p.nps != null && p.net != null ? p.nps - p.net : null; }).filter(function (v) { return v != null; });
    if (za >= 0 && zb >= 0 && $('ov-read')) $('ov-read').innerHTML = 'Since ' + mesTxt(meses[Math.min(ia, ib)], meses.length > 12) + ', ' + (mov(A, ia, za) === 'held steady' && mov(B, ib, zb) === 'held steady' ? 'NPS and the Google score both held steady' : 'NPS ' + mov(A, ia, za) + ' and the Google score ' + mov(B, ib, zb)) + '. ' +
      (gaps.length ? 'NPS is <b class="tnum">' + nf(Math.abs(gaps[gaps.length - 1])) + ' points ' + (gaps[gaps.length - 1] >= 0 ? 'above' : 'below') + '</b> Google now; the gap went from ' + nf(Math.min.apply(null, gaps.map(Math.abs))) + ' to ' + nf(Math.max.apply(null, gaps.map(Math.abs))) + ' points over the chart.' : '');
    var cc = chart($('ch-conv'), {
      grid: { left: 40, right: 44, top: 28, bottom: 28 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#C9C6C0' } }, formatter: function (ps) {
        var i = rotMeses(meses).indexOf(ps[0].axisValue), p = s[i], gap = p.nps != null && p.net != null ? p.nps - p.net : null;
        return '<div style="opacity:.7;margin-bottom:4px">' + (st.ov.media3 ? mesTxt(meses[i] - 2) + '–' : '') + mesTxt(meses[i], true) + '</div>' +
          '<span style="display:inline-block;width:10px;height:3px;background:' + COR.nps + ';margin-right:6px;vertical-align:middle"></span>NPS <b>' + sinal(p.nps) + '</b> <span style="opacity:.6">· ' + p.na + ' answers</span><br>' +
          '<span style="display:inline-block;width:10px;height:3px;background:' + COR.google + ';margin-right:6px;vertical-align:middle"></span>Google <b>' + sinal(p.net) + '</b> <span style="opacity:.6">· ' + p.nb + ' reviews</span>' +
          (gap == null ? '' : '<div style="margin-top:4px;opacity:.85">Gap <b>' + nf(Math.abs(gap)) + '</b> points</div>');
      } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: rotMeses(meses) }, EIXO),
      yAxis: { type: 'value', min: lo, max: hi, interval: 50, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (v) { return sinal(v); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: ser,
    });
    ajustar(cc);
  }
  // Sentiment per month: one line, the share of feedback from every source that is negative
  function graficoSentimento() {
    var j = janela(), meses = mesesVista(j), MIN = 10;
    var S = meses.map(function (m) {
      var r = (POR_MES[m - 2] || []).concat(POR_MES[m - 1] || [], POR_MES[m] || []).filter(function (x) { return (!st.area || x.area === st.area) && (!st.ov.stema || (x.tema === st.ov.stema && (x.fonte !== 'voc' || x.texto))); });
      var c = { negative: 0, neutral: 0, positive: 0 }; r.forEach(function (x) { c[x.sentimento]++; });
      return { n: r.length, c: c, net: r.length >= MIN ? +((c.positive - c.negative) / r.length * 100).toFixed(1) : null };
    });
    snap.sent = { meses: meses, S: S };
    var v = S.map(function (p) { return p.net; }), ok = v.filter(function (x) { return x != null; });
    if (!ok.length) { $('ch-sent').innerHTML = '<p class="empty-line ov-empty">Too little feedback for this store and topic. Choose All topics or a busier store.</p>'; if ($('sent-read')) $('sent-read').innerHTML = ''; return; }
    // The whole scale, −100 to 100, as asked: the place on the scale matters more than small moves
    var lo = -100, hi = 100, passo = 50;
    var iSel = meses.indexOf(j.desde);
    var ser = linhaPeriodo('Net sentiment', v, COR.sent, iSel, function (p) { return sinal(p.value); });
    if (lo < 0 && hi > 0) ser[ser.length - 1].markLine = { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#C9C6C0', type: 'solid', width: 1 }, data: [{ yAxis: 0 }] };
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'top', distance: 6, color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    // One sentence first, so the chart is sized to the space that is left
    var iA = Math.max(iSel, v.findIndex(function (x) { return x != null; })), iZ = v.length - 1 - v.slice().reverse().findIndex(function (x) { return x != null; });
    if (iA >= iZ && v[iZ - 1] != null) iA = iZ - 1;
    if ($('sent-read') && iZ < Math.max(iSel, 0)) $('sent-read').innerHTML = 'Too little feedback on this topic in ' + periodoTxt(j) + ' to read a share. Pick a longer period.';
    else if ($('sent-read')) {
      var d = v[iZ] - v[iA];
      var pz = S[iZ];
      $('sent-read').innerHTML = iA >= iZ ? '' : 'In the 3 months to ' + mesTxt(meses[iZ], meses.length > 12) + ', net sentiment was <b class="tnum">' + sinal(v[iZ]) + '</b> (' + nf(pz.c.positive / pz.n * 100) + '% positive, ' + nf(pz.c.negative / pz.n * 100) + '% negative), ' +
        (Math.abs(d) < 2 ? 'about the same as' : d > 0 ? nf(d) + ' points better than' : nf(-d) + ' points worse than') + ' in the 3 months to ' + mesTxt(meses[iA], meses.length > 12) + '.';
    }
    var c = chart($('ch-sent'), {
      grid: { left: 44, right: 52, top: 30, bottom: 28 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#D9D5CF' } }, formatter: function (ps) {
        var iM = rotMeses(meses).indexOf(ps[0].axisValue), p = S[iM];
        if (p.net == null) return '<div style="opacity:.7">' + mesTxt(meses[iM], true) + '</div>Too little feedback (' + p.n + ')';
        return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[iM] - 2) + '–' + mesTxt(meses[iM], true) + ' · ' + nf(p.n) + ' in total</div>' +
          '<div style="margin-bottom:4px">Net sentiment <b>' + sinal(p.net) + '</b></div>' +
          [['positive', 'Positive', COR.pos], ['neutral', 'Neutral', '#B8B3AC'], ['negative', 'Negative', COR.neg]].map(function (k) {
            return '<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + k[2] + ';margin-right:6px"></span>' + k[1] + ' <b style="margin-left:6px">' + nf(p.c[k[0]] / p.n * 100) + '%</b> <span style="opacity:.6">· ' + nf(p.c[k[0]]) + '</span>';
          }).join('<br>');
      } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: rotMeses(meses) }, EIXO),
      yAxis: { type: 'value', min: lo, max: hi, interval: passo, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (x) { return sinal(x); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: ser,
    });
    ajustar(c);
  }
  // A priority row opens the Priorities page on that item
  function ligarPrioLinks(root) {
    $$('[data-prio]', root).forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.prio, local = id.charAt(0) !== '|';
        st.prio.nivel = local ? 'local' : 'global'; st.prio.aberto = id; st.prio.jornada = ''; st.prio.mais = 0;
        if (location.hash === '#/priorities') render(); else location.hash = '#/priorities';
      };
    });
  }

  // ======================================================================
  // PRIORITIES: topic × Colibri and topic × store, scored on the five criteria
  // ======================================================================
  function pgPrio() {
    var j = janela(), p = st.prio;
    var local = !!st.area || p.nivel === 'local';
    var todos = local ? prioridades('local', j, st.area || null) : prioridades('global', j);
    var lista = todos.filter(function (it) { return !p.jornada || D.MOTIVOS[it.tema] && JORNADA_DE(it.tema) === p.jornada; });
    // Journey strip: problem comments at each moment of the trip, coloured by the most urgent topic there
    var probs = filtrarF(j.d0, j.d1, undefined, problema);
    var jorn = D.JORNADA.map(function (jn) {
      var n = probs.filter(function (x) { return x.jornada === jn.id; }).length;
      var pior = todos.filter(function (it) { return JORNADA_DE(it.tema) === jn.id; })[0];
      return { j: jn, n: n, nivel: pior ? pior.nivel : 'ok' };
    });
    var tot = Math.max(1, soma(jorn, function (x) { return x.n; }));
    var h = '<div class="page-head"><div><h1>Priorities</h1><p class="meta">' + esc(areaTxt()) + ' · ' + periodoTxt(j) + ' · <b class="tnum">' + nf(probs.length) + '</b> problem comments (severity 3 to 5) from all sources</p></div>' + filtros({ area: true }) + '</div>' +
      '<section class="jornada" aria-label="Customer journey"><p class="j-title">Where in the stop</p><ol>' + jorn.map(function (x) {
        var on = p.jornada === x.j.id;
        return '<li><button type="button" class="j-step' + (on ? ' on' : '') + '" data-jornada="' + x.j.id + '" aria-pressed="' + on + '"><span class="j-dot lvl-' + x.nivel + '" aria-hidden="true"></span><span class="j-n">' + esc(x.j.nome) + '</span><b class="tnum">' + nf(x.n) + '</b><span class="j-p tnum">' + nf(x.n / tot * 100) + '% of problems</span></button></li>';
      }).join('') + '</ol>' + (p.jornada ? '<button type="button" class="link j-clear" data-jornada="">Show the whole journey</button>' : '') + '</section>' +
      '<div class="toolbar pr-toolbar">' + (st.area ? '<p class="pr-lvl-note">Topics at <b>' + esc(st.area) + '</b>, compared with the same topic across Colibri</p>' :
        ctlSwitch('Ranking', 'data-pnivel', local ? 'local' : 'global', [['global', 'Whole network'], ['local', 'Per store']])) +
      '<span class="spacer"></span><span class="pr-key">' + ['act', 'watch', 'ok'].map(function (n) { return nivelTag(n) + '<span>' + (n === 'act' ? '70 or more' : n === 'watch' ? '45 to 69' : 'under 45') + '</span>'; }).join('') + '</span>' +
      '<a class="link" href="#/method">How the score works' + ic('seta') + '</a></div>';
    var cols = (local ? PESOS.local : PESOS.global);
    var vis = Math.max(15, p.mais || 0);
    var iAberto = -1; lista.forEach(function (it, i) { if (it.id === p.aberto) iAberto = i; });
    if (iAberto >= vis) vis = iAberto + 1;
    h += '<section class="panel"><div class="tbl-wrap"><table class="tbl prio"><thead><tr><th class="num">#</th><th>Topic</th>' + (local && !st.area ? '<th>Store</th>' : '') + '<th>Level</th><th class="num">Score</th>' +
      cols.map(function (c) { return '<th class="cr-h" title="' + c[2] + ' points">' + c[1] + '<small>' + c[2] + ' pts</small></th>'; }).join('') + '<th aria-label="Open"></th></tr></thead><tbody>';
    var nc = 5 + cols.length + (local && !st.area ? 1 : 0);
    if (!lista.length) h += '<tr><td colspan="' + nc + '">' + vazio('Nothing to rank', 'No topic has three or more problem comments ' + (st.area ? 'at ' + esc(st.area) + ' ' : '') + 'in ' + periodoTxt(j) + '. Pick a longer period.', '') + '</td></tr>';
    lista.slice(0, vis).forEach(function (it, i) {
      var aberto = it.id === p.aberto;
      h += '<tr class="row-link pr-row' + (aberto ? ' is-open' : '') + '" data-pid="' + esc(it.id) + '" tabindex="0" aria-expanded="' + aberto + '">' +
        '<td class="num tnum pr-n">' + (i + 1) + '</td><td><span class="tt-name">' + iconeTema(it.tema) + '<span><b>' + esc(it.tema) + '</b><span>' + esc(JORN[JORNADA_DE(it.tema)].nome) + ' · ' + it.n + ' problem ' + (it.n === 1 ? 'comment' : 'comments') + '</span></span></span></td>' +
        (local && !st.area ? '<td class="ell">' + esc(it.area) + '</td>' : '') + '<td>' + nivelTag(it.nivel) + '</td>' +
        '<td class="num"><span class="pr-sc tnum">' + it.score + '</span></td>' +
        cols.map(function (c) { return '<td>' + criterio(it, c[0]) + '</td>'; }).join('') + '<td class="pr-chev">' + ic('baixo') + '</td></tr>';
      if (aberto) h += '<tr class="pr-det"><td colspan="' + nc + '">' + detalhePrio(it) + '</td></tr>';
    });
    h += '</tbody></table></div>' + (lista.length > vis ? '<div class="pr-more"><button type="button" class="link" id="pr-mais">Show ' + Math.min(15, lista.length - vis) + ' more of ' + (lista.length - vis) + '</button></div>' : '') + '</section>' +
      '<p class="pr-foot">' + (local ? 'A topic is ranked at a store when it has 3 or more problem comments there. ' : '') + 'Incidence is per 100,000 transactions, so busy stores are not penalised for being busy.</p>';
    return h;
  }
  // Journey moment › topic
  function caminho(jid, t) { var n = JORN[jid].nome; return n === t ? [t] : [n, t]; }
  function JORNADA_DE(t) { for (var i = 0; i < D.JORNADA.length; i++) if (D.JORNADA[i].temas.indexOf(t) >= 0) return D.JORNADA[i].id; return null; }

  // One criterion: the measured value and a bar for the points it earns (0 to 1)
  function criterio(it, k) {
    var v = {
      sev: nf(it.sev, 1) + '<small> avg</small>',
      inc: nf(it.inc, 1) + '<small> · ' + nf(it.ratio, 1) + '×</small>',
      amp: it.lojas + '<small> stores</small>',
      ten: it.ten == null ? '<small>no comparison</small>' : (it.ten >= 0 ? '↑ ' : '↓ ') + nf(Math.abs(it.ten * 100)) + '%',
      con: '<span class="cr-src">' + ORDEM_FONTE.map(function (f) { return '<span class="' + (it.fontes.indexOf(f) >= 0 ? 'on' : 'off') + '" title="' + FONTE[f].nome + (it.fontes.indexOf(f) >= 0 ? '' : ': not flagged') + '">' + marcaFonte(f) + '</span>'; }).join('') + '</span>',
    }[k];
    var pt = it.pts[k];
    return '<span class="cr"><span class="cr-v tnum">' + v + '</span><span class="cr-bar" aria-label="' + nf(pt * 100) + '% of the points"><i style="width:' + (pt * 100).toFixed(0) + '%"></i></span></span>';
  }

  // Open row: journey → topic → reasons, and the comments behind it
  function detalhePrio(it) {
    var porM = {};
    it.itens.forEach(function (x) { porM[x.motivo] = (porM[x.motivo] || 0) + 1; });
    var mot = Object.keys(porM).map(function (m) { return { m: m, n: porM[m] }; }).sort(function (p, q) { return q.n - p.n; });
    var mx = Math.max.apply(null, [1].concat(mot.map(function (x) { return x.n; })));
    var mSel = porM[st.prio.motivo] ? st.prio.motivo : '';
    var coms = it.itens.filter(function (x) { return !mSel || x.motivo === mSel; }).sort(function (p, q) { return q.grav - p.grav || dataDe(q) - dataDe(p); });
    var nComs = coms.length;
    var vistos = {}; coms = coms.filter(function (x) { if (vistos[x.texto]) return false; vistos[x.texto] = 1; return true; }).slice(0, 4);
    var jid = JORNADA_DE(it.tema), jn = JORN[jid], jI = D.JORNADA.indexOf(jn);
    var porF = ORDEM_FONTE.map(function (f) { return { f: f, n: it.itens.filter(function (x) { return x.fonte === f; }).length }; }).filter(function (x) { return x.n; });
    return '<div class="pr-detail"><div class="pr-why-col">' +
      // Where in the stop: the six moments, this one marked
      '<div class="pr-jrn"><p class="pr-jrn-k">Moment of the journey</p><ol class="pr-rail" aria-label="Journey">' + D.JORNADA.map(function (x, i) {
        return '<li class="' + (i === jI ? 'on' : i < jI ? 'antes' : '') + '"' + (i === jI ? ' aria-current="step"' : '') + '><i aria-hidden="true"></i><span>' + esc(x.nome) + '</span></li>';
      }).join('') + '</ol></div>' +
      '<dl class="pr-path"><div><dt>Moment</dt><dd>' + esc(jn.nome) + '</dd></div><span aria-hidden="true">›</span><div><dt>Topic</dt><dd>' + esc(it.tema) + '</dd></div>' +
      (it.area ? '<span aria-hidden="true">›</span><div><dt>Store</dt><dd>' + esc(it.area) + '</dd></div>' : '') + '</dl>' +
      '<h3>Reasons behind it <small>' + it.n + ' problem comments</small></h3><ul class="pr-mot pr-mot-btn">' + mot.map(function (x) {
        var on = x.m === mSel;
        return '<li><button type="button" data-motivo="' + esc(x.m) + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '><span class="l">' + esc(x.m) + '</span><span class="track"><span class="fill" style="width:' + (x.n / mx * 100).toFixed(1) + '%"></span></span><b class="tnum">' + x.n + '</b><span class="pc tnum">' + nf(x.n / it.n * 100) + '%</span></button></li>';
      }).join('') + '</ul><p class="pr-hint">Pick a reason to read its comments.</p><p class="pr-srcline">' + porF.map(function (x) { return '<span>' + marcaFonte(x.f) + FONTE[x.f].curto + ' <b class="tnum">' + x.n + '</b></span>'; }).join('') + '</p>' +
      '<p class="pr-pts">Score ' + it.score + ': ' + PESOS[it.area ? 'local' : 'global'].map(function (w) { return w[1].toLowerCase() + ' ' + nf(w[2] * it.pts[w[0]]) + '/' + w[2]; }).join(', ') + '.</p></div>' +
      '<div class="pr-com-col"><h3>What they wrote <small>' + (mSel ? esc(mSel) + ' · ' + nComs + (nComs === 1 ? ' comment' : ' comments') + ' · <button type="button" class="link" data-motivo="">All reasons</button>' : 'Most severe first') + '</small></h3><ul class="pr-com">' + coms.map(function (x) {
        return '<li><button type="button" data-abrir="' + x.id + '">' + marcaFonte(x.fonte, x.canal) + '<span class="t"><span class="mot">' + esc(x.motivo) + '</span><span class="q">“' + esc(x.texto) + '”</span><span class="m">' + selo(x.grav) + '<span>' + esc(x.area) + ' · ' + quando(x) + '</span></span></span></button></li>';
      }).join('') + '</ul><button type="button" class="btn btn-outline" data-verfb="' + esc(it.id) + '">View all ' + it.n + ' in Feedback' + ic('seta') + '</button></div></div>';
  }

  function ligarPrio() {
    var p = st.prio;
    $$('[data-jornada]').forEach(function (b) { b.onclick = function () { p.jornada = p.jornada === b.dataset.jornada ? '' : b.dataset.jornada; p.aberto = null; render(); }; });
    $$('[data-pnivel]').forEach(function (b) { b.onclick = function () { p.nivel = b.dataset.pnivel; p.aberto = null; p.mais = 0; render(); }; });
    if ($('pr-mais')) $('pr-mais').onclick = function () { p.mais = Math.max(15, p.mais || 0) + 15; render(); };
    $$('tr[data-pid]').forEach(function (tr) {
      var go = function () { p.aberto = p.aberto === tr.dataset.pid ? null : tr.dataset.pid; p.motivo = ''; var y = window.scrollY; render(); window.scrollTo(0, y); var n = document.querySelector('tr[data-pid="' + CSS.escape(tr.dataset.pid) + '"]'); if (n) n.focus({ preventScroll: true }); };
      tr.onclick = go; tr.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
    $$('.pr-com [data-abrir]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); abrirGaveta(b.dataset.abrir); }; });
    $$('.pr-detail [data-motivo]').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); p.motivo = p.motivo === b.dataset.motivo ? '' : b.dataset.motivo; var y = window.scrollY; render(); window.scrollTo(0, y); };
    });
    $$('[data-verfb]').forEach(function (b) {
      b.onclick = function () { var a = b.dataset.verfb.split('|'); if (a[0]) st.area = a[0]; irFeedback({ tema: a[1], grav: '3+' }); };
    });
  }

  // ======================================================================
  // FEEDBACK: every comment from every source, with severity 1–5 set by rules (alerts are severity 4–5)
  // ======================================================================
  var GRAVS = [['', 'Any severity'], ['45', 'Alerts · severity 4–5'], ['3+', 'Severity 3 to 5'], ['5', '5 · Critical'], ['4', '4 · High'], ['3', '3 · Medium'], ['2', '2 · Low'], ['1', '1 · None']];
  function passaGrav(g, v) { return !v || (v === '45' ? g >= 4 : v === '3+' ? g >= 3 : g === +v); }
  function irFeedback(f) {
    st.fb = Object.assign({ q: '', fonte: '', grav: '', tema: '', resp: '', agrupar: st.fb.agrupar }, f || {});
    if (location.hash === '#/feedback') render(); else location.hash = '#/feedback';
  }
  function pgFeedback() {
    var j = janela(), c = st.fb;
    var base = filtrarF(j.d0, j.d1, undefined, temTexto);
    var semTexto = filtrarF(j.d0, j.d1, undefined, function (x) { return !x.texto; }).length;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    return '<div class="page-head"><div><h1>Feedback</h1><p class="meta">' + esc(areaTxt()) + ' · ' + periodoTxt(j) + ' · <b class="tnum">' + nf(base.length) + '</b> comments from 4 sources' +
      (semTexto ? '<span class="meta-sub"> · plus ' + nf(semTexto) + ' survey scores without a comment, counted in the NPS</span>' : '') + '</p></div>' + filtros({ area: true }) + '</div>' +
      '<div class="sev-strip" id="sev-strip" role="group" aria-label="Severity"></div>' +
      '<div class="toolbar">' +
      '<div class="input-wrap">' + ic('lupa') + '<label class="sr" for="f-q">Search</label><input class="input" id="f-q" type="search" placeholder="Search text, ID, store or reason" value="' + esc(c.q) + '" autocomplete="off"></div>' +
      '<label class="sr" for="f-fonte">Source</label><select class="select" id="f-fonte">' + opt('', 'All sources', c.fonte) + ORDEM_FONTE.map(function (f) { return opt(f, FONTE[f].nome, c.fonte); }).join('') + '</select>' +
      '<label class="sr" for="f-grav">Severity</label><select class="select" id="f-grav">' + GRAVS.map(function (g) { return opt(g[0], g[1], c.grav); }).join('') + '</select>' +
      '<label class="sr" for="f-tema">Topic</label><select class="select" id="f-tema">' + opt('', 'All topics', c.tema) + D.TEMAS.map(function (t) { return opt(t.nome, t.nome, c.tema); }).join('') + '</select>' +
      '<label class="sr" for="f-resp">Reply</label><select class="select" id="f-resp">' + opt('', 'Replied or not', c.resp) + opt('nao', 'Waiting for a reply', c.resp) + opt('sim', 'Replied', c.resp) + '</select>' +
      '<span class="spacer"></span>' +
      '<span class="inline">Group by <select class="select" id="f-agrupar" data-label="Group by">' + [['grav', 'Severity'], ['estado', 'Status'], ['fonte', 'Source'], ['area', 'Store'], ['tema', 'Topic']].map(function (o) { return opt(o[0], o[1], c.agrupar); }).join('') + '</select></span>' +
      '</div><section class="panel"><div class="tbl-wrap" id="fb-tabela"></div></section>';
  }
  // Everything except the severity filter, so the strip can count each level
  function fbBase() {
    var j = janela(), c = st.fb, q = norm(c.q.trim());
    return filtrarF(j.d0, j.d1, undefined, temTexto).filter(function (x) {
      return (!c.fonte || x.fonte === c.fonte) && (!c.tema || x.tema === c.tema) &&
        (!c.resp || (c.resp === 'sim' ? isResp(x) : x.fonte !== 'voc' && x.sentimento !== 'positive' && !isResp(x) && porTratar(x))) &&
        (!q || norm(x.texto + ' ' + (x.original || '') + ' ' + x.id + ' ' + x.area + ' ' + x.tema + ' ' + (x.motivo || '') + ' ' + x.canal).indexOf(q) >= 0);
    });
  }
  function desenharFaixaGrav() {
    var el = $('sev-strip'); if (!el) return;
    var base = fbBase(), tot = Math.max(1, base.length);
    el.innerHTML = '<p class="todo-title">Severity<a class="link" href="#/method">Rules</a></p>' + [5, 4, 3, 2, 1].map(function (g) {
      var n = base.filter(function (x) { return x.grav === g; }).length, on = passaGrav(g, st.fb.grav) && !!st.fb.grav;
      return '<button type="button" class="sev-stat' + (on ? ' on' : '') + '" data-g="' + g + '" aria-pressed="' + on + '">' + selo(g) + '<b class="tnum">' + nf(n) + '</b><span class="s tnum">' + nf(n / tot * 100) + '%</span></button>';
    }).join('') + '<button type="button" class="sev-stat sev-alert' + (st.fb.grav === '45' ? ' on' : '') + '" data-g="45" aria-pressed="' + (st.fb.grav === '45') + '"><span class="k">' + ic('raio') + 'Alerts</span><b class="tnum">' + nf(base.filter(function (x) { return x.grav >= 4; }).length) + '</b><span class="s">severity 4–5, sent by email and Teams</span></button>';
    $$('[data-g]', el).forEach(function (b) {
      b.onclick = function () { var v = b.dataset.g; st.fb.grav = st.fb.grav === v ? '' : v; $('f-grav').value = st.fb.grav; $('f-grav').dispatchEvent(new Event('sync')); desenharFaixaGrav(); desenharFeedback(); };
    });
  }
  function fbFiltrados() { return fbBase().filter(function (x) { return passaGrav(x.grav, st.fb.grav); }); }
  function gruposFb(lista) {
    var a = st.fb.agrupar;
    if (a === 'grav') return [5, 4, 3, 2, 1].map(function (g) { return { id: String(g), nome: g + ' · ' + NIVEL_GRAV[g], cor: ['', '#C9C6C0', '#A3A19D', '#D08A00', '#C2362E', '#8C1D18'][g], itens: lista.filter(function (x) { return x.grav === g; }) }; });
    if (a === 'estado') return ESTADOS.map(function (e) { return { id: e.id, nome: e.id, cor: e.cor, itens: lista.filter(function (x) { return estadoDe(x) === e.id; }) }; });
    if (a === 'fonte') return ORDEM_FONTE.map(function (f) { return { id: f, nome: FONTE[f].nome, cor: '#005555', itens: lista.filter(function (x) { return x.fonte === f; }) }; });
    if (a === 'area') return D.AREAS.map(function (ar) { return { id: ar, nome: ar, cor: '#005555', itens: lista.filter(function (x) { return x.area === ar; }) }; }).sort(function (p, q) { return q.itens.length - p.itens.length; });
    return D.TEMAS.map(function (t) { return { id: t.nome, nome: t.nome, cor: '#005555', itens: lista.filter(function (x) { return x.tema === t.nome; }) }; }).sort(function (p, q) { return q.itens.length - p.itens.length; });
  }
  function desenharFeedback() {
    var el = $('fb-tabela'); if (!el) return;
    var lista = fbFiltrados();
    if (!lista.length) {
      el.innerHTML = vazio('No comments match these filters', 'Nothing ' + (st.area ? 'at ' + esc(st.area) : 'in the 35 stores') + ' for ' + periodoTxt(janela()) + ' with this search and these filters.', 'Clear filters');
      el.querySelector('[data-limpar]').onclick = function () { irFeedback({}); };
      return;
    }
    var gs = gruposFb(lista).filter(function (g) { return g.itens.length; });
    var EST = {}; ESTADOS.forEach(function (e) { EST[e.id] = e; });
    var html = '<table class="tbl cases fb"><colgroup><col class="f-id"><col class="f-txt"><col class="f-src"><col class="f-nota"><col class="f-area"><col class="f-tema"><col class="f-grav"><col class="f-est"><col class="f-when"></colgroup>' +
      '<thead><tr><th>ID</th><th>Comment</th><th>Source</th><th>Score</th><th>Store</th><th>Topic</th><th>Severity</th><th style="text-align:center">Status</th><th>Received</th></tr></thead><tbody>';
    gs.forEach(function (g) {
      var chave = 'fb:' + st.fb.agrupar + ':' + g.id;
      var aberto = st.abertos[chave] != null ? st.abertos[chave] : !(st.fb.agrupar === 'grav' && +g.id <= 2 && !st.fb.grav) && !(st.fb.agrupar === 'estado' && g.id === 'Closed');
      var n = st.mostrar[chave] || 12;
      g.itens.sort(function (p, q) { return q.grav - p.grav || (porTratar(q) - porTratar(p)) || dataDe(q) - dataDe(p); });
      html += '<tr class="group-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" class="group-toggle" data-grupo="' + esc(chave) + '" aria-expanded="' + aberto + '">' + ic('baixo') + esc(g.nome) + '<span class="n tnum">' + nf(g.itens.length) + '</span></button></td></tr>';
      if (!aberto) return;
      g.itens.slice(0, n).forEach(function (x) {
        var e = EST[estadoDe(x)];
        html += '<tr class="row-link' + (st.drawer === x.id ? ' is-open' : '') + '" data-id="' + x.id + '" data-grupo-de="' + esc(chave) + '" tabindex="0" style="--g:' + g.cor + '">' +
          '<td class="id">' + x.id + '</td>' +
          '<td class="txt" title="' + esc(x.texto) + '">' + esc(x.texto) + (x.lingua && x.lingua !== 'en' && x.fonte === 'google' && x.original ? '<span class="lang" title="Translated from ' + LINGUA[x.lingua] + '">' + x.lingua.toUpperCase() + '</span>' : '') + '</td>' +
          '<td class="ell"><span class="src-cell">' + marcaFonte(x.fonte, x.canal) + '<span>' + esc(x.fonte === 'meta' ? x.canal : FONTE[x.fonte].curto) + '</span></span></td>' +
          '<td>' + nota(x) + '</td>' +
          '<td class="ell">' + esc(x.area) + '</td>' +
          '<td class="ell" title="' + esc(x.tema + ' · ' + (x.motivo || '')) + '">' + esc(curtoTema(x.tema)) + '</td>' +
          '<td>' + selo(x.grav) + '</td>' +
          '<td class="state-cell"><span class="state st-' + e.cls + '">' + e.id + '</span></td>' +
          '<td class="ell tnum" style="color:var(--muted)">' + quando(x) + '</td></tr>';
      });
      if (g.itens.length > n) html += '<tr class="more-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" data-mais="' + esc(chave) + '">Show ' + Math.min(12, g.itens.length - n) + ' more of ' + nf(g.itens.length - n) + '</button></td></tr>';
    });
    el.innerHTML = html + '</tbody></table>';

    $$('.group-toggle', el).forEach(function (b) {
      b.onclick = function () {
        if (el.dataset.anim) return;
        var abrir = b.getAttribute('aria-expanded') !== 'true', g = b.dataset.grupo;
        function linhas() { return $$('tr[data-grupo-de="' + g + '"]', el).concat($$('tr.more-row [data-mais="' + g + '"]', el).map(function (x) { return x.closest('tr'); })); }
        function focar() { var nb = $$('.group-toggle', el).filter(function (x) { return x.dataset.grupo === g; })[0]; if (nb) nb.focus(); }
        st.abertos[g] = abrir;
        if (abrir) { desenharFeedback(); focar(); expandirLinhas(linhas(), true); return; }
        b.setAttribute('aria-expanded', 'false'); el.dataset.anim = '1';
        expandirLinhas(linhas(), false, function () { delete el.dataset.anim; desenharFeedback(); focar(); });
      };
    });
    $$('[data-mais]', el).forEach(function (b) { b.onclick = function () { st.mostrar[b.dataset.mais] = (st.mostrar[b.dataset.mais] || 12) + 12; desenharFeedback(); }; });
    $$('tr[data-id]', el).forEach(function (tr) {
      tr.onclick = function () { abrirGaveta(tr.dataset.id); };
      tr.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirGaveta(tr.dataset.id); } };
    });
  }
  function ligarFeedback() {
    var t;
    $('f-q').oninput = function (e) { clearTimeout(t); t = setTimeout(function () { st.fb.q = e.target.value; desenharFaixaGrav(); desenharFeedback(); }, 120); };
    ['fonte', 'grav', 'tema', 'resp', 'agrupar'].forEach(function (k) { $('f-' + k).onchange = function (e) { st.fb[k] = e.target.value; desenharFaixaGrav(); desenharFeedback(); }; });
    desenharFaixaGrav();
    desenharFeedback();
  }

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

  var focoAntes = null;
  function abrirGaveta(id) {
    if (!st.drawer) focoAntes = document.activeElement;
    st.drawer = id;
    desenharGaveta();
    $$('#fb-tabela tr[data-id]').forEach(function (tr) { tr.classList.toggle('is-open', tr.dataset.id === id); });
    var b = $('dr-fechar'); if (b) b.focus();
  }
  function fecharGaveta() {
    st.drawer = null;
    sair($('drawer'), 360); sair($('drawer-scrim'), 360);
    $$('#fb-tabela tr.is-open').forEach(function (tr) { tr.classList.remove('is-open'); });
    if (focoAntes && document.body.contains(focoAntes)) focoAntes.focus();
  }

  function destino(x) { return x.fonte === 'crm' ? 'the CRM' : x.fonte === 'meta' ? x.canal : 'Google Business Profile'; }
  var POR_ID = {}; D.FEEDBACK.forEach(function (x) { POR_ID[x.id] = x; });

  function desenharGaveta() {
    var x = POR_ID[st.drawer];
    if (!x) { fecharGaveta(); return; }
    var e = estadoDe(x), resp = isResp(x), pede = x.fonte !== 'voc' && x.sentimento !== 'positive' || x.fonte === 'google';
    var recolha = new Date(dataDe(x).getTime() + DIA), r = REGRA[x.regra];
    var origem = { google: 'Posted on Google', voc: 'Answered the VoC survey', crm: x.canal === 'Complaints book' ? 'Entered in the complaints book' : 'Complaint by email or phone', meta: 'Posted on ' + x.canal }[x.fonte];
    var passos = [
      { ok: true, ic: 'entrada', t: origem, s: dataLonga(x) + ' · collected at 02:00 on ' + recolha.getDate() + ' ' + MES[recolha.getMonth()] },
      { ok: true, ic: 'etiqueta', t: 'Read by AI', s: caminho(x.jornada, x.tema).concat(x.motivo).join(' › ') },
      { ok: true, ic: 'pessoaSeta', t: 'Assigned to ' + x.responsavel, s: 'Manager of ' + x.area },
    ];
    if (x.grav >= 4) passos.push({ ok: true, ic: 'raio', t: 'Alert sent', s: 'Severity ' + x.grav + ': email to ' + x.responsavel + ', Teams message to Operations' });
    if (x.fonte === 'voc') passos.push({ ok: true, ic: 'conversa', t: 'No public reply', s: 'Survey answers are followed up by the CX team, not answered in public' });
    else passos.push(resp ? { ok: true, ic: 'conversa', t: 'Replied', s: respondidoAgora[x.id] ? 'Just now, in this session' : nf(x.horas) + ' h after it arrived' }
        : { ok: false, ic: 'relogio', t: 'Reply not sent yet', s: 'Waiting for ' + diasAtras(x) + (diasAtras(x) === 1 ? ' day' : ' days') });
    if (e === 'Closed') passos.push({ ok: true, ic: 'certo', t: 'Closed', s: resp ? 'Case closed' : 'Closed without a reply' });

    var el = $('drawer');
    var orig = x.original && st.original, temOrig = !!x.original && x.lingua !== 'en';
    var quem = x.fonte === 'google' ? 'Google review by ' + esc(x.autor) : x.fonte === 'voc' ? 'Survey answer · ' + esc(x.perfil.idade) + ', ' + esc(x.perfil.viagem.toLowerCase()) + ' trip, ' + esc(x.perfil.freq.toLowerCase()) : esc(x.recomenda != null ? 'Facebook recommendation' : canalTxt(x)) + ' · ' + esc(x.autor);
    var podeResp = x.fonte !== 'voc' && !resp;
    el.innerHTML = '<div class="dr-head">' + marcaFonte(x.fonte, x.canal) + '<span class="id">' + x.id + '</span><span class="sp"></span><button type="button" class="icon-btn" id="dr-fechar" aria-label="Close">' + ic('fechar') + '</button></div>' +
      '<div class="dr-body"><h2 id="drawer-title"' + (orig ? ' lang="' + x.lingua + '"' : '') + '>' + esc(orig ? x.original : x.texto) + '</h2>' +
      (temOrig ? '<p class="tr-line">' + (orig ? 'Original in ' + LINGUA[x.lingua] : 'Translated from ' + LINGUA[x.lingua]) + '<span aria-hidden="true">·</span><button type="button" class="link" id="dr-orig" aria-pressed="' + !!orig + '">' + (orig ? 'Show translation' : 'Show original') + '</button></p>' : '') +
      '<p class="q-meta">' + nota(x) + '<span>' + quem + '</span><span aria-hidden="true">·</span><span>' + quando(x) + '</span></p>' +
      '<dl class="kv">' +
      '<dt><label for="dr-estado">Status</label></dt><dd><select class="select" id="dr-estado">' + ESTADOS.map(function (s) { return '<option' + (s.id === e ? ' selected' : '') + '>' + s.id + '</option>'; }).join('') + '</select></dd>' +
      '<dt>Owner</dt><dd>' + avatar(x.responsavel) + esc(x.responsavel) + '</dd>' +
      '<dt>Store</dt><dd><a class="link" href="#/stores/' + slug(x.area) + '">' + esc(x.area) + '</a></dd>' +
      '<dt>Severity</dt><dd>' + selo(x.grav) + '</dd>' +
      '</dl>' +
      '<div class="rule-box"><p class="ai-h">' + ic('etiqueta') + 'Why severity ' + x.grav + '<a class="link" href="#/method">All rules</a></p><p><b>' + r.id + ' · ' + esc(r.nome) + '.</b> ' + esc(r.quando) + '</p><p class="ai-note">The first rule that matches sets the level, like a Text iQ topic model.</p></div>' +
      '<div class="ai-box"><p class="ai-h">' + ic('etiqueta') + 'Read by AI<span>Azure OpenAI, EU region</span></p><dl>' +
      '<div><dt>Journey</dt><dd>' + esc(JORN[x.jornada].nome) + '</dd></div>' +
      '<div><dt>Topic</dt><dd>' + esc(x.tema) + '</dd></div>' +
      '<div><dt>Reason</dt><dd>' + esc(x.motivo) + '</dd></div>' +
      '<div><dt>Sentiment</dt><dd>' + x.sentimento.charAt(0).toUpperCase() + x.sentimento.slice(1) + '</dd></div></dl>' +
      '<p class="ai-note">Only the text is sent, never the author.</p></div><h3>History</h3><ol class="steps">' + passos.map(function (p) {
        return '<li><span class="dot ' + (p.ok ? 'done' : 'todo') + '">' + ic(p.ic) + '</span><div><b>' + esc(p.t) + '</b><span>' + esc(p.s) + '</span></div></li>';
      }).join('') + '</ol>' +
      (podeResp && pede ? '<div class="reply"><h3>Reply</h3><label for="dr-texto">Template for ' + esc(x.sentimento === 'positive' ? 'praise' : x.tema.toLowerCase()) + '. Edit it before sending' + (x.lingua && x.lingua !== 'en' ? ', and reply in ' + LINGUA[x.lingua] : '') + '.</label><textarea id="dr-texto">' + esc(modelo(x)) + '</textarea></div>' : '') +
      '</div>' +
      (podeResp && pede ? '<div class="dr-foot"><span class="hint">Send it in ' + esc(destino(x)) + '.</span><button type="button" class="btn btn-outline" id="dr-copiar">' + ic('copiar') + 'Copy</button><button type="button" class="btn btn-primary" id="dr-feito">' + ic('certo') + 'Mark as replied</button></div>' : '');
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
    $$('.kv a, .rule-box a', el).forEach(function (a) { a.addEventListener('click', function () { fecharGaveta(); }); });
  }
  function atualizarDepoisDeMudar() {
    var r = rota();
    if (r.p === 'feedback') { desenharFaixaGrav(); desenharFeedback(); contarNav(); desenharGaveta(); }
    else render();
  }
  $('drawer-scrim').onclick = fecharGaveta;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (st.drawer) fecharGaveta(); else fecharMenu(); }
  });

  // ======================================================================
  // ÁREAS DE SERVIÇO
  // ======================================================================
  function linhasAreas() {
    var j = janela(), f = st.areasF, q = norm(f.q.trim());
    var voc = filtrarF(j.d0, j.d1, '', function (x) { return x.fonte === 'voc'; });
    var linhas = D.AREAS.map(function (a) {
      var rows = filtrar(j.d0, j.d1, a), prev = filtrar(j.p0, j.p1, a);
      var k = indicadores(rows), kp = indicadores(prev);
      var neg = rows.filter(isNeg);
      var top = D.TEMAS.map(function (t) { return [t, neg.filter(function (x) { return x.tema === t.nome; }).length]; }).sort(function (p, q) { return q[1] - p[1]; })[0];
      return { a: a, info: D.AREA_INFO[a], k: k, kp: kp, top: top, nps: npsDe(voc.filter(function (x) { return x.area === a; })), sh: partilha([a], j.d0, j.d1) };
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
      partilha: function (p, r) { return p.sh.v - r.sh.v; },
      nps: function (p, r) { return (p.nps.v == null ? 999 : p.nps.v) - (r.nps.v == null ? 999 : r.nps.v); },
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
      '<span class="inline">Sort by <select class="select" id="a-ordem" data-label="Sort by">' + [['rating-desc', 'Highest rated'], ['rating', 'Lowest rated'], ['nps', 'Lowest NPS'], ['partilha', 'Fewest reviews per sale'], ['total', 'Most reviews'], ['abertos', 'Most to handle'], ['nome', 'Name A–Z'], ['nome-desc', 'Name Z–A']].map(function (o) { return opt(o[0], o[1], f.ordem); }).join('') + '</select></span>' +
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
    // Ask for reviews: the network rate and the stores furthest below it
    var shAll = partilha(D.AREAS, j.d0, j.d1), mediaSh = shAll.v;
    var poucas = linhasAreas().slice().sort(function (p, q) { return p.sh.v - q.sh.v; }).filter(function (l) { return l.sh.v < mediaSh * 0.75; });
    var h = '<section class="share-strip" aria-label="Reviews per sale"><div class="sh-txt"><b>Ask for reviews</b><span>Colibri gets <b class="tnum">' + nf(mediaSh, 1) + '</b> Google reviews per 10,000 transactions. ' +
      (poucas.length ? poucas.length + (poucas.length === 1 ? ' store is' : ' stores are') + ' a quarter or more below that, so a QR code at the till or on the receipt would help most there.' : 'No store is far below that.') + '</span></div>' +
      (poucas.length ? '<ul class="sh-list">' + poucas.slice(0, 5).map(function (l) { return '<li><button type="button" data-area="' + esc(l.a) + '"><span>' + esc(l.a) + '</span><b class="tnum">' + nf(l.sh.v, 1) + '</b></button></li>'; }).join('') + '</ul>' : '') + '</section>' +
      '<section class="panel"><div class="lojas-wrap"><table class="tbl tbl-lojas"><thead><tr><th class="loja-th">Store</th><th>Manager</th><th class="num">Reviews</th><th class="num">1–2★</th><th class="num">Google rating</th><th class="num" title="Google reviews per 10,000 transactions">Reviews / 10k sales</th><th class="num" title="VoC survey, promoters minus detractors">NPS</th><th class="num">Replied</th><th class="num">To handle</th><th>Main topic</th></tr></thead><tbody>' +
      linhas.map(function (l) {
        var d = delta(l.k.neg, l.kp.neg, false, 'abs');
        return '<tr class="row-link" data-area="' + esc(l.a) + '" tabindex="0"><td' + (fotoLoja(l.a) ? ' class="loja-td com-foto" style="--foto:url(\'' + new URL(fotoLoja(l.a).src, location.href).href + '\')"' : ' class="loja-td"') + '><span class="loja-cell"><span><span class="strong">' + esc(l.a) + '</span><span class="sub">' + l.info.via + ' · ' + l.info.km + ' · ' + l.info.sentido + '</span></span></span></td>' +
          '<td class="c-gestor"><span class="who-cell">' + avatar(l.info.gestor) + '<span>' + esc(l.info.gestor) + '</span></span></td>' +
          '<td class="num" data-l="Reviews"><span class="n">' + nf(l.k.total) + '</span></td>' +
          '<td class="num" data-l="1–2★"><span class="n">' + nf(l.k.neg) + '</span>' + (d.cls === 'flat' ? '' : pilula(d)) + '</td>' +
          '<td class="num" data-l="Rating">' + (l.k.rating == null ? '–' : '<span class="n">' + nf(l.k.rating, 1) + '</span><span class="rate-star" aria-hidden="true">★</span>') + '</td>' +
          '<td class="num" data-l="Reviews / 10k sales"><span class="n' + (l.sh.v < mediaSh * 0.75 ? ' poucas' : '') + '">' + nf(l.sh.v, 1) + '</span></td>' +
          '<td class="num" data-l="NPS">' + (l.nps.n < 10 ? '<span class="n muted" title="Fewer than 10 survey answers">–</span>' : '<span class="n" title="' + l.nps.n + ' survey answers">' + sinal(l.nps.v) + '</span>') + '</td>' +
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
    $$('[data-tratar]', el).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); st.area = b.dataset.tratar; irFeedback({ fonte: 'google', agrupar: 'estado' }); }; });
    $$('.sh-list [data-area]', el).forEach(function (b) { b.onclick = function () { irArea(b.dataset.area); }; });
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

    var todasF = filtrarF(j.d0, j.d1, nome), todasP = filtrarF(j.p0, j.p1, nome);
    var pend = todasF.filter(function (x) { return x.fonte !== 'voc' && x.texto && porTratar(x); }).sort(function (a, b) { return b.grav - a.grav || dataDe(b) - dataDe(a); });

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
      '<div class="scd-actions"><button type="button" class="btn btn-primary" id="a-casos">View store feedback</button><a class="btn btn-outline" href="' + mapa + '" target="_blank" rel="noopener">Open in Google Maps' + ic('seta') + '</a></div>' +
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
    h += '<section class="pending" aria-labelledby="t-pend"><div class="pending-head"><h2 id="t-pend">To handle</h2><span class="tnum">' + (pend.length ? pend.length + (pend.length === 1 ? ' open comment' : ' open comments') + ', all sources' : 'Nothing pending') + '</span></div>' +
      (pend.length ? pend.slice(0, 3).map(function (x) {
        return '<div class="pending-item"><div class="t"><b>' + esc(x.texto) + '</b><span class="m">' + marcaFonte(x.fonte, x.canal) + nota(x) + esc(x.tema) + '<span aria-hidden="true">·</span>' + quando(x) + '<span aria-hidden="true">·</span>' + selo(x.grav) + '</span></div><button type="button" class="btn btn-outline" data-abrir="' + x.id + '">Open</button></div>';
      }).join('') + (pend.length > 3 ? '<div style="padding:10px 12px 4px"><button type="button" class="link" id="a-pend">View all ' + pend.length + ' open comments' + ic('seta') + '</button></div>' : '')
        : '<div class="pending-item"><div class="t"><b style="font-weight:500">Every comment at this store is replied or closed.</b></div></div>') + '</section>';

    // Números
    function stat(kx, v, unid, d) { return '<div class="stat"><p class="k">' + kx + '</p><p class="v tnum">' + v + (unid ? '<small>' + unid + '</small>' : '') + pilula(d) + '</p></div>'; }
    h += '<section class="panel"><div class="panel-head"><h2>Summary</h2><p>' + periodoTxt(j) + ', compared with the previous period</p></div><div class="stat-row">' +
      stat('Reviews', nf(k.total), '', delta(k.total, kp.total, null, 'rel')) +
      stat('1–2 star reviews', nf(k.neg), '', delta(k.neg, kp.neg, false, 'rel')) +
      stat('Google rating', k.rating == null ? '–' : nf(k.rating, 1), k.rating == null ? '' : 'out of 5', delta(k.rating, kp.rating, true, 'dec')) +
      stat('Replied', k.taxa == null ? '–' : nf(k.taxa), k.taxa == null ? '' : '%', delta(k.taxa, kp.taxa, true, 'pp')) +
      stat('Reviews per 10k sales', nf(partilha([nome], j.d0, j.d1).v, 1), '', delta(partilha([nome], j.d0, j.d1).v, partilha([nome], j.p0, j.p1).v, true, 'dec')) +
      stat('NPS', sinal(npsDe(todasF).v), '', delta(npsDe(todasF).v, npsDe(todasP).v, true, 'abs')) +
      '</div></section>';

    // Where the feedback comes from, and the topics to act on at this store
    var porF = ORDEM_FONTE.map(function (f) { var r = todasF.filter(function (x) { return x.fonte === f; }); return { f: f, n: r.length, r: r }; });
    var mxF = Math.max.apply(null, [1].concat(porF.map(function (x) { return x.n; })));
    function medida(x) {
      if (x.f === 'google') { var g = netGoogle(x.r); return g.rating == null ? '' : nf(g.rating, 1) + '★'; }
      if (x.f === 'voc') { var v = npsDe(x.r); return v.n < 10 ? '' : 'NPS ' + sinal(v.v); }
      var p = x.r.filter(function (y) { return y.sentimento === 'negative'; }).length;
      return x.n ? nf(p / x.n * 100) + '% negative' : '';
    }
    h += '<div class="two-col loja-360"><section class="panel"><div class="panel-head"><h2>Feedback by source</h2><p>' + nf(todasF.length) + ' in ' + periodoTxt(j) + '</p></div><div class="panel-body"><ul class="src-rows src-rows-lg">' + porF.map(function (x) {
      return '<li>' + marcaFonte(x.f) + '<span class="l">' + FONTE[x.f].nome + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.n / mxF * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(x.n) + '</b><span class="m tnum">' + medida(x) + '</span></li>';
    }).join('') + '</ul></div></section>' +
      '<section class="panel ov-act"><div class="panel-head"><h2>Where to act here</h2><a class="link" href="#/priorities" id="a-prio">All priorities</a></div>' + listaPrio(prioridades('local', j, nome), 3, false) + '</section></div>';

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
    $('a-casos').onclick = function () { st.area = nome; irFeedback({}); };
    ligarPrioLinks(document.querySelector('.loja-360'));
    if ($('a-prio')) $('a-prio').onclick = function () { st.area = nome; st.prio.nivel = 'local'; st.prio.aberto = null; };
    $$('[data-contacto]').forEach(function (b) { b.onclick = function () { toast((b.dataset.contacto === 'Email' ? 'An email to ' : 'A Teams chat with ') + D.AREA_INFO[nome].gestor + ' would open here.'); }; });
    if ($('a-tratar')) $('a-tratar').onclick = function () { st.area = nome; irFeedback({ fonte: 'google', agrupar: 'estado' }); };
    if ($('a-pend')) $('a-pend').onclick = function () { st.area = nome; irFeedback({ resp: 'nao' }); };
    $$('[data-abrir]').forEach(function (b) { b.onclick = function () { abrirGaveta(b.dataset.abrir); }; });
    $$('.bar-row').forEach(function (b) { b.onclick = function () { st.area = nome; irFeedback({ fonte: 'google', tema: b.dataset.tema }); }; });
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
  // METHOD: sources and coverage, periods, who writes, severity rules, priority score
  // ======================================================================
  function pgMetodo() {
    var j = janela(), rows = filtrarF(j.d0, j.d1);
    function sec(id, t, sub, corpo) { return '<section class="panel mt-sec" aria-labelledby="mt-' + id + '"><div class="panel-head"><div><h2 id="mt-' + id + '">' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' + corpo + '</section>'; }
    var h = '<div class="page-head"><div><h1>Method</h1><p class="meta">Where the numbers come from and how comments are classified and ranked · ' + esc(areaTxt()) + ' · ' + periodoTxt(j) + '</p></div>' + filtros({ area: true }) + '</div>' +
      '<nav class="mt-toc" aria-label="On this page"><a href="#mt-fontes">Sources</a><a href="#mt-perfil">Who gives feedback</a><a href="#mt-regras">Severity rules</a><a href="#mt-score">Priority score</a><a href="#mt-periodos">Periods</a></nav>';

    // 1. Sources and coverage
    var fs = D.FONTES_360.map(function (f) {
      var r = rows.filter(function (x) { return x.fonte === f.id; });
      var lojas = D.AREAS.filter(function (a) { return r.some(function (x) { return x.area === a; }); }).length;
      return { f: f, n: r.length, com: r.filter(temTexto).length, lojas: lojas };
    });
    h += sec('fontes', 'Sources and coverage', 'Every record is stored in the same shape: source, date, score, store, journey, reason, sentiment, severity and comment.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl"><thead><tr><th>Source</th><th>Score</th><th class="num">Records</th><th class="num">With a comment</th><th class="num">Stores</th><th>Public</th><th>What we know about the customer</th><th>Status</th></tr></thead><tbody>' +
      fs.map(function (x) {
        return '<tr><td><span class="src-cell">' + marcaFonte(x.f.id) + '<span><b>' + esc(x.f.nome) + '</b><span class="sub">' + esc(x.f.canais.join(', ')) + '</span></span></span></td><td>' + esc(x.f.metrica) + '</td>' +
          '<td class="num tnum">' + nf(x.n) + '</td><td class="num tnum">' + nf(x.com) + '</td><td class="num tnum">' + x.lojas + ' of ' + D.AREAS.length + '</td>' +
          '<td>' + (x.f.publico ? 'Yes' : 'No') + '</td><td>' + esc(x.f.perfil) + '</td><td><span class="badge ' + (x.f.fase === 'Pilot' ? 'ok' : 'dashed') + '">' + (x.f.fase === 'Pilot' ? 'In the pilot' : 'Next') + '</span></td></tr>';
      }).join('') + '</tbody></table></div><p class="mt-note">The sample data covers December 2023 to November 2026. In production every source is read each night at 02:00 and matched to the store by its store code. Transactions per store come from the BU, so problems can be counted per 100,000 transactions.</p>');

    // 2. Who gives feedback
    var v = rows.filter(function (x) { return x.fonte === 'voc'; });
    function grupo(t, chaves, f) {
      var c = chaves.map(function (k) { return { k: k, n: v.filter(function (x) { return f(x) === k; }).length }; }), tot = Math.max(1, v.length);
      return '<div class="mt-perfil"><h3>' + t + '</h3><ul class="pr-mot">' + c.map(function (x) { return '<li><span class="l">' + esc(x.k) + '</span><span class="track"><span class="fill" style="width:' + (x.n / tot * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(x.n / tot * 100) + '%</b></li>'; }).join('') + '</ul></div>';
    }
    var g = rows.filter(function (x) { return x.fonte === 'google'; }), lingC = {};
    g.forEach(function (x) { lingC[x.lingua] = (lingC[x.lingua] || 0) + 1; });
    var lings = Object.keys(lingC).sort(function (p, q) { return lingC[q] - lingC[p]; });
    h += sec('perfil', 'Who gives feedback', 'Only the VoC survey asks about the customer. Google and social media show a public name, complaints hold personal data that stays in the CRM.',
      '<div class="panel-body mt-perfis">' +
      grupo('Age · VoC', ['18–29', '30–44', '45–64', '65+'], function (x) { return x.perfil.idade; }) +
      grupo('Reason for the trip · VoC', ['Work', 'Holiday', 'Family visit', 'Other'], function (x) { return x.perfil.viagem; }) +
      grupo('How often they stop · VoC', ['First time', 'A few times a year', 'Monthly', 'Weekly'], function (x) { return x.perfil.freq; }) +
      '<div class="mt-perfil"><h3>Language of the text · Google</h3><ul class="pr-mot">' + lings.map(function (l) { return '<li><span class="l">' + LINGUA[l] + '</span><span class="track"><span class="fill" style="width:' + (lingC[l] / Math.max(1, g.length) * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(lingC[l] / Math.max(1, g.length) * 100) + '%</b></li>'; }).join('') + '</ul></div>' +
      '</div><p class="mt-note">' + nf(v.length) + ' survey answers and ' + nf(g.length) + ' Google reviews in this period. Google gives only the public name of the author; the language is read from the text by the AI. People who write a review are not a random sample: unhappy and very happy customers write more, which is why the survey NPS sits above the Google score.</p>');

    // 3. Severity rules
    var com = rows.filter(temTexto), totC = Math.max(1, com.length);
    h += sec('regras', 'Severity rules', 'Like a Text iQ topic model: the AI reads the topic, the reason and a few signals in the text (safety, money, closed, broken); then fixed rules, read from the top, give the level. The first rule that matches wins.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl mt-regras"><thead><tr><th>Level</th><th>Rule</th><th>When it applies</th><th class="num">Comments</th><th class="num">Share</th></tr></thead><tbody>' +
      D.REGRAS.map(function (r) {
        var n = com.filter(function (x) { return x.regra === r.id; }).length;
        return '<tr><td>' + selo(r.nivel) + '</td><td><b>' + r.id + ' · ' + esc(r.nome) + '</b></td><td class="mt-quando">' + esc(r.quando) + '</td><td class="num tnum"><button type="button" class="link" data-regra="' + r.nivel + '">' + nf(n) + '</button></td><td class="num tnum">' + nf(n / totC * 100) + '%</td></tr>';
      }).join('') + '</tbody></table></div><p class="mt-note">Severity 4 and 5 send an alert to the store manager by email and to Operations on Teams. The rules can be changed here without retraining anything; every comment keeps the rule that classified it.</p>');

    // 4. Priority score
    var expl = {
      sev: ['Average severity of the problem comments (levels 3 to 5)', 'Average of 4 or more'],
      inc: ['Problem comments per 100,000 transactions, against the average topic (Colibri) or the same topic across Colibri (store)', 'Twice the reference or more'],
      amp: ['Number of stores with at least one problem comment on the topic', 'Half the stores (18) or more'],
      ten: ['Change against the previous period of the same length, per transaction', 'Up 50% or more'],
      con: ['Sources that flag the topic: at a store, any comment; across Colibri, at least its fair share (1 in 12) of that source\'s problems', 'All 4 sources'],
    };
    var nomes = { sev: 'Severity', inc: 'Incidence', amp: 'Breadth', ten: 'Trend', con: 'Consistency' };
    function pesoDe(nv, k) { var w = PESOS[nv].filter(function (x) { return x[0] === k; })[0]; return w ? w[2] : '–'; }
    h += sec('score', 'Priority score', 'Each topic gets points from 0 to 100, at two levels: across Colibri (topic) and at each store (topic × store). Points grow in a straight line from zero up to the full-points mark.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl"><thead><tr><th>Criterion</th><th>What it measures</th><th>Full points when</th><th class="num">Colibri</th><th class="num">Store</th></tr></thead><tbody>' +
      ['sev', 'inc', 'amp', 'ten', 'con'].map(function (k) {
        return '<tr><td><b>' + nomes[k] + '</b></td><td class="mt-quando">' + expl[k][0] + '</td><td>' + expl[k][1] + '</td><td class="num tnum">' + pesoDe('global', k) + '</td><td class="num tnum">' + pesoDe('local', k) + '</td></tr>';
      }).join('') + '<tr class="mt-total"><td><b>Total</b></td><td></td><td></td><td class="num tnum">100</td><td class="num tnum">100</td></tr></tbody></table></div>' +
      '<div class="panel-body mt-niveis"><p>' + nivelTag('act') + '<span>70 or more. Someone owns it this week.</span></p><p>' + nivelTag('watch') + '<span>45 to 69. Check again next week.</span></p><p>' + nivelTag('ok') + '<span>Under 45. Keep an eye on it.</span></p></div>' +
      '<p class="mt-note">Small numbers are pulled towards the reference: two comments are added on both sides before comparing, so three comments in a quiet month do not look like a crisis. A topic is ranked at a store only with three or more problem comments in the period.</p>');

    // 5. Periods
    h += sec('periodos', 'Periods', '',
      '<div class="panel-body"><dl class="rules mt-dl">' +
      '<dt>Last month, 3, 6 or 12 months</dt><dd>Whole calendar months up to November 2026, compared with the same number of months just before.</dd>' +
      '<dt>All time</dt><dd>The default: no period filter, the whole history (Dec 2023 to Nov 2026), so there is nothing to compare with. Choose a period at the top to narrow it.</dd>' +
      '<dt>Custom dates</dt><dd>Any range, to the day, compared with the same number of days just before.</dd>' +
      '<dt>Charts over time</dt><dd>They always show the last 12 months, so there is history to compare with. The period chosen at the top is the shaded part. On the NPS and Google chart, each point pools three months of answers, so one quiet month does not swing the line.</dd>' +
      '<dt>Whole network or per store</dt><dd>Whole network ranks each topic across all 35 stores added together. Per store ranks each topic at each store, such as Restrooms at Aveiras North.</dd>' +
      '<dt>Store</dt><dd>Every page follows the store picked at the top. Priorities at store level compare the store with the same topic across Colibri.</dd>' +
      '</dl></div>');
    return h;
  }
  function ligarMetodo() {
    $$('[data-regra]').forEach(function (b) { b.onclick = function () { irFeedback({ grav: b.dataset.regra }); }; });
    $$('.mt-toc a').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = $(a.getAttribute('href').slice(1)); if (t) t.closest('section').scrollIntoView({ behavior: REDUZ ? 'auto' : 'smooth', block: 'start' }); }; });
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
    var C = { ink: '1E1E1E', ink2: '484747', muted: '6E6D6B', line: 'E9E7E3', surf: 'F6F4F2', teal: '005555', good: '1B7A4B', bad: 'B3261E', nps: COR.nps.slice(1), google: COR.google.slice(1) };
    var F = 'Noto Sans';
    var pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
    pptx.author = 'Colibri · VoC 360';
    pptx.title = 'VoC 360 · Overview';
    var sub = areaTxt() + ' · ' + periodoTxt(j);
    var logo = logoDataUrl();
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
      sl.addShape(pptx.ShapeType.roundRect, { x: x, y: 1.55, w: 2.9, h: 1.65, fill: { color: C.surf }, line: { color: C.surf }, rectRadius: 0.18 });
      sl.addText(titulo, { x: x + 0.22, y: 1.7, w: 2.5, h: 0.3, fontFace: F, fontSize: 13, color: C.ink2, margin: 0 });
      sl.addText([{ text: valor, options: { fontSize: 28, bold: true, color: C.ink } }, { text: '   ' + deltaTxt(d), options: { fontSize: 13, bold: true, color: deltaCor(d) } }],
        { x: x + 0.22, y: 2.05, w: 2.5, h: 0.6, fontFace: F, margin: 0, valign: 'middle' });
      sl.addText(antes, { x: x + 0.22, y: 2.72, w: 2.5, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    }
    function ant(v) { return S.semComp ? 'Whole history' : v + ' ' + S.antTxt; }
    var n = 1;

    // 1. Cover
    var sl = pptx.addSlide(); sl.background = { color: 'FFFFFF' };
    if (logo) sl.addImage({ data: logo.data, x: 0.8, y: 0.8, w: 2.4, h: 2.4 * logo.r });
    sl.addText('VoC 360', { x: 0.8, y: 2.6, w: 11, h: 0.9, fontFace: F, fontSize: 40, bold: true, color: C.ink, margin: 0 });
    sl.addText('Overview · ' + sub, { x: 0.8, y: 3.5, w: 11, h: 0.5, fontFace: F, fontSize: 18, color: C.ink2, margin: 0 });
    sl.addText('Google reviews, VoC survey, complaints and social media of the 35 Colibri stores · exported ' + dataLonga({ m: 23, dia: HOJE.getDate() }), { x: 0.8, y: 6.6, w: 11, h: 0.35, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });
    sl.addShape(pptx.ShapeType.rect, { x: 0, y: 7.38, w: 13.33, h: 0.12, fill: { color: C.teal }, line: { color: C.teal } });

    // 2. Four numbers and the two scores over time
    sl = pptx.addSlide(); cabecalho(sl, 'Headline numbers', ++n);
    kpi(sl, 0.6, 'NPS · VoC survey', sinal(S.n1.v), delta(S.n1.v, S.n0.v, true, 'abs'), ant(sinal(S.n0.v)));
    kpi(sl, 3.65, 'Google rating', S.g1.rating == null ? '–' : nf(S.g1.rating, 1), delta(S.g1.rating, S.g0.rating, true, 'dec'), ant(S.g0.rating == null ? '–' : nf(S.g0.rating, 1)));
    kpi(sl, 6.7, 'Feedback, all sources', nf(S.total), delta(S.total, S.totalP, null, 'rel'), ant(nf(S.totalP)));
    kpi(sl, 9.75, 'Replied', S.r1.taxa == null ? '–' : nf(S.r1.taxa) + '%', delta(S.r1.taxa, S.r0.taxa, true, 'pp'), ant(S.r0.taxa == null ? '–' : nf(S.r0.taxa) + '%'));
    if (S.conv) {
      sl.addText('NPS and Google net score, on one scale (−100 to 100)' + (st.ov.tema ? ' · ' + st.ov.tema : '') + (st.ov.media3 ? ' · 3-month average' : ''), { x: 0.6, y: 3.45, w: 12, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
      var lab = S.conv.meses.map(function (m) { return mesTxt(m); });
      sl.addChart(pptx.ChartType.line, [{ name: 'NPS (VoC)', labels: lab, values: S.conv.nps.map(function (v) { return v == null ? 0 : v; }) }, { name: 'Google net score', labels: lab, values: S.conv.net.map(function (v) { return v == null ? 0 : v; }) }], Object.assign({}, EIXOS,
        { x: 0.6, y: 3.8, w: 12.1, h: 3.1, chartColors: [C.nps, C.google], lineSize: 2, lineDataSymbol: 'none', showLegend: true, legendPos: 't', valAxisLabelFormatCode: '0', valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50 }));
    }

    // Sentiment per month, every source (share of the month)
    sl = pptx.addSlide(); cabecalho(sl, 'Sentiment over time', ++n);
    var mS = meses12(), lS = mS.map(function (m) { return mesTxt(m); });
    var cS = mS.map(function (m) { var r = (POR_MES[m - 2] || []).concat(POR_MES[m - 1] || [], POR_MES[m] || []).filter(function (x) { return !st.area || x.area === st.area; }), c = { negative: 0, neutral: 0, positive: 0, n: r.length }; r.forEach(function (x) { c[x.sentimento]++; }); return c; });
    sl.addText('Net sentiment (% positive minus % negative), every source, 3-month average. Higher is better.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
    sl.addChart(pptx.ChartType.line, [{ name: 'Net sentiment', labels: lS, values: cS.map(function (c) { return c.n ? +((c.positive - c.negative) / c.n * 100).toFixed(1) : 0; }) }], Object.assign({}, EIXOS,
      { x: 0.6, y: 2.0, w: 12.1, h: 4.9, chartColors: [COR.sent.slice(1)], lineSize: 2, lineDataSymbol: 'none', showLegend: false, valAxisLabelFormatCode: '0', valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50 }));

    // 3 and 4. Where to act, across Colibri and by store
    function tabelaPrio(titulo, lista, comLoja) {
      sl = pptx.addSlide(); cabecalho(sl, titulo, ++n);
      var hd = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
      var cab = [hd('#', 'right'), hd('Topic')].concat(comLoja ? [hd('Store')] : []).concat([hd('Level'), hd('Score', 'right'), hd('Why')]);
      var corpo = lista.slice(0, 10).map(function (it, i) {
        return [{ text: String(i + 1), options: { align: 'right', color: C.muted } }, it.tema].concat(comLoja ? [it.area] : []).concat([
          { text: NIVEIS[it.nivel], options: { bold: true, color: it.nivel === 'act' ? C.bad : it.nivel === 'watch' ? 'A15C00' : C.muted } },
          { text: String(it.score), options: { align: 'right', bold: true } }, razoes(it, 3).join(' · ')]);
      });
      if (!corpo.length) corpo = [[{ text: 'Nothing to rank in this period.', options: { colspan: cab.length, color: C.muted } }]];
      sl.addTable([cab].concat(corpo), { x: 0.6, y: 1.6, w: 12.1, colW: comLoja ? [0.5, 2.6, 2.3, 1.2, 0.9, 4.6] : [0.5, 3.2, 1.3, 1.0, 6.1], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.42, valign: 'middle' });
    }
    tabelaPrio('Where to act · Colibri', prioridades('global', j), false);
    tabelaPrio('Where to act · stores', prioridades('local', j, st.area || null), !st.area);

    // 5. Severity rules
    sl = pptx.addSlide(); cabecalho(sl, 'How severity is set', ++n);
    var hd2 = function (t) { return { text: t, options: { bold: true, color: C.muted, fill: { color: C.surf } } }; };
    sl.addTable([[hd2('Level'), hd2('Rule'), hd2('When it applies')]].concat(D.REGRAS.map(function (r) { return [{ text: r.nivel + ' · ' + NIVEL_GRAV[r.nivel], options: { bold: true } }, r.id + ' · ' + r.nome, r.quando]; })),
      { x: 0.6, y: 1.6, w: 12.1, colW: [1.6, 3.2, 7.3], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.5, valign: 'middle' });
    sl.addText('The first rule that matches gives the level. Severity 4 and 5 send an alert.', { x: 0.6, y: 6.6, w: 12, h: 0.3, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });

    var nome = 'Colibri VoC 360 - Overview - ' + (st.area || 'All stores') + ' - ' + periodoTxt(j).replace(/[^\w\s–-]/g, '') + '.pptx';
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
  var NAO_FILTRO = { 'dr-estado': 1, 'f-agrupar': 1, 'a-ordem': 1 };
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
      // An applied filter gets an × that puts it back to its default, as filter chips do in Stripe, Linear or Google Analytics
      if (!NAO_FILTRO[sel.id]) {
        var limpar = document.createElement('button');
        limpar.type = 'button'; limpar.className = 'dd-x'; limpar.tabIndex = 0;
        limpar.setAttribute('aria-label', 'Clear ' + (nome || 'filter').toLowerCase());
        limpar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
        dd.appendChild(limpar);
        limpar.addEventListener('click', function (e) {
          e.stopPropagation(); e.preventDefault();
          var padrao = sel.dataset.padrao != null ? sel.dataset.padrao : (sel.options[0] ? sel.options[0].value : '');
          var i = Array.prototype.findIndex.call(sel.options, function (o) { return o.value === padrao; });
          escolher(i < 0 ? 0 : i);
        });
      }
      sel.addEventListener('sync', function () { pintar(); });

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
        btn.innerHTML = (sel.dataset.pref ? '<span class="dd-pref">' + esc(sel.dataset.pref) + '</span>' : '') + '<span class="dd-val">' + esc(o ? o.textContent : '') + '</span>' + CHEV;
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
