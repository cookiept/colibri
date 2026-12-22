/* Colibri: Customer feedback
   Clickable prototype of the VoC 360 view: Overview, Priorities, Stores (list and detail), Feedback and Method.
   Google reviews, the VoC survey (NPS), complaints and Facebook/Instagram comments in one shape.
   Classic script, no modules, so it opens with a double click. */
(function () {
  'use strict';

  var D = window.COLIBRI_DADOS;
  // Test look (novo.html): same data and design system, new arrangement on screen
  var NOVO = document.body.classList.contains('novo');
  var HOJE = D.HOJE;
  var MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  var MES_LONGO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var LOGO = { Google: 'assets/logos/google.svg', Jira: 'assets/logos/jira.svg', Facebook: 'assets/logos/facebook.svg', Instagram: 'assets/logos/instagram.svg' };
  var ESTADOS = [
    { id: 'Novo', cls: 'novo', cor: '#3D6FD6' },
    { id: 'Em análise', cls: 'anal', cor: '#D08A00' },
    { id: 'Respondido', cls: 'resp', cor: '#1B7A4B' },
    { id: 'Fechado', cls: 'fech', cor: '#A3A19D' },
    { id: 'N/A', cls: 'na', cor: '#D5D2CC' }, // survey: anonymous answers, there is nobody to reply to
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
    auscultador: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a3 3 0 0 1-3 2h-3"/>',
    livro: '<path d="M6 3h11a2 2 0 0 1 2 2v15H8a2 2 0 0 1-2-2V3z"/><path d="M6 18a2 2 0 0 1 2-2h11M10 7h5M10 10h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.2"/>',
  };
  function ic(nome) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (P[nome] || '') + '</svg>'; }
  // Botão ⓘ com explicação (hover, foco ou toque); a caixa é uma só, fixa, para não ser cortada pelos cartões
  function itip(txt) { return '<button type="button" class="itip" data-itip="' + esc(txt) + '" aria-label="' + esc(txt) + '">' + ic('info') + '</button>'; }
  (function () {
    var pop = document.createElement('div'); pop.id = 'itip-pop'; pop.setAttribute('role', 'tooltip'); pop.setAttribute('aria-hidden', 'true');
    var alvo = null;
    function por(b) {
      alvo = b; pop.textContent = b.getAttribute('data-itip');
      if (!pop.parentNode) document.body.appendChild(pop);
      var r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, vw = document.documentElement.clientWidth, vh = window.innerHeight;
      var x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, vw - w - 12));
      var y = r.bottom + 8; if (y + h > vh - 12 && r.top - h - 8 > 12) y = r.top - h - 8;
      pop.style.left = x + 'px'; pop.style.top = y + 'px'; pop.classList.add('on');
    }
    function tirar() { alvo = null; pop.classList.remove('on'); }
    document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('[data-itip]'); if (b && b !== alvo) por(b); });
    document.addEventListener('mouseout', function (e) { var b = e.target.closest && e.target.closest('[data-itip]'); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) tirar(); });
    document.addEventListener('focusin', function (e) { var b = e.target.closest && e.target.closest('[data-itip]'); if (b) por(b); });
    document.addEventListener('focusout', function (e) { if (e.target.closest && e.target.closest('[data-itip]')) tirar(); });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-itip]');
      if (b) { e.preventDefault(); e.stopPropagation(); if (alvo === b && pop.classList.contains('on') && e.pointerType !== 'mouse') tirar(); else por(b); }
      else if (alvo) tirar();
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && alvo) tirar(); });
    window.addEventListener('scroll', function () { if (alvo) tirar(); }, true);
    window.addEventListener('hashchange', tirar);
  })();
  // Altura da barra de topo, para os cabeçalhos fixos das tabelas ficarem logo por baixo dela
  (function () {
    function medir() { var t = document.querySelector('.topbar'); if (t) document.documentElement.style.setProperty('--topo', t.offsetHeight + 'px'); }
    if (window.ResizeObserver) { var ro = new ResizeObserver(medir); var t0 = document.querySelector('.topbar'); if (t0) ro.observe(t0); else window.addEventListener('DOMContentLoaded', function () { var t = document.querySelector('.topbar'); if (t) ro.observe(t); }); }
    window.addEventListener('resize', medir); window.addEventListener('load', medir); medir();
  })();

  // ---------- utilitários ----------
  function $(id) { return document.getElementById(id); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function nf(n, d) { d = d || 0; return Number(n).toLocaleString('pt-PT', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function mesDe(m) { return new Date(2024, 11 + m, 1); }
  function mesTxt(m, ano) { var d = mesDe(m); return MES[d.getMonth()] + (ano ? ' ' + d.getFullYear() : ''); }
  function dataDe(x) { var d = mesDe(x.m); return new Date(d.getFullYear(), d.getMonth(), x.dia); }
  function diasAtras(x) { return Math.max(0, Math.round((HOJE - dataDe(x)) / 864e5)); }
  function dataLonga(x) { var d = dataDe(x); return d.getDate() + ' de ' + MES_LONGO[d.getMonth()] + ' de ' + d.getFullYear(); }
  var SEP = '<span class="sep"><span class="sr">, </span></span>';
  function quando(x) {
    var d = diasAtras(x);
    if (d <= 0) return 'hoje';
    if (d === 1) return 'ontem';
    if (d < 30) return 'há ' + d + ' dias';
    var dt = dataDe(x); return dt.getDate() + ' ' + MES[dt.getMonth()] + (dt.getFullYear() === HOJE.getFullYear() ? '' : ' ' + dt.getFullYear());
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
    if (Array.isArray(f)) f = f[/ (Norte|Este)$/.test(nome) ? 0 : 1];
    return { src: 'assets/lojas/' + f + '.jpg?v=1', propria: propria };
  }
  function fotoUrl(src) { return new URL(src, location.href).href; }
  function fotoVar(src) { return '--foto:url(\'' + fotoUrl(src) + '\')'; }
  function avatar(nome) {
    var foto = COM_FOTO[nome] ? '<img src="' + fotoGestor(nome) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()">' : '';
    return '<span class="av ' + avCls(nome) + (foto ? ' com-foto' : '') + '" aria-hidden="true">' + esc(nome === 'Equipa CX' ? 'CX' : iniciais(nome)) + foto + '</span>';
  }
  function estrelas(n) { return n ? '<span class="stars" aria-label="' + n + ' de 5 estrelas">' + '★'.repeat(n) + '<s>' + '★'.repeat(5 - n) + '</s></span>' : ''; }
  function slug(area) { return encodeURIComponent(area); }
  var LINGUA = { pt: 'português', en: 'inglês', es: 'espanhol', fr: 'francês', de: 'alemão' };
  function mk(nome) { var pal = nome.split(' ').filter(function (w) { return w.length > 2; }); return (pal.length > 1 ? pal[0][0] + pal[pal.length - 1][0] : nome.slice(0, 2)).toUpperCase(); }
  // Empty state: what happened, what to do, and a button that does it
  function vazio(titulo, texto, botao) {
    return '<div class="empty"><span class="empty-ic">' + ic('lupa') + '</span><h3>' + titulo + '</h3><p>' + texto + '</p>' + (botao ? '<button type="button" class="btn btn-outline" data-limpar>' + botao + '</button>' : '') + '</div>';
  }
  // Marco quilométrico como o da estrada: autoestrada em cima (azul), km em baixo (branco)
  function marco(info, grande) {
    var km = String(info.km).replace(/^km\s*/, '');
    return '<span class="marco' + (grande ? ' lg' : '') + '" role="img" aria-label="Autoestrada ' + info.via + ', km ' + km + '" title="' + info.via + ', km ' + km + '"><b>' + info.via + '</b><span>' + km + '</span></span>';
  }
  function semAcentos(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function nEstrelas(n) { return n === 1 ? '1 estrela' : n + ' estrelas'; }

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
    fb: { q: '', fonte: '', tipo: '', grav: '', tema: '', resp: '', agrupar: 'grav' },
    prio: { nivel: 'global', jornada: '', fonte: '', nivelF: '', aberto: null, mais: 0, motivo: '' },
    loja: { tneg: 'google', pfonte: '', efonte: '' },
    ov: { vista: 'tempo', tema: '', media3: true, nivel: 'global', escala: 'pct', stema: '', scomp: [] },
    abertos: {}, mostrar: {}, drawer: null, original: false,
    areasF: { q: '', via: '', servico: '', abertos: '', ordem: 'sent' },
  };
  var alterado = {};      // id -> estado escolhido nesta sessão
  var respondidoAgora = {};

  function estadoDe(x) { return x.fonte === 'voc' ? 'N/A' : alterado[x.id] || x.estado; }
  function porTratar(x) { var e = estadoDe(x); return e === 'Novo' || e === 'Em análise'; }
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
    return st.periodo === 1 ? 'novembro de 2026' : mesTxt(j.desde, mesDe(j.desde).getFullYear() !== mesDe(j.ate).getFullYear()) + '–' + mesTxt(j.ate, true);
  }
  function diaDe(x) { if (x._d == null) x._d = diaN(dataDe(x)); return x._d; }
  function filtrar(d0, d1, area) {
    area = area === undefined ? st.area : area;
    return D.MENCOES.filter(function (x) { var d = diaDe(x); return d >= d0 && d <= d1 && (!area || x.area === area); });
  }
  function areaTxt() { return st.area ? st.area : 'Todas as 35 lojas'; }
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
    if (semComparacao(janela()) || a == null || b == null || (tipo === 'rel' && b === 0)) return { cls: 'flat', txt: 'sem comparação', v: 0 };
    var v = tipo === 'rel' ? (a - b) / b * 100 : a - b;
    var lim = tipo === 'dec' ? 0.05 : 0.5;
    if (Math.abs(v) < lim) return { cls: 'flat', txt: 'sem variação', v: 0 };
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
    if (!window.echarts) { el.innerHTML = '<div class="chart-off">' + ic('nuvem') + '<b>Gráfico indisponível</b><span>A biblioteca de gráficos precisa de ligação à internet. Os números desta página continuam certos.</span></div>'; return null; }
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
    var fundo = Object.assign({}, base, { name: nome + ' (antes)', data: parte(function (i) { return i <= iSel; }), z: 1,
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
  function quandoData(d) { var n = diasDesde(d); return n === 0 ? 'hoje' : n === 1 ? 'ontem' : 'há ' + n + ' dias'; }
  // ======================================================================
  // VOC 360: every source in one shape (source, date, score, store, journey, reason, sentiment, severity, comment)
  // ======================================================================
  var FONTE = {
    google: { nome: 'Avaliações Google', curto: 'Google' },
    voc: { nome: 'Survey VoC', curto: 'Survey VoC' },
    jira: { nome: 'Jira (reclamações das lojas)', curto: 'Jira' },
    crm: { nome: 'STE/Salesforce (UCB)', curto: 'STE' },
    meta: { nome: 'Facebook e Instagram', curto: 'Redes sociais' },
  };
  var ORDEM_FONTE = ['google', 'voc', 'jira', 'crm', 'meta'];
  var NIVEL_GRAV = { 5: 'Crítica', 4: 'Alta', 3: 'Média', 2: 'Baixa', 1: 'Residual' };
  var REGRA = {}; D.REGRAS.forEach(function (r) { REGRA[r.id] = r; });
  var JORN = {}; D.JORNADA.forEach(function (jn) { JORN[jn.id] = jn; });
  var COR = { crm: '#2F6FD0', redes: '#E06C9F', todas: '#3D3A36', nps: '#00706B', google: '#E08A1E', neg: '#C9473F', neu: '#D9D5CF', pos: '#00706B', sent: '#4E5BA6' }; // checked for colour blindness (protan ΔE 19)

  function marcaFonte(f, canal) {
    if (f === 'google') return '<img class="sf" src="' + LOGO.Google + '" alt="">';
    if (f === 'meta') return canal ? '<img class="sf" src="' + (canal === 'Instagram' ? LOGO.Instagram : LOGO.Facebook) + '" alt="">' :
      '<span class="sf-par"><img class="sf" src="' + LOGO.Facebook + '" alt=""><img class="sf" src="' + LOGO.Instagram + '" alt=""></span>';
    if (f === 'jira') return '<img class="sf" src="' + LOGO.Jira + '" alt="">';
    return '<span class="sf sf-' + f + '" aria-hidden="true">' + ic(f === 'voc' ? 'inquerito' : 'email') + '</span>';
  }
  function canalTxt(x) {
    return x.fonte === 'google' ? 'Avaliação Google' : x.fonte === 'voc' ? 'Resposta ao survey VoC' : x.fonte === 'jira' ? x.canal : x.fonte === 'crm' ? (x.tipo || 'Contacto') + (x.canal === 'Email' ? ' por email' : ' pelo formulário do site') + ' (UCB)' : 'Comentário no ' + x.canal;
  }
  // The customer's score: stars on Google, 0–10 on the survey, nothing for complaints and social comments
  function nota(x) {
    if (x.estrelas) return estrelas(x.estrelas);
    if (x.nps != null) return '<span class="nota10 tnum" aria-label="' + x.nps + ' em 10">' + x.nps + '<small>/10</small></span>';
    if (x.recomenda != null) return '<span class="rec ' + (x.recomenda ? 'sim' : 'nao') + '" title="Recomendação no Facebook">' + (x.recomenda ? 'Recomenda' : 'Não recomenda') + '</span>';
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

  // Small line of the last 12 months next to a number, with no axes: it shows the direction, the number shows the value
  function spark(vals, cor, rot) {
    var pts = vals.map(function (v, i) { return v == null ? null : [i, v]; }).filter(Boolean);
    if (pts.length < 2) return '';
    var W = 88, H = 30, P = 3, n = vals.length - 1;
    var ys = pts.map(function (p) { return p[1]; }), lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
    if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
    var xy = pts.map(function (p) { return [P + p[0] / n * (W - 2 * P), H - P - (p[1] - lo) / (hi - lo) * (H - 2 * P)]; });
    var d = xy.map(function (q, i) { return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('');
    var u = xy[xy.length - 1];
    return '<span class="spark-w"><svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + rot + '"><path d="' + d + '" stroke="' + cor + '"/><circle cx="' + u[0].toFixed(1) + '" cy="' + u[1].toFixed(1) + '" r="2.5" fill="' + cor + '"/></svg><small aria-hidden="true">12 meses</small></span>';
  }
  // The five Overview numbers, month by month (NPS, rating and replies as 3-month averages, like the charts)
  function sparksVisao(j) {
    var fim = j.ate, ms = [];
    for (var m = fim - 11; m <= fim; m++) ms.push(m);
    function mes(m) { return (POR_MES[m] || []).filter(function (x) { return !st.area || x.area === st.area; }); }
    function tri(m) { return mes(m - 2).concat(mes(m - 1), mes(m)); }
    var rot = 'Evolução nos 12 meses até ' + mesTxt(fim, true), rot3 = rot + ', em médias de 3 meses';
    return [
      spark(ms.map(function (m) { return npsDe(tri(m)).v; }), COR.nps, rot3),
      spark(ms.map(function (m) { return netGoogle(tri(m)).rating; }), COR.google, rot3),
      spark(ms.map(function (m) { return mes(m).filter(function (x) { return x.fonte === 'jira' || x.fonte === 'crm'; }).length; }), COR.crm, rot),
      spark(ms.map(function (m) { return mes(m).filter(temTexto).length; }), COR.todas, rot),
      spark(ms.map(function (m) { return respostas(tri(m)).taxa; }), '#005555', rot3)
    ];
  }

  // ---------- priorities ----------
  // A problem is a comment with severity 3 or more. Each topic (Colibri) or topic × store gets points on each criterion,
  // from 0 to 1, and the score is the weighted sum (0–100). The same text is on the Method page.
  function problema(x) { return x.grav >= 3 && !!x.texto; }
  // Net sentiment of a set of records (% positive minus % negative); fewer than 10 records give no value
  function sentimentoDe(rows) {
    var c = { positive: 0, negative: 0 }; rows.forEach(function (x) { if (c[x.sentimento] != null) c[x.sentimento]++; });
    return { v: rows.length >= 10 ? (c.positive - c.negative) / rows.length * 100 : null, n: rows.length };
  }
  // Comments still to handle, from every source that can be answered (the survey has no public reply)
  function pendentes(rows) { return rows.filter(function (x) { return x.fonte !== 'voc' && x.texto && porTratar(x); }); }
  // Stores ordered by net sentiment from every source (ties: more records first)
  function rankingSent(d0, d1) {
    var todos = filtrarF(d0, d1, '');
    return D.AREAS.map(function (a) { var s = sentimentoDe(todos.filter(function (x) { return x.area === a; })); return { a: a, v: s.v == null ? -999 : s.v, n: s.n }; })
      .sort(function (p, q) { return q.v - p.v || q.n - p.n; }).map(function (x) { return x.a; });
  }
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
  // Sharing: Google reviews per 10,000 transactions. The goal is more reviews, so stores with few are flagged.
  function partilha(areas, d0, d1) {
    var n = D.MENCOES.filter(function (x) { var d = diaDe(x); return d >= d0 && d <= d1 && areas.indexOf(x.area) >= 0; }).length, t = txPeriodo(areas, d0, d1);
    return { n: n, t: t, v: t ? n / t * 1e4 : null };
  }
  function c01(v) { return Math.max(0, Math.min(1, v)); }
  var PESOS = {
    global: [['sev', 'Gravidade', 25], ['inc', 'Incidência', 25], ['amp', 'Amplitude', 15], ['ten', 'Tendência', 20], ['con', 'Consistência', 15]],
    local: [['sev', 'Gravidade', 30], ['inc', 'Incidência', 30], ['ten', 'Tendência', 25], ['con', 'Consistência', 15]],
  };
  function pesosDe(area, fonte) { return PESOS[area ? 'local' : 'global'].filter(function (w) { return !fonte || w[0] !== 'con'; }); }
  var SUAVE = 2; // small numbers are pulled towards the reference: 2 comments added on both sides
  var NIVEIS = { act: 'Alta', watch: 'Média', ok: 'Baixa' }; // priority, as in Jira or ServiceNow: 70 or more, 45 to 69, under 45
  var cachePrio = {};
  function prioridades(nivel, j, soLoja, fonte) {
    var chave = nivel + '|' + j.d0 + '|' + j.d1 + '|' + (soLoja || '') + '|' + (fonte || '');
    if (cachePrio[chave]) return cachePrio[chave];
    var soF = function (x) { return problema(x) && (!fonte || x.fonte === fonte); };
    var cur = filtrarF(j.d0, j.d1, '', soF), prev = filtrarF(j.p0, j.p1, '', soF);
    var semAntes = semComparacao(j) || !prev.length;
    // With no period chosen there is nothing before to compare with, so the trend always reads the last 3 months against the 3 before
    var tj = null;
    if (semAntes) {
      var z0 = diaN(mesDe(21)), z1 = diaN(mesDe(24)) - 1, y0 = diaN(mesDe(18));
      tj = { d0: Math.max(z0, j.d0), d1: Math.min(z1, j.d1), p0: y0, p1: z0 - 1 };
      if (tj.d0 > tj.d1 || j.d0 > y0) tj = null;
    }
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
      if (tj) {
        var dentro = function (x, a, b) { var d = diaDe(x); return d >= a && d <= b; };
        var as = area ? [area] : D.AREAS, n3 = c.filter(function (x) { return dentro(x, tj.d0, tj.d1); }).length;
        var p3 = c.filter(function (x) { return dentro(x, tj.p0, tj.p1); }).length, t3 = txPeriodo(as, tj.d0, tj.d1), tp3 = txPeriodo(as, tj.p0, tj.p1);
        ten = (n3 + SUAVE) / ((tp3 ? p3 * t3 / tp3 : 0) + SUAVE) - 1;
      }
      var porF = {}; c.forEach(function (x) { porF[x.fonte] = (porF[x.fonte] || 0) + 1; });
      // A source agrees when the topic takes at least its fair share (1 in 12) of that source's problems; at a store, when it appears at all
      var fontes = ORDEM_FONTE.filter(function (f) {
        if (area) return porF[f] > 0;
        var tf = todos.filter(function (x) { return x.fonte === f; }).length;
        return porF[f] >= 2 && porF[f] / Math.max(1, tf) >= 1 / temas.length;
      });
      var lojas = area ? null : D.AREAS.filter(function (a) { return c.some(function (x) { return x.area === a; }); }).length;
      var pts = { sev: c01(sev - 3), inc: c01(ratio - 1), ten: ten == null ? 0 : c01(ten / 0.5), con: c01((fontes.length - 1) / (ORDEM_FONTE.length - 1)) };
      if (!area) pts.amp = c01(lojas / D.AREAS.length / 0.5);
      // With one source there is nothing to agree with: consistency drops out and the rest is scaled back to 100
      var ws = pesosDe(area, fonte), tot = 0, score = 0; ws.forEach(function (w) { tot += w[2]; score += w[2] * pts[w[0]]; });
      score = Math.round(score / tot * 100);
      return { id: (area ? area + '|' : '|') + t, tema: t, area: area, n: n, sev: sev, inc: inc, ratio: ratio, ten: ten, tenRef: tj ? 'aos 3 meses anteriores' : 'ao período anterior', fontes: fontes, lojas: lojas, pts: pts, score: score, fonte: fonte || '',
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
      sev: 'gravidade ' + nf(it.sev, 1),
      inc: nf(it.ratio, 1) + '× ' + (it.area ? 'a taxa da Colibri' : 'a taxa média'),
      amp: 'em ' + it.lojas + ' lojas',
      ten: it.ten == null ? '' : 'queixas +' + nf(it.ten * 100) + '% face ' + it.tenRef,
      con: 'em ' + it.fontes.length + ' de ' + ORDEM_FONTE.length + ' fontes',
    };
    return pesosDe(it.area, it.fonte).map(function (w) { return { k: w[0], v: w[2] * it.pts[w[0]] }; })
      .filter(function (r) { return r.v > 0 && txt[r.k]; }).sort(function (p, q) { return q.v - p.v; }).slice(0, max || 3)
      .map(function (r) { return txt[r.k]; });
  }
  // "Since when?": the first month of the current run above the topic's usual level (3-month average, per 100,000 transactions)
  function desdeQuando(it) {
    var as = it.area ? [it.area] : D.AREAS, r = [];
    for (var m = -12; m < 24; m++) {
      var a = diaN(mesDe(m)), b = diaN(mesDe(m + 1)) - 1, tx = txPeriodo(as, a, b);
      var n = D.FEEDBACK.filter(function (x) { if (x.tema !== it.tema || !problema(x) || (it.area && x.area !== it.area)) return false; var d = diaDe(x); return d >= a && d <= b; }).length;
      r.push(tx ? n / tx * 1e5 : 0);
    }
    var s = r.map(function (v, i) { var w = r.slice(Math.max(0, i - 2), i + 1); return soma(w, function (x) { return x; }) / w.length; });
    var base = s.slice(2, s.length - 6).slice().sort(function (p, q) { return p - q; }), med = base[Math.floor(base.length / 2)] || 0;
    var limite = med * 1.25 + (it.area ? 0.5 : 0.05), fim = s.length - 1;
    if (s[fim] <= limite) return s[fim] < med * 0.8 ? 'Abaixo do normal nos últimos meses' : 'Dentro do normal nos últimos meses';
    var k = fim; while (k > 0 && s[k - 1] > limite) k--;
    if (k <= 2) return 'Acima do normal em todo o histórico';
    // the 3-month average lags, so the run starts at the first month whose own count was already high
    while (k > 0 && r[k - 1] > limite) k--;
    var d = mesDe(k - 12);
    return 'Acima do normal desde ' + MES_LONGO[d.getMonth()] + ' de ' + d.getFullYear();
  }
  // What customers praise: topics with the most positive comments, so the page shows strengths as well as problems
  function dadosFortes(rows, max) {
    var pos = rows.filter(function (x) { return x.sentimento === 'positive' && x.texto; });
    var porT = {};
    pos.forEach(function (x) { var t = porT[x.tema] = porT[x.tema] || { n: 0, mot: {} }; t.n++; t.mot[x.motivo] = (t.mot[x.motivo] || 0) + 1; });
    return Object.keys(porT).map(function (t) {
      var todos = rows.filter(function (x) { return x.tema === t && x.texto; }).length;
      var mot = Object.keys(porT[t].mot).sort(function (p, q) { return porT[t].mot[q] - porT[t].mot[p]; })[0];
      return { t: t, n: porT[t].n, quota: porT[t].n / Math.max(1, todos) * 100, mot: mot };
    }).sort(function (p, q) { return q.n - p.n; }).slice(0, max || 5);
  }
  function pontosFortes(rows, max) {
    var lista = dadosFortes(rows, max);
    if (!lista.length) return '<p class="empty-line pr-empty">Sem elogios com comentário neste período.</p>';
    return '<ol class="pr-list pf-list">' + lista.map(function (x) {
      return '<li><button type="button" data-elogio="' + esc(x.t) + '">' + iconeTema(x.t) +
        '<span class="pr-t"><span class="pr-top"><b>' + esc(curtoTema(x.t)) + '</b></span><span class="pr-why">' + nf(x.n) + (x.n === 1 ? ' elogio' : ' elogios') + SEP + 'mais citado: ' + esc(x.mot.toLowerCase()) + '</span></span>' +
        '<span class="pf-q tnum"><b>' + nf(x.quota) + '%</b><small>positivos</small></span>' + AL_CHEV + '</button></li>';
    }).join('') + '</ol>';
  }
  function ligarElogios(root) {
    $$('[data-elogio]', root).forEach(function (b) { b.onclick = function () { irFeedback({ tema: b.dataset.elogio, grav: '1' }); }; });
  }
  // Priority as signal bars and a word (Linear-style): no coloured pill, only "Alta" is red
  function nivelTag(n) {
    return '<span class="plv plv-' + n + '" title="Prioridade ' + NIVEIS[n].toLowerCase() + '"><svg class="prio-ic" viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="8.5" width="3" height="4.5" rx="1"/><rect x="5.5" y="5" width="3" height="8" rx="1"/><rect x="10" y="1.5" width="3" height="11.5" rx="1"/></svg>' + NIVEIS[n] + '</span>';
  }
  // Priority and score together: the number in the level's colour, the bars and the word, so colour is never alone
  function prioTag(it) {
    return '<span class="plv plv-' + it.nivel + ' plv-sc" aria-label="Prioridade ' + NIVEIS[it.nivel].toLowerCase() + ', ' + it.score + ' em 100"><svg class="prio-ic" viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="8.5" width="3" height="4.5" rx="1"/><rect x="5.5" y="5" width="3" height="8" rx="1"/><rect x="10" y="1.5" width="3" height="11.5" rx="1"/></svg><b class="tnum">' + it.score + '</b><small>' + NIVEIS[it.nivel] + '</small></span>';
  }
  function iconeTema(nome) { var t = tema(nome); return '<span class="ic-circle t-' + (t ? t.icone : 'estrela') + '" aria-hidden="true">' + ic(t ? t.icone : 'estrela') + '</span>'; }
  function curtoTema(nome) { var t = tema(nome); return t ? t.curto : nome; }

  // Signed-in person (Microsoft login in production)
  function desenharEquipa() {
    $('me-foot').innerHTML = '<div class="me"><span class="av av-3" aria-hidden="true">CX</span><div><b>Customer Experience</b><span>Sessão iniciada com Microsoft</span></div></div>';
  }

  // ---------- navegação ----------
  var ANTIGAS = { cases: 'feedback', reviews: 'feedback', alerts: 'feedback', areas: 'stores', sources: 'method' }; // links from earlier versions keep working
  function rota() {
    var h = location.hash.replace(/^#\/?/, '');
    var partes = h.split('/');
    var p = ANTIGAS[partes[0]] || partes[0] || 'overview';
    var arg = partes[1] ? decodeURIComponent(partes[1]) : null;
    if (arg && D.AREAS.indexOf(arg) < 0) { // links from the English version (e.g. Aveiras North) still open the store
      var pt = arg.replace(/ (North|South|East|West)$/, function (m, d) { return ' ' + { North: 'Norte', South: 'Sul', East: 'Este', West: 'Oeste' }[d]; });
      if (D.AREAS.indexOf(pt) >= 0) arg = pt;
    }
    return { p: p, arg: arg, velha: ANTIGAS[partes[0]] ? partes[0] : '' };
  }
  // Sidebar count: severity 4–5 comments still waiting for a reply
  var navPrio = {};
  // Status badge icons (test look): new, in review, replied, closed
  var IC_EST = {
    novo: '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.2"/><circle cx="6" cy="6" r="1.6" class="f"/></svg>',
    anal: '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="M6 3.6V6l1.7 1.1"/></svg>',
    resp: '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.6"/><path d="m4 6.1 1.4 1.4L8.1 4.7"/></svg>',
    fech: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2.6 6.2 2.3 2.3 4.6-5"/></svg>',
    na: ''
  };
  function contarNav() {
    var n = D.FEEDBACK.filter(function (x) { return x.grav >= 4 && x.fonte !== 'voc' && porTratar(x) && !isResp(x); }).length;
    $('nav-count').textContent = n ? nf(n) : ''; $('nav-count').hidden = !n;
    $('nav-count').title = n ? n + ' comentários de gravidade 4–5 à espera de resposta' : '';
    var np = $('nav-count-prio');
    if (NOVO && np) {
      var j = janela(), ch = [j.d0, j.d1, st.area].join('|');
      if (navPrio.ch !== ch) navPrio = { ch: ch, n: prioridades(st.area ? 'local' : 'global', j, st.area || null).filter(function (it) { return it.nivel === 'act'; }).length };
      np.textContent = navPrio.n ? nf(navPrio.n) : ''; np.hidden = !navPrio.n;
      np.title = navPrio.n ? navPrio.n + (navPrio.n === 1 ? ' tema' : ' temas') + ' com prioridade alta' : '';
    }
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
  function periodoPadrao() { return SEM_COMP; }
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
    fecharCal();
    charts.forEach(function (c) { c.dispose(); }); charts = [];
    fecharMenu();

    var navId = r.p;
    $$('.nav a').forEach(function (a) { if (a.dataset.route === navId) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    contarNav();


    var pg = $('page'), migalhas;
    var antes = trocaLoja ? fotoTroca() : null;
    mapaTroca = trocaLoja;
    pg.classList.toggle('sem-anim', trocaLoja); if (trocaLoja) pg.classList.add('sem-trans');
    if (r.p === 'feedback') { pg.innerHTML = pgFeedback(); migalhas = deLoja && st.area === deLoja ? [['Lojas', '#/stores'], [deLoja, '#/stores/' + slug(deLoja)], ['Comentários']] : [['Comentários']]; ligarFeedback(); }
    else if (r.p === 'priorities') { pg.innerHTML = pgPrio(); migalhas = [['Prioridades']]; ligarPrio(); }
    else if (r.p === 'stores' && r.arg) { pg.innerHTML = pgArea(r.arg); migalhas = [['Lojas', '#/stores'], [r.arg]]; ligarArea(r.arg); }
    else if (r.p === 'stores') { pg.innerHTML = pgAreas(); migalhas = [['Lojas']]; ligarAreas(); }
    else if (r.p === 'method') { pg.innerHTML = pgMetodo(); migalhas = [['Metodologia']]; ligarMetodo(); }
    else { pg.innerHTML = pgVisao(); migalhas = [['Visão geral']]; ligarVisao(); }
    ligarFiltros();
    melhorarSelects(pg);
    // The custom dropdowns can change the height around a chart, so fit the charts again
    charts.forEach(ajustar);

    $('crumbs').innerHTML = '<a href="#/overview">VoC 360</a>' + migalhas.map(function (m, i) {
      return '<span class="sep" aria-hidden="true">/</span>' + (m[1] ? '<a href="' + m[1] + '">' + esc(m[0]) + '</a>' : '<span aria-current="page">' + esc(m[0]) + '</span>');
    }).join('');
    document.title = migalhas[migalhas.length - 1][0] + ' – Colibri VoC 360';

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
  function campoData(id, rot, v) {
    // The date reads in Portuguese ("23 nov 2026") whatever the browser's language; the native calendar sits on top, invisible
    return '<button type="button" class="data-campo tnum" id="' + id + '" data-campo="' + (id === 'pf-ate' ? 'ate' : 'de') + '" aria-haspopup="dialog" aria-expanded="false" aria-label="' + rot + ': ' + dataLongaIso(v) + '">' + diaTxt(lerData(v), true) + '</button>';
  }
  // Global filters (period, store): the same pills in every page's filter bar
  function filtrosBase(o) {
    o = o || {};
    // No period filter by default: the whole history. Choosing a period or dates narrows the data, and the pill shows it is set
    var per = [[SEM_COMP, 'Todo o histórico'], [1, 'Último mês'], [3, 'Últimos 3 meses'], [6, 'Últimos 6 meses'], [12, 'Últimos 12 meses'], [DATAS, 'Datas à escolha']];
    var comDatas = st.periodo === DATAS;
    // With "Datas à escolha" the dates sit inside the same applied chip as the period, as in Stripe or Google Analytics
    return '<span class="per-grupo' + (comDatas ? ' com-datas' : '') + '">' +
      '<label class="sr" for="pf-periodo">Período</label><select class="select pill" id="pf-periodo" data-padrao="' + periodoPadrao(rota().p) + '" data-pref="Período">' + per.map(function (p) { return '<option value="' + p[0] + '"' + (p[0] === st.periodo ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>' +
      (comDatas ? '<span class="datas' + (datasEntrar ? ' entrar' : '') + '" role="group" aria-label="Datas à escolha">' + campoData('pf-de', 'De', st.datas.de) + '<span class="datas-sep" aria-hidden="true">–</span>' + campoData('pf-ate', 'Até', st.datas.ate) + '</span>' : '') +
      '</span>' +
      (o.area ? '<label class="sr" for="pf-area">Loja</label><select class="select pill" id="pf-area" data-busca="Procurar loja" data-pref="Loja"><option value="">Todas</option>' + D.AREAS.map(function (a) { return '<option' + (a === st.area ? ' selected' : '') + '>' + esc(a) + '</option>'; }).join('') + '</select>' : '');
  }
  function filtros(o) {
    o = o || {};
    return '<div class="head-actions">' + filtrosBase(o) +
      (o.exportar ? '<span class="head-sep" aria-hidden="true"></span><button type="button" class="btn btn-dark pill" id="pf-exportar">' + ic('exportar') + 'Exportar para PowerPoint</button>' : '') +
      '</div>';
  }
  // Filter bar of a list page: global filters first, then the page's own, then "Limpar filtros" once anything is applied
  function barraFiltros(antes, proprios, limpo) {
    return '<div class="fbar" role="group" aria-label="Filtros">' + (antes || '') + filtrosBase({ area: true }) + (proprios || '') +
      '<button type="button" class="link fbar-limpar" id="fbar-limpar"' + (limpo ? ' hidden' : '') + '>Limpar filtros</button></div>';
  }
  function globaisLimpos() { return !st.periodoEscolhido && !st.area; }
  function limparGlobais() { st.periodo = periodoPadrao(); st.periodoEscolhido = false; st.area = ''; }
  function dataLongaIso(v) { var d = lerData(v); return d.getDate() + ' de ' + MES_LONGO[d.getMonth()] + ' de ' + d.getFullYear(); }

  // Date range calendar (replaces the browser's own): Monday first, Portuguese, in the site's colours.
  // From "De" a first click picks the start and a second the end; from "Até" a click moves the end. Nothing changes until "Aplicar".
  var calAberto = null;
  function fecharCal(foco) {
    if (!calAberto) return;
    var c = calAberto; calAberto = null;
    document.removeEventListener('mousedown', c.fora, true);
    c.btn.setAttribute('aria-expanded', 'false');
    c.pop.remove();
    $$('.datas .data-campo').forEach(function (x) { x.classList.remove('a-editar'); });
    if (foco) c.btn.focus();
  }
  function abrirCal(btn) {
    fecharCal();
    var grupo = btn.closest('.datas');
    var sel = { de: st.datas.de, ate: st.datas.ate }, fase = btn.dataset.campo === 'ate' ? 'ate' : 'de', passa = null;
    var foco = fase === 'ate' ? sel.ate : sel.de, d0 = lerData(foco), ver = new Date(d0.getFullYear(), d0.getMonth(), 1);
    var pop = document.createElement('div');
    pop.className = 'cal'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Escolher datas');
    grupo.appendChild(pop);
    btn.setAttribute('aria-expanded', 'true');
    function iso(y, m, d) { return isoData(new Date(y, m, d)); }
    function marcarCampos() {
      $$('.data-campo', grupo).forEach(function (x) { x.classList.toggle('a-editar', x.dataset.campo === fase); });
    }
    function desenhar(focar) {
      var y = ver.getFullYear(), m = ver.getMonth(), off = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
      var antes = iso(y, m, 0) >= DATA_MIN, depois = iso(y, m + 1, 1) <= DATA_MAX;
      var fim = sel.ate || (fase === 'ate' && passa && passa >= sel.de ? passa : null);
      var h = '<div class="cal-head"><button type="button" class="cal-nav" data-nav="-1" aria-label="Mês anterior"' + (antes ? '' : ' disabled') + '>' + ic('seta').replace('<svg', '<svg style="transform:rotate(180deg)"') + '</button>' +
        '<p class="cal-mes" aria-live="polite">' + MES_LONGO[m] + ' de ' + y + '</p>' +
        '<button type="button" class="cal-nav" data-nav="1" aria-label="Mês seguinte"' + (depois ? '' : ' disabled') + '>' + ic('seta') + '</button></div>' +
        '<div class="cal-grid" role="group" aria-label="' + MES_LONGO[m] + ' de ' + y + '">' +
        ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map(function (w, i) { return '<span class="cal-w" aria-hidden="true" title="' + ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'][i] + '">' + w + '</span>'; }).join('');
      for (var i = 0; i < off; i++) h += '<span></span>';
      for (var d = 1; d <= n; d++) {
        var v = iso(y, m, d), fora = v < DATA_MIN || v > DATA_MAX, col = (off + d - 1) % 7;
        var cls = ['cal-d'];
        if (v === sel.de) cls.push('ini');
        if (fim && v === fim) cls.push('fim');
        if (fim && v > sel.de && v < fim) cls.push('meio');
        if (fim && v === sel.de && fim !== sel.de) cls.push('com-fim');
        if (fim && v === fim && fim !== sel.de) cls.push('com-ini');
        if (col === 0 || d === 1) cls.push('c-ini');
        if (col === 6 || d === n) cls.push('c-fim');
        h += '<button type="button" class="' + cls.join(' ') + '" data-d="' + v + '" tabindex="' + (v === foco ? 0 : -1) + '"' + (fora ? ' disabled' : '') +
          ' aria-label="' + dataLongaIso(v) + (v === sel.de ? ', início' : '') + (fim && v === fim ? ', fim' : '') + '"' + (v === sel.de || v === fim ? ' aria-pressed="true"' : '') + '><span>' + d + '</span></button>';
      }
      var a1 = lerData(sel.de), a2 = lerData(sel.ate || sel.de);
      h += '</div><div class="cal-foot"><p class="cal-res tnum">' + (fase === 'ate' && !sel.ate ? 'Escolha o fim' : diaTxt(a1, a1.getFullYear() !== a2.getFullYear()) + ' – ' + diaTxt(a2, true)) + '</p>' +
        '<button type="button" class="btn btn-ghost" data-cal="cancelar">Cancelar</button><button type="button" class="btn btn-dark" data-cal="aplicar"' + (sel.ate ? '' : ' disabled') + '>Aplicar</button></div>';
      pop.innerHTML = h;
      marcarCampos();
      if (focar) { var f = pop.querySelector('[data-d="' + foco + '"]'); if (f) f.focus(); }
    }
    function escolher(v) {
      if (fase === 'ate' && sel.ate === null) {
        if (v < sel.de) sel.de = v; else { sel.ate = v; fase = 'feito'; }
      } else if (fase === 'ate') {
        if (v < sel.de) { sel.de = v; sel.ate = null; } else { sel.ate = v; fase = 'feito'; }
      } else { sel.de = v; sel.ate = null; fase = 'ate'; }
      foco = v; passa = null; desenhar(true);
    }
    function mover(v) {
      if (v < DATA_MIN) v = DATA_MIN;
      if (v > DATA_MAX) v = DATA_MAX;
      foco = v; var d = lerData(v);
      if (d.getMonth() !== ver.getMonth() || d.getFullYear() !== ver.getFullYear()) ver = new Date(d.getFullYear(), d.getMonth(), 1);
      desenhar(true);
    }
    pop.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t || t.disabled) return;
      if (t.dataset.nav) {
        ver = new Date(ver.getFullYear(), ver.getMonth() + +t.dataset.nav, 1); desenhar();
        var nb = pop.querySelector('[data-nav="' + t.dataset.nav + '"]'); if (nb && !nb.disabled) nb.focus();
      } else if (t.dataset.d) escolher(t.dataset.d);
      else if (t.dataset.cal === 'cancelar') fecharCal(true);
      else if (t.dataset.cal === 'aplicar') { st.datas = { de: sel.de, ate: sel.ate }; fecharCal(); render(); if ($('pf-de')) $('pf-de').focus(); }
    });
    // While choosing the end, the range follows the pointer
    pop.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-d]'), v = t && !t.disabled ? t.dataset.d : null;
      if (fase === 'ate' && !sel.ate && v !== passa) { passa = v; desenhar(); }
    });
    pop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fecharCal(true); return; }
      var t = e.target.closest('[data-d]'); if (!t) return;
      var d = lerData(t.dataset.d), passo = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], wd = (d.getDay() + 6) % 7;
      if (passo) { e.preventDefault(); d.setDate(d.getDate() + passo); mover(isoData(d)); }
      else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); d.setMonth(d.getMonth() + (e.key === 'PageUp' ? -1 : 1)); mover(isoData(d)); }
      else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); d.setDate(d.getDate() + (e.key === 'Home' ? -wd : 6 - wd)); mover(isoData(d)); }
    });
    calAberto = { btn: btn, pop: pop, fora: function (e) { if (!pop.contains(e.target) && !e.target.closest('.data-campo')) fecharCal(); } };
    document.addEventListener('mousedown', calAberto.fora, true);
    desenhar(true);
    // Keep the calendar inside the window
    var r = pop.getBoundingClientRect();
    if (r.right > window.innerWidth - 8) pop.style.left = (window.innerWidth - 8 - r.right) + 'px';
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
    $$('.datas [data-campo]').forEach(function (b) { b.onclick = function () { if (calAberto && calAberto.btn === b) fecharCal(); else abrirCal(b); }; });
    if ($('pf-area')) $('pf-area').onchange = function (e) { st.area = e.target.value; render(); };
    if ($('pf-exportar')) $('pf-exportar').onclick = exportarPptx;
  }
  // Variation pill: green when it is good news, red when it is bad, grey when neutral
  // Change next to a number: a small arrow and value tucked into the number's top-right corner.
  // Green when it is good news, red when it is bad, grey when it is neither.
  function pilula(d) {
    if (d.txt === 'sem comparação') return '';
    if (d.txt === 'sem variação') return '<sup class="tick flat">= 0</sup>';
    var cls = d.cls === 'good' ? 'good' : d.cls === 'bad' ? 'bad' : 'neutral';
    var sobe = d.txt.indexOf('↑') === 0;
    return '<sup class="tick ' + cls + ' tnum"><span aria-hidden="true">' + (sobe ? '↑' : '↓') + '</span><span class="sr">' + (sobe ? 'subiu ' : 'desceu ') + '</span>' + esc(d.txt.replace(/^[↑↓]\s*/, '')) + '</sup>';
  }

  // ======================================================================
  // OVERVIEW: four numbers, NPS × Google over time, and where to act
  // ======================================================================
  function pgVisao() {
    var j = janela(), semComp = semComparacao(j);
    var rows = filtrarF(j.d0, j.d1), prev = filtrarF(j.p0, j.p1);
    var antTxt = j.datas ? (j.n === 1 ? 'no dia anterior' : 'nos ' + j.n + ' dias anteriores') : st.periodo === 1 ? 'em outubro' : 'em ' + mesTxt(j.pDesde) + '–' + mesTxt(j.pAte);
    function antes(v) { return semComp ? 'Desde dez 2023, sem comparação' : v + ' ' + antTxt; }
    var n1 = npsDe(rows), n0 = npsDe(prev), g1 = netGoogle(rows), g0 = netGoogle(prev), r1 = respostas(rows), r0 = respostas(prev);
    var comT = rows.filter(temTexto), comTP = prev.filter(temTexto);
    var porF = ORDEM_FONTE.map(function (f) { return { f: f, n: comT.filter(function (x) { return x.fonte === f; }).length }; });
    var maxF = Math.max.apply(null, [1].concat(porF.map(function (p) { return p.n; })));
    var capa = 'assets/lojas/capa-overview.jpg?v=1';
    // CRM: complaints in the stores' Jira and written contacts in the customer unit's STE (moving to Salesforce), side by side with Google
    var crmK = null;
    function cartaoCrm() {
      var e = function (x) { return x.fonte === 'jira' || x.fonte === 'crm'; };
      var c1 = rows.filter(e), c0 = prev.filter(e), sh = st.area ? [st.area] : D.AREAS;
      var tx = txPeriodo(sh, j.d0, j.d1), por = tx ? c1.length / tx * 1e4 : null;
      var rec = c1.filter(function (x) { return x.tipo !== 'Pedido de esclarecimento'; }).length, esc_ = c1.length - rec;
      var fs = ['jira', 'crm'].map(function (f) { return { f: f, n: c1.filter(function (x) { return x.fonte === f; }).length }; });
      var mx = Math.max(1, fs[0].n, fs[1].n);
      crmK = { n1: c1.length, n0: c0.length, fs: fs, rec: rec, esc: esc_, por: por };
      return '<article class="kpi kpi-crm"><h2><span class="kpi-t">CRM' + itip('Processos de clientes registados no CRM: as reclamações das lojas no Jira (Livro de Reclamações em papel e eletrónico) e os contactos escritos à UCB no STE (email e formulário do site), que vai passar para o Salesforce. Inclui reclamações e pedidos de esclarecimento.') + '</span><span class="kpi-src">' + marcaFonte('jira') + marcaFonte('crm') + 'Jira e STE</span></h2>' +
        '<div class="kpi-num"><b>' + nf(c1.length) + '</b>' + pilula(delta(c1.length, c0.length, false, 'rel')) + '</div>' +
        '<p class="kpi-sub tnum">' + antes(nf(c0.length)) + '</p><ul class="src-rows">' + fs.map(function (p) {
          return '<li>' + marcaFonte(p.f) + '<span class="l">' + FONTE[p.f].curto + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (p.n / mx * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(p.n) + '</b></li>';
        }).join('') + '</ul><p class="kpi-foot tnum"><b>' + nf(rec) + '</b> reclamações' + SEP + '<b>' + nf(esc_) + '</b> pedidos de esclarecimento' + (por == null ? '' : SEP + '<b>' + nf(por, 1) + '</b> por 10 mil vendas') + '</p></article>';
    }
    var h = NOVO ? '<div class="page-head plano"><div><h1>Visão geral</h1><p class="meta">' + esc(areaTxt()) + SEP + periodoTxt(j) + SEP + 'Google, survey VoC, Jira, STE e redes sociais</p></div>' + filtros({ area: true, exportar: true }) + '</div>' :
      '<div class="page-head hero cover cover-slim" style="' + fotoVar(capa) + '"><div class="cover-txt"><h1>Visão geral</h1><p class="meta">' + esc(areaTxt()) + SEP + periodoTxt(j) + SEP + 'Google, survey VoC, Jira, STE e redes sociais</p></div>' +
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
      '<article class="kpi"><h2>NPS<span class="kpi-src">' + marcaFonte('voc') + 'Survey VoC</span></h2><div class="kpi-num"><b>' + sinal(n1.v) + '</b>' + pilula(delta(n1.v, n0.v, true, 'abs')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(sinal(n0.v)) + '</p>' + barra(n1, ['Detratores', 'Passivos', 'Promotores']) + '<p class="kpi-foot tnum">' + nf(n1.n) + ' respostas ao survey, de 0 a 10</p></article>' +
      '<article class="kpi"><h2>Classificação Google<span class="kpi-src">' + marcaFonte('google') + 'Google</span></h2><div class="kpi-num"><b>' + (g1.rating == null ? '–' : nf(g1.rating, 1)) + '<i class="kpi-star" aria-hidden="true">★</i></b>' + pilula(delta(g1.rating, g0.rating, true, 'dec')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(g0.rating == null ? '–' : nf(g0.rating, 1)) + '</p>' + barra(g1, ['1–3★', '4★', '5★']) + '<p class="kpi-foot tnum">' + nf(g1.n) + ' avaliações' + SEP + '<b>' + nf(partilha(st.area ? [st.area] : D.AREAS, j.d0, j.d1).v, 1) + '</b> por 10 mil vendas</p></article>' +
      cartaoCrm() +
      '<article class="kpi"><h2><span class="kpi-t">Comentários' + itip('Comentários com texto recebidos no período, de todas as fontes. As notas do survey sem comentário só contam para o NPS.') + '</span><span class="kpi-src">Todas as fontes</span></h2><div class="kpi-num"><b>' + nf(comT.length) + '</b>' + pilula(delta(comT.length, comTP.length, null, 'rel')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(nf(comTP.length)) + '</p><ul class="src-rows">' + porF.map(function (p) {
        return '<li>' + marcaFonte(p.f) + '<span class="l">' + FONTE[p.f].curto + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (p.n / maxF * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(p.n) + '</b></li>';
      }).join('') + '</ul></article>' +
      '<article class="kpi"><h2><span class="kpi-t">Comentários respondidos' + itip('% de comentários negativos e neutros que já têm resposta, nas fontes a que se pode responder: Google, Jira, STE e redes sociais. O survey e os elogios ficam de fora.') + '</span></h2><div class="kpi-num"><b>' + (r1.taxa == null ? '–' : nf(r1.taxa) + '<small>%</small>') + '</b>' + pilula(delta(r1.taxa, r0.taxa, true, 'pp')) + '</div>' +
      '<p class="kpi-sub tnum">' + antes(r0.taxa == null ? '–' : nf(r0.taxa) + '%') + '</p><ul class="src-rows">' + ['google', 'jira', 'crm', 'meta'].map(function (f) {
        var x = respostas(rows.filter(function (y) { return y.fonte === f; }));
        return '<li>' + marcaFonte(f) + '<span class="l">' + FONTE[f].curto + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.taxa || 0).toFixed(1) + '%"></span></span><b class="tnum">' + (x.taxa == null ? '–' : nf(x.taxa) + '%') + '</b></li>';
      }).join('') + '</ul><p class="kpi-foot tnum">' + (r1.tempo == null ? 'As respostas ao survey não têm resposta pública' : 'Primeira resposta em ' + nf(r1.tempo) + ' h, em média') + '</p></article></div>';

    if (NOVO) { var sp = sparksVisao(j), si = 0; k = k.replace(/(<div class="kpi-num">[\s\S]*?)(<\/div>)/g, function (m0, a, b) { return a + (sp[si++] || '') + b; }); }
    // NPS × Google, and where to act
    // NPS × Google card, two views: over time and by topic
    if (st.ov.vista !== 'temas') st.ov.vista = 'tempo';
    st.ov.media3 = true;
    var V = st.ov.vista, CAB = {
      tempo: ['NPS × Google Reviews', 'Promotores menos detratores, de −100 a 100 (no Google, 5★ contam como promotores e 1–3★ como detratores). Cada ponto é a média de 3 meses. O período escolhido no topo aparece a cor cheia; os meses anteriores ficam mais claros, para comparar.'],
      temas: ['NPS × Google Reviews por tema', 'Onde as duas fontes concordam e onde não concordam, em ' + periodoTxt(j) + '.'],
    }[V];
    var leg = NOVO && V === 'tempo' ? '' : '<span class="legend"><span><i style="background:' + COR.nps + ';height:3px"></i>NPS (VoC)</span><span><i style="background:' + COR.google + ';height:3px"></i>Saldo Google</span></span>';
    var graf = '<section class="panel ov-chart" aria-labelledby="t-conv"><div class="ov-head"><div>' + (NOVO && V === 'tempo' ? '<h2 id="t-conv" class="h-tip">' + CAB[0] + itip(CAB[1]) + '</h2><p>Promotores menos detratores, de −100 a 100, em médias de 3 meses.</p>' : '<h2 id="t-conv">' + CAB[0] + '</h2><p>' + CAB[1] + '</p>') + '</div>' + ctlSwitch('Vista', 'data-vista', V, [['tempo', 'Evolução'], ['temas', 'Tema']]) + '</div>' +
      '<div class="ov-tools">' + (V !== 'temas' ? ctlTema('ov-tema', st.ov.tema) : '') +
      leg + '</div>' +
      (V === 'tempo' ? '<div id="ch-conv" role="img" aria-label="NPS e saldo Google por mês"></div>' + (NOVO ? legChk([['NPS (VoC)', COR.nps], ['Saldo Google', COR.google]]) : '') + '<p class="ov-read" id="ov-read"></p>' : dumbbell(rows)) + '</section>';

    // Sentiment over time: its own card, every source, not tied to NPS or Google
    var sent = '<section class="panel ov-sent" aria-labelledby="t-sent"><div class="ov-head"><div>' + (NOVO ? '<h2 id="t-sent" class="h-tip">Sentimento ao longo do tempo' + itip('Sentimento líquido: % de positivos menos % de negativos, de todas as fontes, lido a partir da nota e do texto. Quanto mais alto, melhor, como no NPS. Junte uma fonte para a comparar com o total. Cada ponto é a média de 3 meses; o período escolhido no topo aparece a cor cheia.') + '</h2><p>Positivos menos negativos, de todas as fontes, em médias de 3 meses.</p>' : '<h2 id="t-sent">Sentimento ao longo do tempo</h2><p>Sentimento líquido: % de positivos menos % de negativos, de todas as fontes, lido a partir da nota e do texto. Quanto mais alto, melhor, como no NPS. Junte uma fonte para a comparar com o total. Cada ponto é a média de 3 meses; o período escolhido no topo aparece a cor cheia.</p>') + '</div></div>' +
      '<div class="ov-tools">' + ctlTema('sent-tema', st.ov.stema) + ctlComparar() + legSent() + '</div>' +
      '<div id="ch-sent" role="img" aria-label="Sentimento líquido por mês"></div><p class="ov-read" id="sent-read"></p></section>';

    var acts = '<section class="panel ov-act" aria-labelledby="t-act"><div class="ov-head"><div><h2 id="t-act">Onde atuar</h2><p>' +
      (st.area ? 'Temas em ' + esc(st.area) + ', por pontuação de prioridade.' : st.ov.nivel === 'global' ? 'Cada tema somando as 35 lojas, por pontuação de prioridade.' : 'Cada tema em cada loja, como as casas de banho numa loja, por pontuação de prioridade.') + '</p></div>' +
      (st.area ? '' : '<div class="ctl"><label class="ctl-k" for="ov-ordem">Ordenar</label><select class="select mini campo" id="ov-ordem">' + [['global', 'Por tema'], ['local', 'Por tema e loja']].map(function (o) { return '<option value="' + o[0] + '"' + (st.ov.nivel === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>') + '</div>' +
      listaPrio(st.area ? prioridades('local', j, st.area) : prioridades(st.ov.nivel, j), 5, true) +
      '<a class="link-u ov-all" href="#/priorities">Todas as prioridades e como são pontuadas</a></section>';
    snap = { crm: crmK, j: j, semComp: semComp, antTxt: antTxt, n1: n1, n0: n0, g1: g1, g0: g0, r1: r1, r0: r0, total: comT.length, totalP: comTP.length, porF: porF,
      respF: ['google', 'jira', 'crm', 'meta'].map(function (f) { return { f: f, taxa: respostas(rows.filter(function (y) { return y.fonte === f; })).taxa }; }),
      vista: V, temasConv: V === 'temas' ? dadosTemasConv(rows) : null, fortes: dadosFortes(rows, 5) };
    var fortes = '<section class="panel ov-fortes" aria-labelledby="t-fortes"><div class="ov-head"><div><h2 id="t-fortes">O que os clientes elogiam</h2><p>Temas com mais comentários positivos' + (st.area ? ' em ' + esc(st.area) : '') + ', de todas as fontes.</p></div></div>' +
      pontosFortes(rows, 5) + '<a class="link-u ov-all" href="#/feedback" id="a-elogios">Ver os elogios em Comentários</a></section>';
    if (NOVO) graf = '<div class="ov-row ov-topo">' + graf + tarefas(rows, j) + '</div>';
    return h + k + graf + '<div class="ov-row ov-par">' + acts + fortes + '</div>' + sent;
  }

  // What to do now: each line counts what is waiting and opens the list that holds it
  function tarefas(rows, j) {
    var alertas = rows.filter(function (x) { return x.grav >= 4 && x.texto && x.fonte !== 'voc' && x.sentimento !== 'positive' && porTratar(x) && !isResp(x); }).length;
    var espera = rows.filter(function (x) { return x.texto && x.fonte !== 'voc' && x.sentimento !== 'positive' && porTratar(x) && !isResp(x); }).length;
    var altas = prioridades(st.area ? 'local' : 'global', j, st.area || null).filter(function (it) { return it.nivel === 'act'; }).length;
    var media = partilha(D.AREAS, j.d0, j.d1).v, poucas = st.area ? [] : D.AREAS.filter(function (a) { var p = partilha([a], j.d0, j.d1).v; return p != null && p < media * 0.75; });
    var L = [
      ['alertas', 'Responder a alertas', 'Gravidade 4 e 5, sem resposta', alertas, 'sino'],
      ['espera', 'Comentários por responder', 'Negativos e neutros', espera, 'balao'],
      ['altas', 'Temas com prioridade alta', 'Onde atuar primeiro', altas, 'barras'],
      ['poucas', 'Lojas com poucas avaliações', 'Abaixo de 75% da média', poucas.length, 'loja']
    ];
    var ICS = {
      sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
      balao: '<path d="M4 5h16v11H9l-5 4z"/>',
      barras: '<path d="M5 20v-6M12 20V8M19 20V4"/>',
      loja: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5V20h16V9.5M4 9.5h16M9.5 20v-5h5v5"/>'
    };
    return '<section class="panel ov-tarefas" aria-labelledby="t-tar"><h2 id="t-tar">Tarefas</h2><ul>' + L.map(function (t) {
      return '<li><button type="button" data-tarefa="' + t[0] + '"' + (t[3] ? '' : ' class="feito"') + '><span class="tar-ic" aria-hidden="true"><svg viewBox="0 0 24 24">' + ICS[t[4]] + '</svg></span><span class="tar-t"><b>' + t[1] + '</b><small>' + t[2] + '</small></span><span class="tar-n tnum">' + nf(t[3]) + '</span></button></li>';
    }).join('') + '</ul></section>';
  }
  function ligarTarefas() {
    $$('[data-tarefa]').forEach(function (b) {
      b.onclick = function () {
        var t = b.dataset.tarefa;
        if (t === 'alertas') irFeedback({ grav: '45', resp: 'nao' });
        else if (t === 'espera') irFeedback({ resp: 'nao' });
        else if (t === 'altas') { st.prio.nivelF = 'act'; st.prio.aberto = null; location.hash = '#/priorities'; }
        else location.hash = '#/stores';
      };
    });
  }
  // A labelled control: "View [Trend | Topic]", "Topic [All]". Switches change how the data is shown; fields filter it.
  function ctlSwitch(rotulo, attr, atual, ops) {
    return '<div class="ctl"><span class="ctl-k" aria-hidden="true">' + rotulo + '</span><div class="segmented" role="group" aria-label="' + rotulo + '">' + ops.map(function (o) {
      return '<button type="button" ' + attr + '="' + o[0] + '" aria-pressed="' + (atual === o[0]) + '">' + o[1] + '</button>';
    }).join('') + '</div></div>';
  }
  // Sources that can be added to the sentiment chart. Complaints (Jira) are negative by nature,
  // so on their own they would draw a flat line at −100; they stay in the total. STE also gets clarification requests (neutral).
  var FONTES_SENT = [{ id: 'google', nome: 'Google', cor: COR.google }, { id: 'voc', nome: 'Survey', cor: COR.nps }, { id: 'crm', nome: 'STE', cor: COR.crm }, { id: 'meta', nome: 'Redes sociais', cor: COR.redes }];
  function ctlComparar() {
    return '<div class="ctl"><span class="ctl-k" id="k-cmp">Comparar com</span><div class="cmp-grupo" role="group" aria-labelledby="k-cmp">' + FONTES_SENT.map(function (f) {
      var on = st.ov.scomp.indexOf(f.id) >= 0;
      return '<button type="button" class="cmp" data-scomp="' + f.id + '" aria-pressed="' + on + '" style="--c:' + f.cor + '"><i aria-hidden="true"></i>' + f.nome + '</button>';
    }).join('') + '</div></div>';
  }
  // The total is always drawn; each source turned on adds its own line
  function linhasSent() {
    return [{ id: '', nome: 'Todas as fontes', cor: COR.todas }].concat(FONTES_SENT.filter(function (f) { return st.ov.scomp.indexOf(f.id) >= 0; }));
  }
  function legSent() {
    return '<span class="legend"><span><i style="background:' + COR.todas + ';height:3px"></i>Todas as fontes</span></span>';
  }
  function ctlTema(id, atual) {
    return '<div class="ctl"><label class="ctl-k" for="' + id + '">Tema</label><select class="select mini campo" id="' + id + '"><option value="">Todos</option>' +
      D.TEMAS.map(function (t) { return '<option value="' + esc(t.nome) + '"' + (atual === t.nome ? ' selected' : '') + '>' + esc(t.nome) + '</option>'; }).join('') + '</select></div>';
  }
  // Ranked list of priorities, used on the Overview and on a store page
  function listaPrio(lista, max, comLoja) {
    if (!lista.length) return '<p class="empty-line pr-empty">Nenhum tema tem comentários com problema suficientes neste período para ordenar. Experimente um período mais longo.</p>';
    return '<ol class="pr-list">' + lista.slice(0, max).map(function (it, i) {
      return '<li><button type="button" data-prio="' + esc(it.id) + '"><span class="pr-rank tnum">' + (i + 1) + '</span>' + iconeTema(it.tema) +
        '<span class="pr-t"><span class="pr-top"><b>' + esc(curtoTema(it.tema)) + '</b>' + (comLoja && it.area ? '<span class="pr-where">' + esc(it.area) + '</span>' : '') + '</span>' +
        '<span class="pr-why">' + razoes(it, 2).join(SEP) + '</span></span>' + prioTag(it) + AL_CHEV + '</button></li>';
    }).join('') + '</ol>';
  }
  // Legend under a chart: one checkbox per line, to hide or show it
  function legChk(itens) {
    return '<div class="leg-chk" role="group" aria-label="Linhas do gráfico">' + itens.map(function (x) {
      return '<button type="button" role="checkbox" aria-checked="true" data-serie="' + esc(x[0]) + '" style="--c:' + x[1] + '"><i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.5-5"/></svg></i>' + esc(x[0]) + '</button>';
    }).join('') + '</div>';
  }
  function ligarLegChk(c, box) {
    if (!c || !box) return;
    $$('.leg-chk [data-serie]', box).forEach(function (b) {
      b.onclick = function () {
        var on = b.getAttribute('aria-checked') !== 'true', nome = b.dataset.serie;
        // at least one line stays on
        if (!on && $$('.leg-chk [aria-checked="true"]', box).length < 2) return;
        b.setAttribute('aria-checked', on);
        [nome, nome + ' (antes)'].forEach(function (n) { c.dispatchAction({ type: on ? 'legendSelect' : 'legendUnSelect', name: n }); });
      };
    });
  }
  var AL_CHEV = '<svg class="al-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg>';

  // By topic: NPS and Google net score side by side for each topic, sorted by how far apart they are
  function dadosTemasConv(rows) {
    return D.TEMAS.map(function (t) {
      var r = rows.filter(function (x) { return x.tema === t.nome && (x.fonte !== 'voc' || x.texto); });
      var a = npsDe(r), b = netGoogle(r);
      return { t: t, a: a, b: b, gap: a.v != null && b.v != null ? a.v - b.v : null };
    }).filter(function (x) { return x.a.n >= 8 && x.b.n >= 8; }).sort(function (p, q) { return Math.abs(q.gap) - Math.abs(p.gap); });
  }
  function dumbbell(rows) {
    var ls = dadosTemasConv(rows);
    if (!ls.length) return '<p class="empty-line ov-empty">Poucas respostas por tema para esta loja e período. Escolha um período mais longo.</p>';
    function px(v) { return ((v + 100) / 2).toFixed(1) + '%'; }
    return '<div class="db" role="list">' + '<div class="db-head" aria-hidden="true"><span></span><span class="db-axis"><span style="left:0">−100</span><span style="left:25%">−50</span><span style="left:50%">0</span><span style="left:75%">50</span><span style="left:100%">100</span></span><span class="db-gh">Diferença</span>' +
      '<span></span><span class="db-dir"><span>← Pior</span><span>Melhor →</span></span><span></span></div>' +
      ls.map(function (x, i) {
        var lo = Math.min(x.a.v, x.b.v), hi = Math.max(x.a.v, x.b.v), longe = Math.abs(x.gap) >= 25;
        return '<div class="db-row" style="--i:' + i + '" role="listitem" aria-label="' + esc(x.t.nome) + ': NPS ' + sinal(x.a.v) + ', Google ' + sinal(x.b.v) + '"><span class="db-l">' + iconeTema(x.t.nome) + esc(x.t.curto) + '</span>' +
          '<span class="db-track"><i class="db-zero"></i><i class="db-gap" style="left:' + px(lo) + ';width:' + (hi - lo) / 2 + '%"></i>' +
          '<i class="db-dot nps" style="left:' + px(x.a.v) + '" data-tip="NPS ' + sinal(x.a.v) + ', ' + x.a.n + ' respostas"></i><i class="db-dot g" style="left:' + px(x.b.v) + '" data-tip="Google ' + sinal(x.b.v) + ', ' + x.b.n + ' avaliações"></i></span>' +
          '<span class="db-v tnum' + (longe ? ' longe' : '') + '" data-n="' + nf(Math.abs(x.gap)) + '">' + nf(Math.abs(x.gap)) + ' pts</span></div>';
      }).join('') + '</div><p class="ov-read">Temas com comentários nas duas fontes. A diferença é a distância entre os dois pontos, em pontos. A partir de 25 pontos fica a negrito: as duas fontes contam histórias diferentes sobre o tema, por isso vale a pena ver.</p>';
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
    if (anim && !REDUZ) { trocarCartao(sel, false); entrarCartao(document.querySelector('#page ' + sel)); return; }
    var guardado = snap, tmp = document.createElement('div');
    tmp.innerHTML = pgVisao();
    ['conv', 'sent'].forEach(function (k) { if (guardado && guardado[k]) snap[k] = guardado[k]; });
    var novo = tmp.querySelector(sel);
    if (!novo) { render(); return; }
    charts = charts.filter(function (c) { if (velho.contains(c.getDom())) { c.dispose(); return false; } return true; });
    var foco = document.activeElement && velho.contains(document.activeElement) ? document.activeElement : null;
    var chaveFoco = foco ? ['data-vista', 'data-suave', 'data-escala', 'data-nivel', 'data-scomp'].filter(function (a) { return foco.hasAttribute(a); }).map(function (a) { return '[' + a + '="' + foco.getAttribute(a) + '"]'; })[0] : null;
    velho.replaceWith(novo);
    melhorarSelects(novo);
    ligarVisao(novo);
    charts.forEach(ajustar);
    crescer(novo);
    if (chaveFoco) { var f = novo.querySelector(chaveFoco); if (f) f.focus({ preventScroll: true }); }
  }
  function entrarCartao(card) {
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
    if (aqui('ov-ordem')) $('ov-ordem').onchange = function (e) { st.ov.nivel = e.target.value; trocarCartao('.ov-act'); };
    if (aqui('ov-tema')) $('ov-tema').onchange = function (e) { st.ov.tema = e.target.value; trocarCartao('.ov-chart'); };
    $$('[data-scomp]', root).forEach(function (b) {
      b.onclick = function () {
        var f = b.dataset.scomp, k = st.ov.scomp.indexOf(f);
        if (k >= 0) st.ov.scomp.splice(k, 1); else st.ov.scomp.push(f);
        st.ov.scomp.sort(function (a, c) { return FONTES_SENT.map(function (x) { return x.id; }).indexOf(a) - FONTES_SENT.map(function (x) { return x.id; }).indexOf(c); });
        trocarCartao('.ov-sent');
      };
    });
    if (aqui('sent-tema')) $('sent-tema').onchange = function (e) { st.ov.stema = e.target.value; trocarCartao('.ov-sent'); };
    ligarPrioLinks(root); ligarElogios(root);
    if (NOVO) ligarTarefas();
    if ($('a-elogios') && (root === document || root.contains($('a-elogios')))) $('a-elogios').onclick = function (e) { e.preventDefault(); irFeedback({ grav: '1' }); };
    if (aqui('ch-sent')) graficoSentimento();
    if (!aqui('ch-conv')) return;
    var meses = mesesVista(j), s = serieConv(meses);
    var A = s.map(function (p) { return p.nps; }), B = s.map(function (p) { return p.net; });
    snap.conv = { meses: meses, nps: A, net: B };
    var todos = A.concat(B).filter(function (v) { return v != null; });
    if (!todos.length) { $('ch-conv').innerHTML = '<p class="empty-line ov-empty">Poucas respostas para esta loja e tema. Escolha todos os temas ou uma loja com mais movimento.</p>'; return; }
    var lo = -100, hi = 100;
    var iSel = meses.indexOf(j.desde);
    function ultimo(arr) { for (var i = arr.length - 1; i >= 0; i--) if (arr[i] != null) return i; return -1; }
    function primeiro(arr) { for (var i = 0; i < arr.length; i++) if (arr[i] != null) return i; return -1; }
    var rotS = function (p) { return sinal(p.value); };
    var ser = linhaPeriodo('NPS (VoC)', A, COR.nps, iSel, rotS).concat(linhaPeriodo('Saldo Google', B, COR.google, iSel, rotS));
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'insideTop', color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    ser[0].markLine = lo < 0 && hi > 0 ? { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#C9C6C0', type: 'solid', width: 1 }, data: [{ yAxis: 0 }] } : undefined;
    // One sentence on how the two moved and how far apart they are now
    var ia = Math.max(primeiro(A), iSel), ib = Math.max(primeiro(B), iSel), za = ultimo(A), zb = ultimo(B);
    // a one-month period is compared with the month before it
    if (ia >= za) ia = Math.max(primeiro(A), za - 1); if (ib >= zb) ib = Math.max(primeiro(B), zb - 1);
    function mov(arr, i, z) { var d = arr[z] - arr[i]; return Math.abs(d) < 3 ? 'manteve-se' : (d > 0 ? 'subiu ' : 'desceu ') + nf(Math.abs(d)) + ' pontos'; }
    var gaps = s.map(function (p) { return p.nps != null && p.net != null ? p.nps - p.net : null; }).filter(function (v) { return v != null; });
    if (za >= 0 && zb >= 0 && $('ov-read')) $('ov-read').innerHTML = 'Desde ' + mesTxt(meses[Math.min(ia, ib)], meses.length > 12) + ', ' + (mov(A, ia, za) === 'manteve-se' && mov(B, ib, zb) === 'manteve-se' ? 'o NPS e o saldo Google mantiveram-se' : 'o NPS ' + mov(A, ia, za) + ' e o saldo Google ' + mov(B, ib, zb)) + '. ' +
      (gaps.length ? 'O NPS está agora <b class="tnum">' + nf(Math.abs(gaps[gaps.length - 1])) + ' pontos ' + (gaps[gaps.length - 1] >= 0 ? 'acima' : 'abaixo') + '</b> do Google; ao longo do gráfico, a diferença variou entre ' + nf(Math.min.apply(null, gaps.map(Math.abs))) + ' e ' + nf(Math.max.apply(null, gaps.map(Math.abs))) + ' pontos.' : '');
    var cc = chart($('ch-conv'), {
      grid: { left: 40, right: 44, top: 28, bottom: 28 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#C9C6C0' } }, formatter: function (ps) {
        var i = rotMeses(meses).indexOf(ps[0].axisValue), p = s[i], gap = p.nps != null && p.net != null ? p.nps - p.net : null;
        if (NOVO) {
          var vis = ps.map(function (q) { return q.seriesName.replace(' (antes)', ''); });
          var lin = function (cor, nome, v, sub, serie) { return vis.indexOf(serie) < 0 ? '' : '<div class="ttc-r"><i style="background:' + cor + '"></i><span>' + nome + '</span><b>' + v + '</b><small>' + sub + '</small></div>'; };
          return '<div class="ttc"><p class="ttc-h">' + (st.ov.media3 ? mesTxt(meses[i] - 2) + '–' : '') + mesTxt(meses[i], true) + '</p>' +
            lin(COR.nps, 'NPS', sinal(p.nps), nf(p.na) + ' respostas', 'NPS (VoC)') + lin(COR.google, 'Google', sinal(p.net), nf(p.nb) + ' avaliações', 'Saldo Google') +
            (gap == null || vis.length < 2 ? '' : '<p class="ttc-f">Diferença de <b>' + nf(Math.abs(gap)) + '</b> pontos</p>') + '</div>';
        }
        return '<div style="opacity:.7;margin-bottom:4px">' + (st.ov.media3 ? mesTxt(meses[i] - 2) + '–' : '') + mesTxt(meses[i], true) + '</div>' +
          '<span style="display:inline-block;width:10px;height:3px;background:' + COR.nps + ';margin-right:6px;vertical-align:middle"></span>NPS <b>' + sinal(p.nps) + '</b> <span style="opacity:.6">' + SEP + p.na + ' respostas</span><br>' +
          '<span style="display:inline-block;width:10px;height:3px;background:' + COR.google + ';margin-right:6px;vertical-align:middle"></span>Google <b>' + sinal(p.net) + '</b> <span style="opacity:.6">' + SEP + p.nb + ' avaliações</span>' +
          (gap == null ? '' : '<div style="margin-top:4px;opacity:.85">Diferença de <b>' + nf(Math.abs(gap)) + '</b> pontos</div>');
      } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: rotMeses(meses) }, EIXO),
      yAxis: { type: 'value', min: lo, max: hi, interval: 50, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (v) { return sinal(v); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: ser,
    });
    if (NOVO && cc) { cc.setOption({ legend: { show: false, data: ser.map(function (x) { return x.name; }) } }); ligarLegChk(cc, $('ch-conv').parentNode); }
    ajustar(cc);
  }
  // Sentiment per month: one line, the share of feedback from every source that is negative
  function graficoSentimento() {
    if (st.ov.scomp.length) return graficoSentFontes();
    var j = janela(), meses = mesesVista(j), MIN = 10;
    var S = meses.map(function (m) {
      var r = (POR_MES[m - 2] || []).concat(POR_MES[m - 1] || [], POR_MES[m] || []).filter(function (x) { return (!st.area || x.area === st.area) && (!st.ov.stema || (x.tema === st.ov.stema && (x.fonte !== 'voc' || x.texto))); });
      var c = { negative: 0, neutral: 0, positive: 0 }; r.forEach(function (x) { c[x.sentimento]++; });
      return { n: r.length, c: c, net: r.length >= MIN ? +((c.positive - c.negative) / r.length * 100).toFixed(1) : null };
    });
    snap.sent = { meses: meses, S: S };
    var v = S.map(function (p) { return p.net; }), ok = v.filter(function (x) { return x != null; });
    if (!ok.length) { $('ch-sent').innerHTML = '<p class="empty-line ov-empty">Poucas opiniões para esta loja e tema. Escolha todos os temas ou uma loja com mais movimento.</p>'; if ($('sent-read')) $('sent-read').innerHTML = ''; return; }
    // The whole scale, −100 to 100, as asked: the place on the scale matters more than small moves
    var lo = -100, hi = 100, passo = 50;
    var iSel = meses.indexOf(j.desde);
    var ser = linhaPeriodo('Todas as fontes', v, COR.todas, iSel, function (p) { return sinal(p.value); });
    if (lo < 0 && hi > 0) ser[ser.length - 1].markLine = { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#C9C6C0', type: 'solid', width: 1 }, data: [{ yAxis: 0 }] };
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'top', distance: 6, color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    // One sentence first, so the chart is sized to the space that is left
    var iA = Math.max(iSel, v.findIndex(function (x) { return x != null; })), iZ = v.length - 1 - v.slice().reverse().findIndex(function (x) { return x != null; });
    if (iA >= iZ && v[iZ - 1] != null) iA = iZ - 1;
    if ($('sent-read') && iZ < Math.max(iSel, 0)) $('sent-read').innerHTML = 'Poucas opiniões sobre este tema em ' + periodoTxt(j) + ' para calcular o sentimento. Escolha um período mais longo.';
    else if ($('sent-read')) {
      var d = v[iZ] - v[iA];
      var pz = S[iZ];
      $('sent-read').innerHTML = iA >= iZ ? '' : 'Nos 3 meses até ' + mesTxt(meses[iZ], meses.length > 12) + ', o sentimento líquido foi <b class="tnum">' + sinal(v[iZ]) + '</b> (' + nf(pz.c.positive / pz.n * 100) + '% positivos, ' + nf(pz.c.negative / pz.n * 100) + '% negativos), ' +
        (Math.abs(d) < 2 ? 'praticamente igual ao' : d > 0 ? nf(d) + ' pontos melhor do que o' : nf(-d) + ' pontos pior do que o') + ' dos 3 meses até ' + mesTxt(meses[iA], meses.length > 12) + '.';
    }
    var c = chart($('ch-sent'), {
      grid: { left: 44, right: 52, top: 30, bottom: 28 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#D9D5CF' } }, formatter: function (ps) {
        var iM = rotMeses(meses).indexOf(ps[0].axisValue), p = S[iM];
        if (p.net == null) return '<div style="opacity:.7">' + mesTxt(meses[iM], true) + '</div>Poucas opiniões (' + p.n + ')';
        return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[iM] - 2) + '–' + mesTxt(meses[iM], true) + SEP + nf(p.n) + ' no total</div>' +
          '<div style="margin-bottom:4px">Sentimento líquido <b>' + sinal(p.net) + '</b></div>' +
          [['positive', 'Positivo', COR.pos], ['neutral', 'Neutro', '#B8B3AC'], ['negative', 'Negativo', COR.neg]].map(function (k) {
            return '<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + k[2] + ';margin-right:6px"></span>' + k[1] + ' <b style="margin-left:6px">' + nf(p.c[k[0]] / p.n * 100) + '%</b> <span style="opacity:.6">' + SEP + nf(p.c[k[0]]) + '</span>';
          }).join('<br>');
      } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: rotMeses(meses) }, EIXO),
      yAxis: { type: 'value', min: lo, max: hi, interval: passo, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (x) { return sinal(x); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: ser,
    });
    ajustar(c);
  }
  function sentDe(m, f) {
    var r = (POR_MES[m - 2] || []).concat(POR_MES[m - 1] || [], POR_MES[m] || []).filter(function (x) { return (!st.area || x.area === st.area) && (!f || x.fonte === f) && (!st.ov.stema || (x.tema === st.ov.stema && (x.fonte !== 'voc' || x.texto))); });
    var c = { negative: 0, neutral: 0, positive: 0 }; r.forEach(function (x) { c[x.sentimento]++; });
    return { n: r.length, c: c, net: r.length >= 10 ? +((c.positive - c.negative) / r.length * 100).toFixed(1) : null };
  }
  function graficoSentFontes() {
    var j = janela(), meses = mesesVista(j), iSel = meses.indexOf(j.desde), L = linhasSent();
    var dados = L.map(function (l) { return meses.map(function (m) { return sentDe(m, l.id); }); });
    snap.sent = { meses: meses, S: dados[0], fontes: L.map(function (l, i) { return { nome: l.nome, cor: l.cor, v: dados[i].map(function (p) { return p.net; }) }; }) };
    if (!dados.some(function (d) { return d.some(function (p) { return p.net != null; }); })) { $('ch-sent').innerHTML = '<p class="empty-line ov-empty">Poucas opiniões para esta loja e tema. Escolha todos os temas ou uma loja com mais movimento.</p>'; if ($('sent-read')) $('sent-read').innerHTML = ''; return; }
    var ser = [];
    L.forEach(function (l, i) {
      var linhas = linhaPeriodo(l.nome, dados[i].map(function (p) { return p.net; }), l.cor, iSel, function (p) { return sinal(p.value); });
      linhas.forEach(function (x) {
        x.lineStyle.width = l.id ? 2 : 2.5;
        x.z = l.id ? 3 : 2;
        if (x.endLabel) x.endLabel.fontSize = 12;
        x.labelLayout = { moveOverlap: 'shiftY' };
      });
      ser = ser.concat(linhas);
    });
    ser[ser.length - 1].markLine = { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: '#C9C6C0', type: 'solid', width: 1 }, data: [{ yAxis: 0 }] };
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'top', distance: 6, color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    // One sentence: the total and each source in the last 3 months, and the gap between the best and worst source
    function noNa(n) { return n === 'Redes sociais' ? 'nas redes sociais' : 'no ' + n; }
    var iZ = meses.length - 1, tot = dados[0][iZ].net;
    var fim = L.slice(1).map(function (l, i) { return { nome: l.nome, v: dados[i + 1][iZ].net }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return b.v - a.v; });
    var frase = tot == null ? '' : 'Nos 3 meses até ' + mesTxt(meses[iZ], meses.length > 12) + ', o sentimento líquido foi <b class="tnum">' + sinal(tot) + '</b> no total' +
      fim.map(function (x) { return ', <b class="tnum">' + sinal(x.v) + '</b> ' + noNa(x.nome); }).join('') + '.';
    if (fim.length >= 2) frase += ' Diferença de ' + nf(Math.round(fim[0].v) - Math.round(fim[fim.length - 1].v)) + ' pontos entre a fonte mais alta e a mais baixa.';
    if ($('sent-read')) $('sent-read').innerHTML = frase;
    var c = chart($('ch-sent'), {
      grid: { left: 44, right: 52, top: 30, bottom: 28 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#D9D5CF' } }, formatter: function (ps) {
        var iM = rotMeses(meses).indexOf(ps[0].axisValue);
        return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[iM] - 2) + '–' + mesTxt(meses[iM], true) + '</div>' + L.map(function (l, i) {
          var p = dados[i][iM];
          return '<span style="display:inline-block;width:10px;height:3px;background:' + l.cor + ';margin-right:6px;vertical-align:middle"></span>' + l.nome + ' <b style="margin-left:6px">' + (p.net == null ? '–' : sinal(p.net)) + '</b> <span style="opacity:.6;margin-left:4px">' + nf(p.n) + '</span>';
        }).join('<br>');
      } }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: rotMeses(meses) }, EIXO),
      yAxis: { type: 'value', min: -100, max: 100, interval: 50, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (x) { return sinal(x); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
      series: ser,
    });
    ajustar(c);
  }
  // A priority row opens the Priorities page on that item
  function ligarPrioLinks(root) {
    $$('[data-prio]', root).forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.prio, local = id.charAt(0) !== '|';
        st.prio.nivel = local ? 'local' : 'global'; st.prio.aberto = id; st.prio.jornada = ''; st.prio.fonte = ''; st.prio.nivelF = ''; st.prio.mais = 0;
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
    var todos = local ? prioridades('local', j, st.area || null, p.fonte) : prioridades('global', j, null, p.fonte);
    var porJ = todos.filter(function (it) { return !p.jornada || D.MOTIVOS[it.tema] && JORNADA_DE(it.tema) === p.jornada; });
    var lista = porJ.filter(function (it) { return !p.nivelF || it.nivel === p.nivelF; });
    // NPS and Google rating of each topic (every comment about it, praise included), for the same period and store
    var todosRows = filtrarF(j.d0, j.d1, ''), mt = {};
    todosRows.forEach(function (x) {
      if (x.fonte !== 'voc' && x.fonte !== 'google') return;
      [x.tema + '|', x.tema + '|' + x.area].forEach(function (k) { var o = mt[k] = mt[k] || { v: [], g: [] }; (x.fonte === 'voc' ? o.v : o.g).push(x); });
    });
    function metr(it) { var o = mt[it.tema + '|' + (it.area || '')] || { v: [], g: [] }; return { nps: o.v.length >= 10 ? npsDe(o.v).v : null, nv: o.v.length, g: o.g.length >= 10 ? mediaEstrelas(o.g) : null, ng: o.g.length }; }
    var probs = filtrarF(j.d0, j.d1, undefined, problema);
    // The moment of the stop is a filter like the others; each option says how many problem comments it holds
    var momento = (st.area ? '' : '<label class="sr" for="pf-pordem">Ordenar</label><select class="select pill" id="pf-pordem" data-pref="Ordenar">' + [['global', 'Por tema'], ['local', 'Por tema e loja']].map(function (o) {
      return '<option value="' + o[0] + '"' + ((local ? 'local' : 'global') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('') + '</select>') + '<label class="sr" for="pf-momento">Momento da paragem</label><select class="select pill" id="pf-momento" data-pref="Momento"><option value="">Todos</option>' + D.JORNADA.map(function (jn) {
      var n = probs.filter(function (x) { return x.jornada === jn.id; }).length;
      return '<option value="' + jn.id + '"' + (p.jornada === jn.id ? ' selected' : '') + '>' + esc(jn.nome) + ' (' + nf(n) + ')</option>';
    }).join('') + '</select>' +
      '<label class="sr" for="pf-pfonte">Fonte</label><select class="select pill" id="pf-pfonte" data-pref="Fonte"><option value="">Todas</option>' + ORDEM_FONTE.map(function (f) {
        return '<option value="' + f + '"' + (p.fonte === f ? ' selected' : '') + '>' + esc(FONTE[f].nome) + '</option>';
      }).join('') + '</select>' +
      (NOVO ? '' : '<label class="sr" for="pf-pnivel">Prioridade</label><select class="select pill" id="pf-pnivel" data-pref="Prioridade"><option value="">Todas</option>' + ['act', 'watch', 'ok'].map(function (n) {
        var c = porJ.filter(function (it) { return it.nivel === n; }).length;
        return '<option value="' + n + '"' + (p.nivelF === n ? ' selected' : '') + '>' + NIVEIS[n] + ' (' + nf(c) + ')</option>';
      }).join('') + '</select>');
    var h = '<div class="page-head"><div><h1>Prioridades</h1><p class="meta">' + esc(areaTxt()) + SEP + periodoTxt(j) + SEP + '<b class="tnum">' + nf(p.fonte ? probs.filter(function (x) { return x.fonte === p.fonte; }).length : probs.length) + '</b> comentários com problema (gravidade 3 a 5) ' + (p.fonte ? 'de ' + esc(FONTE[p.fonte].nome) : 'de todas as fontes') + '</p></div></div>' +
      (NOVO ? '<nav class="abas" aria-label="Vistas rápidas">' + [['', 'Todas'], ['act', 'Alta'], ['watch', 'Média'], ['ok', 'Baixa']].map(function (o) {
        var n = o[0] ? porJ.filter(function (it) { return it.nivel === o[0]; }).length : porJ.length;
        return '<button type="button" data-pnf="' + o[0] + '" aria-pressed="' + ((p.nivelF || '') === o[0]) + '">' + (o[0] ? 'Prioridade ' + NIVEIS[o[0]].toLowerCase() : 'Todas') + '<span class="n tnum">' + nf(n) + '</span></button>';
      }).join('') + '</nav>' : '') +
      barraFiltros('', momento, globaisLimpos() && !p.jornada && !p.fonte && !p.nivelF) +
      '<div class="toolbar pr-toolbar">' +
      (st.area ? '<p class="pr-lvl-note">Temas em <b>' + esc(st.area) + '</b>, comparados com o mesmo tema em toda a Colibri</p>' : '') +
      '<span class="spacer"></span><a class="link" href="#/method">Como é calculada a prioridade' + ic('seta') + '</a></div>';
    var cols = pesosDe(local, p.fonte);
    var vis = Math.max(15, p.mais || 0);
    var iAberto = -1; lista.forEach(function (it, i) { if (it.id === p.aberto) iAberto = i; });
    if (iAberto >= vis) vis = iAberto + 1;
    h += '<section class="panel"><div class="tbl-wrap"><table class="tbl prio"><thead><tr><th class="num">#</th><th>Tema</th>' + (local && !st.area ? '<th>Loja</th>' : '') + '<th><span class="nw">Prioridade' + itip('Pontuação de 0 a 100: a soma dos pontos dos critérios à direita. Alta: 70 ou mais. Média: 45 a 69. Baixa: menos de 45.' + (p.fonte ? ' Com uma só fonte a consistência não conta, e a pontuação é recalculada para 100.' : '')) + '</span></th>' +
      '<th class="num"><span class="nw">Comentários' + itip('Comentários com problema (gravidade 3 a 5) sobre este tema no período' + (p.fonte ? ', de ' + FONTE[p.fonte].nome : ', de todas as fontes') + '. São estes que entram nas contas da prioridade. Quantos vêm de cada fonte está na coluna Consistência.') + '</span></th>' +
      '<th class="num"><span class="nw">NPS' + itip('NPS do Survey VoC nas respostas que falam deste tema, elogios incluídos: % de promotores (9 a 10) menos % de detratores (0 a 6). Aparece com 10 respostas ou mais.') + '</span></th>' +
      '<th class="num"><span class="nw">Google' + itip('Média de estrelas das avaliações Google que falam deste tema, elogios incluídos. Aparece com 10 avaliações ou mais.') + '</span></th>' +
      cols.map(function (c) { return '<th class="cr-h">' + c[1] + '<small>' + c[2] + ' pts' + itip(EXPL_CRIT[c[0]]) + '</small></th>'; }).join('') + '<th aria-label="Abrir"></th></tr></thead><tbody>';
    var nc = 7 + cols.length + (local && !st.area ? 1 : 0);
    if (!lista.length) h += '<tr><td colspan="' + nc + '">' + vazio('Nada para ordenar', 'Nenhum tema tem três ou mais comentários com problema ' + (st.area ? 'em ' + esc(st.area) + ' ' : '') + 'em ' + periodoTxt(j) + '. Escolha um período mais longo.', '') + '</td></tr>';
    lista.slice(0, vis).forEach(function (it, i) {
      var aberto = it.id === p.aberto;
      h += '<tr class="row-link pr-row' + (aberto ? ' is-open' : '') + '" data-pid="' + esc(it.id) + '" tabindex="0" aria-expanded="' + aberto + '">' +
        '<td class="num tnum pr-n">' + (i + 1) + '</td><td><span class="tt-name">' + iconeTema(it.tema) + '<span><b>' + esc(it.tema) + '</b><span>' + esc(JORN[JORNADA_DE(it.tema)].nome) + '</span></span></span></td>' +
        (local && !st.area ? '<td class="ell">' + esc(it.area) + '</td>' : '') + '<td>' + prioTag(it) + '</td>' +
        (function () { var m = metr(it); return '<td class="num tnum pr-m">' + nf(it.n) + '</td><td class="num tnum pr-m">' + (m.nps == null ? '<span class="nd">–</span>' : sinal(m.nps)) + '</td><td class="num tnum pr-m">' + (m.g == null ? '<span class="nd">–</span>' : nf(m.g, 1) + '<span class="pr-st">★</span>') + '</td>'; })() +
        cols.map(function (c) { return '<td>' + criterio(it, c[0]) + '</td>'; }).join('') + '<td class="pr-chev">' + ic('baixo') + '</td></tr>';
      if (aberto) h += '<tr class="pr-det"><td colspan="' + nc + '">' + detalhePrio(it) + '</td></tr>';
    });
    h += '</tbody></table></div>' + (lista.length > vis ? '<div class="pr-more"><button type="button" class="link" id="pr-mais">Ver mais ' + Math.min(15, lista.length - vis) + ' (faltam ' + (lista.length - vis) + ')</button></div>' : '') + '</section>' +
      '<p class="pr-foot">' + (local ? 'Um tema entra no ranking de uma loja quando tem 3 ou mais comentários com problema nessa loja. ' : '') + 'A incidência é por 100 mil vendas, para as lojas com mais movimento não serem penalizadas.</p>';
    return h;
  }
  // Journey moment › topic
  function caminho(jid, t) { var n = JORN[jid].nome; return n === t ? [t] : [n, t]; }
  function JORNADA_DE(t) { for (var i = 0; i < D.JORNADA.length; i++) if (D.JORNADA[i].temas.indexOf(t) >= 0) return D.JORNADA[i].id; return null; }

  var EXPL_CRIT = {
    sev: 'Média da gravidade (1 a 5) dos comentários com problema. Média 3 dá 0 pontos; 4 ou mais dá os pontos todos.',
    inc: 'Comentários com problema por 100 mil vendas, e quantas vezes isso é a taxa de um tema normal (numa loja, a do mesmo tema em toda a Colibri). 1× dá 0 pontos; 2× ou mais dá os pontos todos.',
    amp: 'Em quantas das 35 lojas aparece o tema. Metade das lojas ou mais dá os pontos todos.',
    ten: 'Quanto subiram os comentários com problema, por vendas, face ao período anterior. Sem período escolhido, compara os últimos 3 meses com os 3 anteriores. Estável dá 0 pontos; +50% ou mais dá os pontos todos.',
    con: 'Quantas das 5 fontes assinalam o tema. Por baixo de cada fonte está o número de comentários com problema que vêm dela. A cor quer dizer que a fonte assinala o tema (pelo menos 1 em cada 12 dos problemas dessa fonte são sobre ele); a cinzento, tem poucos. Uma fonte dá 0 pontos; as 5 dão os pontos todos.',
  };
  // One criterion: the measured value and a bar for the points it earns (0 to 1)
  function criterio(it, k) {
    var v = {
      sev: nf(it.sev, 1) + '<small> média</small>',
      inc: nf(it.inc, 1) + '<small>' + SEP + nf(it.ratio, 1) + '×</small>',
      amp: it.lojas + '<small> lojas</small>',
      ten: it.ten == null ? '<small>sem comparação</small>' : (it.ten >= 0 ? '↑ ' : '↓ ') + nf(Math.abs(it.ten * 100)) + '%',
      con: '<span class="cr-src cr-src-n">' + (it.fonte ? [it.fonte] : ORDEM_FONTE).map(function (f) { var c = it.itens.filter(function (x) { return x.fonte === f; }).length, on = it.fontes.indexOf(f) >= 0; return '<span class="' + (on ? 'on' : 'off') + '" title="' + FONTE[f].nome + ': ' + c + (c === 1 ? ' comentário' : ' comentários') + (on ? '' : ', não assinala') + '">' + marcaFonte(f) + '<small class="tnum">' + nf(c) + '</small></span>'; }).join('') + '</span>',
    }[k];
    var pt = it.pts[k];
    return '<span class="cr"><span class="cr-v tnum">' + v + '</span><span class="cr-bar" aria-label="' + nf(pt * 100) + '% dos pontos"><i style="width:' + (pt * 100).toFixed(0) + '%"></i></span></span>';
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
      '<div class="pr-jrn"><p class="pr-jrn-k">Momento da jornada</p><ol class="pr-rail" aria-label="Jornada">' + D.JORNADA.map(function (x, i) {
        return '<li class="' + (i === jI ? 'on' : i < jI ? 'antes' : '') + '"' + (i === jI ? ' aria-current="step"' : '') + '><i aria-hidden="true"></i><span>' + esc(x.nome) + '</span></li>';
      }).join('') + '</ol></div>' +
      '<dl class="pr-path"><div><dt>Momento</dt><dd>' + esc(jn.nome) + '</dd></div><span aria-hidden="true">›</span><div><dt>Tema</dt><dd>' + esc(it.tema) + '</dd></div>' +
      (it.area ? '<span aria-hidden="true">›</span><div><dt>Loja</dt><dd>' + esc(it.area) + '</dd></div>' : '') + '</dl>' +
      '<p class="pr-desde">' + ic('relogio') + '<span><b>Desde quando</b>' + desdeQuando(it) + '</span></p>' +
      '<h3>Motivos <small>' + it.n + ' comentários com problema</small></h3><ul class="pr-mot pr-mot-btn">' + mot.map(function (x) {
        var on = x.m === mSel;
        return '<li><button type="button" data-motivo="' + esc(x.m) + '" aria-pressed="' + on + '"' + (on ? ' class="on"' : '') + '><span class="l">' + esc(x.m) + '</span><span class="track"><span class="fill" style="width:' + (x.n / mx * 100).toFixed(1) + '%"></span></span><b class="tnum">' + x.n + '</b><span class="pc tnum">' + nf(x.n / it.n * 100) + '%</span></button></li>';
      }).join('') + '</ul><p class="pr-hint">Escolha um motivo para ler os comentários.</p><p class="pr-srcline">' + porF.map(function (x) { return '<span>' + marcaFonte(x.f) + FONTE[x.f].curto + ' <b class="tnum">' + x.n + '</b></span>'; }).join('') + '</p>' +
      '<p class="pr-pts">Prioridade ' + it.score + ' em 100: ' + pesosDe(it.area, it.fonte).map(function (w) { return w[1].toLowerCase() + ' ' + nf(w[2] * it.pts[w[0]]) + '/' + w[2]; }).join(', ') + '.</p></div>' +
      '<div class="pr-com-col"><h3>O que escreveram <small>' + (mSel ? esc(mSel) + SEP + nComs + (nComs === 1 ? ' comentário' : ' comentários') + SEP + '<button type="button" class="link" data-motivo="">Todos os motivos</button>' : 'Os mais graves primeiro') + '</small></h3><ul class="pr-com">' + coms.map(function (x) {
        return '<li><button type="button" data-abrir="' + x.id + '">' + marcaFonte(x.fonte, x.canal) + '<span class="t"><span class="mot">' + esc(x.motivo) + '</span><span class="q">“' + esc(x.texto) + '”</span><span class="m">' + selo(x.grav) + '<span>' + esc(x.area) + SEP + quando(x) + '</span></span></span></button></li>';
      }).join('') + '</ul><button type="button" class="btn btn-outline" data-verfb="' + esc(it.id) + '">Ver os ' + it.n + ' em Comentários' + ic('seta') + '</button></div></div>';
  }

  function ligarPrio() {
    var p = st.prio;
    if ($('pf-momento')) $('pf-momento').onchange = function (e) { p.jornada = e.target.value; p.aberto = null; p.mais = 0; render(); };
    if ($('fbar-limpar')) $('fbar-limpar').onclick = function () { limparGlobais(); p.jornada = ''; p.fonte = ''; p.nivelF = ''; p.aberto = null; render(); };
    if ($('pf-pfonte')) $('pf-pfonte').onchange = function (e) { p.fonte = e.target.value; p.aberto = null; p.mais = 0; render(); };
    if ($('pf-pnivel')) $('pf-pnivel').onchange = function (e) { p.nivelF = e.target.value; p.aberto = null; p.mais = 0; render(); };
    $$('[data-pnf]').forEach(function (b) { b.onclick = function () { p.nivelF = b.dataset.pnf; p.aberto = null; p.mais = 0; render(); }; });
    if ($('pf-pordem')) $('pf-pordem').onchange = function (e) { p.nivel = e.target.value; p.aberto = null; p.mais = 0; render(); };
    if ($('pr-mais')) $('pr-mais').onclick = function () { p.mais = Math.max(15, p.mais || 0) + 15; render(); };
    $$('tr[data-pid]').forEach(function (tr) {
      var go = function () { p.aberto = p.aberto === tr.dataset.pid ? null : tr.dataset.pid; p.motivo = ''; var y = window.scrollY; render(); window.scrollTo(0, y); var n = document.querySelector('tr[data-pid="' + CSS.escape(tr.dataset.pid) + '"]'); if (n) n.focus({ preventScroll: true }); };
      tr.onclick = go; tr.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    });
    $$('.pr-com [data-abrir]').forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); var a = (p.aberto || '').split('|'); if (a[0]) st.area = a[0]; irComentario(b.dataset.abrir, { tema: a[1], grav: '3+' }); };
    });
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
  var GRAVS = [['', 'Todas'], ['45', 'Alertas (4 e 5)'], ['3+', '3 a 5'], ['5', '5 Crítica'], ['4', '4 Alta'], ['3', '3 Média'], ['2', '2 Baixa'], ['1', '1 Residual']];
  function passaGrav(g, v) { return !v || (v === '45' ? g >= 4 : v === '3+' ? g >= 3 : g === +v); }
  // A comment clicked anywhere outside Comentários opens there, in its list, with its panel open
  function irComentario(id, f) {
    var x = POR_ID[id]; if (!x) return;
    st.fb = Object.assign({ q: '', fonte: '', tipo: '', grav: '', tema: '', resp: '', agrupar: st.fb.agrupar }, f || {});
    focoAntes = null; st.drawer = id; fbFoco = id;
    var g = gruposFb([x]).filter(function (y) { return y.itens.length; })[0];
    if (g) st.abertos['fb:' + st.fb.agrupar + ':' + g.id] = true;
    if (location.hash === '#/feedback') render(); else location.hash = '#/feedback';
  }
  var fbFoco = null;
  function irFeedback(f) {
    st.fb = Object.assign({ q: '', fonte: '', tipo: '', grav: '', tema: '', resp: '', agrupar: st.fb.agrupar }, f || {});
    if (location.hash === '#/feedback') render(); else location.hash = '#/feedback';
  }
  function pgFeedback() {
    var j = janela(), c = st.fb;
    var base = filtrarF(j.d0, j.d1, undefined, temTexto);
    var semTexto = filtrarF(j.d0, j.d1, undefined, function (x) { return !x.texto; }).length;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    return '<div class="page-head"><div><h1>Comentários</h1><p class="meta">' + esc(areaTxt()) + SEP + periodoTxt(j) + SEP + '<b class="tnum">' + nf(base.length) + '</b> comentários de ' + ORDEM_FONTE.length + ' fontes' +
      (semTexto ? '<span class="meta-sub">' + SEP + 'mais ' + nf(semTexto) + ' notas do survey sem comentário, contadas no NPS</span>' : '') + '</p></div></div>' +
      (NOVO ? abasFb() : '') +
      barraFiltros('<div class="input-wrap pill">' + ic('lupa') + '<label class="sr" for="f-q">Procurar</label><input class="input" id="f-q" type="search" placeholder="Procurar texto, ID ou loja" value="' + esc(c.q) + '" autocomplete="off"></div>',
        '<label class="sr" for="f-fonte">Fonte</label><select class="select pill" id="f-fonte" data-pref="Fonte">' + opt('', 'Todas', c.fonte) + ORDEM_FONTE.map(function (f) { return opt(f, FONTE[f].nome, c.fonte); }).join('') + '</select>' +
        '<label class="sr" for="f-tipo">Tipo de processo</label><select class="select pill" id="f-tipo" data-pref="Tipo">' + opt('', 'Todos', c.tipo || '') + opt('Reclamação', 'Reclamações (Jira e STE)', c.tipo || '') + opt('Pedido de esclarecimento', 'Pedidos de esclarecimento (STE)', c.tipo || '') + '</select>' +
        '<label class="sr" for="f-grav">Gravidade</label><select class="select pill" id="f-grav" data-pref="Gravidade">' + GRAVS.map(function (g) { return opt(g[0], g[1], c.grav); }).join('') + '</select>' +
        '<label class="sr" for="f-tema">Tema</label><select class="select pill" id="f-tema" data-pref="Tema">' + opt('', 'Todos', c.tema) + D.TEMAS.map(function (t) { return opt(t.nome, t.nome, c.tema); }).join('') + '</select>' +
        '<label class="sr" for="f-resp">Resposta</label><select class="select pill" id="f-resp" data-pref="Resposta">' + opt('', 'Todas', c.resp) + opt('nao', 'À espera', c.resp) + opt('sim', 'Respondidos', c.resp) + '</select>',
        globaisLimpos() && fbLimpo()) +
      '<div class="toolbar"><p class="tb-count" id="fb-conta"></p>' +
      '<span class="spacer"></span>' +
      '<span class="inline">Agrupar por <select class="select" id="f-agrupar" data-label="Agrupar por">' + [['grav', 'Gravidade'], ['estado', 'Estado'], ['fonte', 'Fonte'], ['area', 'Loja'], ['tema', 'Tema']].map(function (o) { return opt(o[0], o[1], c.agrupar); }).join('') + '</select></span>' +
      '</div><section class="panel"><div class="tbl-wrap" id="fb-tabela"></div></section>';
  }
  // Quick views: the filters used most, one click away, each with how many comments it holds
  var ABAS_FB = [['Todos', {}], ['À espera de resposta', { resp: 'nao' }], ['Alertas (4 e 5)', { grav: '45' }], ['Reclamações', { tipo: 'Reclamação' }], ['Pedidos de esclarecimento', { tipo: 'Pedido de esclarecimento' }]];
  function abasFb() {
    var c = st.fb, era = { resp: c.resp || '', grav: c.grav || '', tipo: c.tipo || '' };
    var h = '<nav class="abas" aria-label="Vistas rápidas">' + ABAS_FB.map(function (a, i) {
      var v = { resp: a[1].resp || '', grav: a[1].grav || '', tipo: a[1].tipo || '' };
      Object.assign(c, v);
      var n = fbFiltrados().length, on = era.resp === v.resp && era.grav === v.grav && era.tipo === v.tipo;
      return '<button type="button" data-aba="' + i + '" aria-pressed="' + on + '">' + a[0] + '<span class="n tnum">' + nf(n) + '</span></button>';
    }).join('') + '</nav>';
    Object.assign(c, era);
    return h;
  }
  function ligarAbasFb() {
    $$('[data-aba]').forEach(function (b) {
      b.onclick = function () { var a = ABAS_FB[+b.dataset.aba][1]; st.fb.resp = a.resp || ''; st.fb.grav = a.grav || ''; st.fb.tipo = a.tipo || ''; render(); };
    });
  }
  // Everything except the severity filter
  function fbBase() {
    var j = janela(), c = st.fb, q = norm(c.q.trim());
    return filtrarF(j.d0, j.d1, undefined, temTexto).filter(function (x) {
      return (!c.fonte || x.fonte === c.fonte) && (!c.tipo || x.tipo === c.tipo) && (!c.tema || x.tema === c.tema) &&
        (!c.resp || (c.resp === 'sim' ? isResp(x) : x.fonte !== 'voc' && x.sentimento !== 'positive' && !isResp(x) && porTratar(x))) &&
        (!q || norm(x.texto + ' ' + (x.original || '') + ' ' + x.id + ' ' + x.area + ' ' + x.tema + ' ' + (x.motivo || '') + ' ' + x.canal).indexOf(q) >= 0);
    });
  }
  function fbLimpo() { var c = st.fb; return !c.q && !c.fonte && !c.tipo && !c.grav && !c.tema && !c.resp; }
  function fbFiltrados() { return fbBase().filter(function (x) { return passaGrav(x.grav, st.fb.grav); }); }
  function gruposFb(lista) {
    var a = st.fb.agrupar;
    if (a === 'grav') return [5, 4, 3, 2, 1].map(function (g) { return { id: String(g), nome: g + ' ' + NIVEL_GRAV[g], cor: ['', '#C9C6C0', '#A3A19D', '#D08A00', '#C2362E', '#8C1D18'][g], itens: lista.filter(function (x) { return x.grav === g; }) }; });
    if (a === 'estado') return ESTADOS.map(function (e) { return { id: e.id, nome: e.id, cor: e.cor, itens: lista.filter(function (x) { return estadoDe(x) === e.id; }) }; });
    if (a === 'fonte') return ORDEM_FONTE.map(function (f) { return { id: f, nome: FONTE[f].nome, cor: '#005555', itens: lista.filter(function (x) { return x.fonte === f; }) }; });
    if (a === 'area') return D.AREAS.map(function (ar) { return { id: ar, nome: ar, cor: '#005555', itens: lista.filter(function (x) { return x.area === ar; }) }; }).sort(function (p, q) { return q.itens.length - p.itens.length; });
    return D.TEMAS.map(function (t) { return { id: t.nome, nome: t.nome, cor: '#005555', itens: lista.filter(function (x) { return x.tema === t.nome; }) }; }).sort(function (p, q) { return q.itens.length - p.itens.length; });
  }
  function desenharFeedback() {
    var el = $('fb-tabela'); if (!el) return;
    var lista = fbFiltrados();
    if ($('fb-conta')) $('fb-conta').innerHTML = '<b class="tnum">' + nf(lista.length) + '</b> ' + (lista.length === 1 ? 'comentário' : 'comentários') + (fbLimpo() ? '' : ' com estes filtros');
    if ($('fbar-limpar')) $('fbar-limpar').hidden = globaisLimpos() && fbLimpo();
    var ab = document.querySelector('.abas');
    if (NOVO && ab) { ab.outerHTML = abasFb(); ligarAbasFb(); }
    if (!lista.length) {
      el.innerHTML = vazio('Nenhum comentário corresponde a estes filtros', 'Não há nada ' + (st.area ? 'em ' + esc(st.area) : 'nas 35 lojas') + ' em ' + periodoTxt(janela()) + ' com esta pesquisa e estes filtros.', 'Limpar filtros');
      el.querySelector('[data-limpar]').onclick = function () { irFeedback({}); };
      return;
    }
    var gs = gruposFb(lista).filter(function (g) { return g.itens.length; });
    var EST = {}; ESTADOS.forEach(function (e) { EST[e.id] = e; });
    var html = '<table class="tbl cases fb"><colgroup><col class="f-id"><col class="f-txt"><col class="f-src"><col class="f-nota"><col class="f-area"><col class="f-tema"><col class="f-grav"><col class="f-est"><col class="f-when"></colgroup>' +
      '<thead><tr><th>ID</th><th>Comentário</th><th>Fonte</th><th>Nota</th><th>Loja</th><th>Tema</th><th>Gravidade</th><th style="text-align:center">Estado</th><th>Recebido</th></tr></thead><tbody>';
    gs.forEach(function (g) {
      var chave = 'fb:' + st.fb.agrupar + ':' + g.id;
      var aberto = st.abertos[chave] != null ? st.abertos[chave] : (st.fb.agrupar === 'grav' ? (+g.id === 5 || !!st.fb.grav) : true) && !(st.fb.agrupar === 'estado' && (g.id === 'Fechado' || g.id === 'N/A'));
      var n = st.mostrar[chave] || 12;
      g.itens.sort(function (p, q) { return q.grav - p.grav || (porTratar(q) - porTratar(p)) || dataDe(q) - dataDe(p); });
      html += '<tr class="group-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" class="group-toggle" data-grupo="' + esc(chave) + '" aria-expanded="' + aberto + '">' + ic('baixo') + esc(g.nome) + '<span class="n tnum">' + nf(g.itens.length) + '</span></button></td></tr>';
      if (!aberto) return;
      g.itens.slice(0, n).forEach(function (x) {
        var e = EST[estadoDe(x)];
        html += '<tr class="row-link' + (st.drawer === x.id ? ' is-open' : '') + '" data-id="' + x.id + '" data-grupo-de="' + esc(chave) + '" tabindex="0" style="--g:' + g.cor + '">' +
          '<td class="id">' + x.id + '</td>' +
          '<td class="txt" title="' + esc(x.texto) + '"><span class="tx2">' + esc(x.texto) + (x.lingua && x.lingua !== 'pt' && x.fonte === 'google' && x.original ? '<span class="lang" title="Traduzido do ' + LINGUA[x.lingua] + '">' + x.lingua.toUpperCase() + '</span>' : '') + '</span></td>' +
          '<td class="ell"><span class="src-cell">' + marcaFonte(x.fonte, x.canal) + '<span>' + esc(x.fonte === 'meta' ? x.canal : x.fonte === 'voc' ? 'Survey' : x.fonte === 'jira' ? 'Jira' : x.fonte === 'crm' ? 'STE' : FONTE[x.fonte].curto) + '</span></span></td>' +
          '<td>' + nota(x) + '</td>' +
          '<td class="ell">' + esc(x.area) + '</td>' +
          '<td class="ell" title="' + esc(x.tema + (x.motivo ? ': ' + x.motivo : '')) + '">' + esc(curtoTema(x.tema)) + '</td>' +
          '<td>' + selo(x.grav) + '</td>' +
          '<td class="state-cell"><span class="state st-' + e.cls + '"' + (x.fonte === 'voc' ? ' title="Não aplicável: o survey não tem resposta ao cliente"' : '') + '>' + (NOVO ? IC_EST[e.cls] : '') + e.id + '</span></td>' +
          '<td class="ell tnum" style="color:var(--muted)">' + quando(x) + '</td></tr>';
      });
      if (g.itens.length > n) html += '<tr class="more-row"><td colspan="9" style="--g:' + g.cor + '"><button type="button" data-mais="' + esc(chave) + '">Ver mais ' + Math.min(12, g.itens.length - n) + ' (faltam ' + nf(g.itens.length - n) + ')</button></td></tr>';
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
    $('f-q').oninput = function (e) { clearTimeout(t); t = setTimeout(function () { st.fb.q = e.target.value; desenharFeedback(); }, 120); };
    ['fonte', 'tipo', 'grav', 'tema', 'resp', 'agrupar'].forEach(function (k) { $('f-' + k).onchange = function (e) { st.fb[k] = e.target.value; desenharFeedback(); }; });
    $('fbar-limpar').onclick = function () { limparGlobais(); irFeedback({}); };
    ligarAbasFb();
    desenharFeedback();
    // Arrived from a comment elsewhere: show its row in the list (loading more if needed) and keep its panel open
    if (fbFoco) {
      var id = fbFoco, tr = null; fbFoco = null;
      for (var k = 0; k < 40 && !(tr = document.querySelector('#fb-tabela tr[data-id="' + id + '"]')); k++) {
        var x = POR_ID[id], g = gruposFb([x]).filter(function (y) { return y.itens.length; })[0];
        if (!g) break; var ch = 'fb:' + st.fb.agrupar + ':' + g.id; st.mostrar[ch] = (st.mostrar[ch] || 12) + 12; desenharFeedback();
      }
      if (tr) setTimeout(function () { tr.scrollIntoView({ block: 'center', behavior: REDUZ ? 'auto' : 'smooth' }); }, 80);
    }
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
    'Casas de banho': 'Lamentamos o estado das casas de banho. Já passámos a informação à equipa da loja para reforçar a limpeza e a verificação ao longo do dia.',
    'Atendimento': 'Lamentamos que o atendimento não tenha estado ao nível que exigimos. Partilhámos o seu comentário com o gestor da loja.',
    'Comida e bebida': 'Obrigado por nos dizer. A qualidade do que servimos é uma prioridade e já comunicámos a situação à equipa da cozinha.',
    'Preço': 'Compreendemos a sua opinião sobre os preços. Vamos partilhá-la com a equipa comercial, que revê a oferta e os preços regularmente.',
    'Caixa e pagamento': 'Lamentamos o incómodo na caixa. Se lhe foi cobrado a mais, envie-nos o talão por mensagem privada para tratarmos do reembolso.',
    'Reembolsos e faturas': 'Pedimos desculpa pela demora. Para avançarmos, envie-nos por mensagem privada o número do talão e a data da compra.',
  };
  function modelo(x) {
    if (x.sentimento === 'positive') return 'Olá. Muito obrigado pelas suas palavras. Vamos partilhá-las com a equipa' + (x.area ? ' de ' + x.area : '') + '.\n\nA equipa Colibri';
    return 'Olá. ' + (MODELOS[x.tema] || 'Obrigado por partilhar a sua experiência. Já passámos o seu comentário à equipa responsável.') + '\n\nA equipa Colibri';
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

  function destino(x) { return x.fonte === 'jira' ? 'no Jira' : x.fonte === 'crm' ? 'no STE' : x.fonte === 'meta' ? 'no ' + x.canal : 'no Perfil da Empresa no Google'; }
  var POR_ID = {}; D.FEEDBACK.forEach(function (x) { POR_ID[x.id] = x; });

  function desenharGaveta() {
    var x = POR_ID[st.drawer];
    if (!x) { fecharGaveta(); return; }
    var e = estadoDe(x), resp = isResp(x), pede = x.fonte !== 'voc' && x.sentimento !== 'positive' || x.fonte === 'google';
    var recolha = new Date(dataDe(x).getTime() + DIA), r = REGRA[x.regra];
    var origem = { google: 'Publicado no Google', voc: 'Respondeu ao survey VoC', jira: 'Registado no ' + x.canal + ' e aberto no Jira', crm: (x.tipo || 'Contacto') + (x.canal === 'Email' ? ' enviado por email' : ' enviado pelo formulário do site') + ' para a UCB', meta: 'Publicado no ' + x.canal }[x.fonte];
    var passos = [
      { ok: true, ic: 'entrada', t: origem, s: dataLonga(x) + ', recolhido às 02:00 de ' + recolha.getDate() + ' ' + MES[recolha.getMonth()] },
      { ok: true, ic: 'etiqueta', t: 'Lido pela IA', s: caminho(x.jornada, x.tema).concat(x.motivo).join(' › ') },
      { ok: true, ic: 'pessoaSeta', t: 'Atribuído a ' + x.responsavel, s: 'Gestor de ' + x.area },
    ];
    if (x.grav >= 4) passos.push({ ok: true, ic: 'raio', t: 'Alerta enviado', s: 'Gravidade ' + x.grav + ': email para ' + x.responsavel + ', mensagem no Teams para as Operações' });
    if (x.fonte === 'voc') passos.push({ ok: true, ic: 'conversa', t: 'Sem resposta pública', s: 'As respostas ao survey são acompanhadas pela equipa de CX, sem resposta pública' });
    else passos.push(resp ? { ok: true, ic: 'conversa', t: 'Respondido', s: respondidoAgora[x.id] ? 'Agora mesmo, nesta sessão' : nf(x.horas) + ' h depois de chegar' }
        : { ok: false, ic: 'relogio', t: 'Resposta ainda não enviada', s: 'À espera há ' + diasAtras(x) + (diasAtras(x) === 1 ? ' dia' : ' dias') });
    if (e === 'Fechado') passos.push({ ok: true, ic: 'certo', t: 'Fechado', s: resp ? 'Caso fechado' : 'Fechado sem resposta' });

    var el = $('drawer');
    var orig = x.original && st.original, temOrig = !!x.original && x.lingua !== 'en';
    var quem = x.fonte === 'google' ? 'Avaliação Google de ' + esc(x.autor) : x.fonte === 'voc' ? 'Resposta ao survey, ' + esc(x.perfil.idade) + ' anos, viagem: ' + esc(x.perfil.viagem.toLowerCase()) + ', ' + esc(x.perfil.freq.toLowerCase()) : esc(x.recomenda != null ? 'Recomendação no Facebook' : canalTxt(x)) + ', ' + esc(x.autor);
    var podeResp = x.fonte !== 'voc' && !resp;
    el.innerHTML = '<div class="dr-head">' + marcaFonte(x.fonte, x.canal) + '<span class="id">' + x.id + '</span><span class="sp"></span><button type="button" class="icon-btn" id="dr-fechar" aria-label="Fechar">' + ic('fechar') + '</button></div>' +
      '<div class="dr-body"><h2 id="drawer-title"' + (orig ? ' lang="' + x.lingua + '"' : '') + '>' + esc(orig ? x.original : x.texto) + '</h2>' +
      (temOrig ? '<p class="tr-line">' + (orig ? 'Original em ' + LINGUA[x.lingua] : 'Traduzido do ' + LINGUA[x.lingua]) + SEP + '<button type="button" class="link" id="dr-orig" aria-pressed="' + !!orig + '">' + (orig ? 'Ver tradução' : 'Ver original') + '</button></p>' : '') +
      '<p class="q-meta">' + nota(x) + '<span>' + quem + '</span>' + SEP + '<span>' + quando(x) + '</span></p>' +
      '<dl class="kv">' +
      (x.fonte === 'voc' ? '<dt>Estado</dt><dd>N/A</dd>' : '<dt><label for="dr-estado">Estado</label></dt><dd><select class="select" id="dr-estado">' + ESTADOS.filter(function (s) { return s.id !== 'N/A'; }).map(function (s) { return '<option' + (s.id === e ? ' selected' : '') + '>' + s.id + '</option>'; }).join('') + '</select></dd>') +
      '<dt>Responsável</dt><dd>' + avatar(x.responsavel) + esc(x.responsavel) + '</dd>' +
      '<dt>Loja</dt><dd><a class="link" href="#/stores/' + slug(x.area) + '">' + esc(x.area) + '</a></dd>' +
      '<dt>Gravidade</dt><dd>' + selo(x.grav) + '</dd>' +
      '</dl>' +
      '<div class="rule-box"><p class="ai-h">' + ic('etiqueta') + 'Porquê gravidade ' + x.grav + '<a class="link" href="#/method">Todas as regras</a></p><p><b>' + r.id + ' ' + esc(r.nome) + '.</b> ' + esc(r.quando) + '</p><p class="ai-note">A primeira regra que se aplica define o nível, como num modelo de temas do Text iQ.</p></div>' +
      '<div class="ai-box"><p class="ai-h">' + ic('etiqueta') + 'Lido pela IA<span>Processado na UE</span></p><dl>' +
      '<div><dt>Jornada</dt><dd>' + esc(JORN[x.jornada].nome) + '</dd></div>' +
      '<div><dt>Tema</dt><dd>' + esc(x.tema) + '</dd></div>' +
      '<div><dt>Motivo</dt><dd>' + esc(x.motivo) + '</dd></div>' +
      '<div><dt>Sentimento</dt><dd>' + { positive: 'Positivo', neutral: 'Neutro', negative: 'Negativo' }[x.sentimento] + '</dd></div></dl>' +
      '<p class="ai-note">Só é enviado o texto, nunca o autor.</p></div><h3>Histórico</h3><ol class="steps">' + passos.map(function (p) {
        return '<li><span class="dot ' + (p.ok ? 'done' : 'todo') + '">' + ic(p.ic) + '</span><div><b>' + esc(p.t) + '</b><span>' + esc(p.s) + '</span></div></li>';
      }).join('') + '</ol>' +
      (podeResp && pede ? '<div class="reply"><h3>Resposta</h3><label for="dr-texto">Modelo para ' + esc(x.sentimento === 'positive' ? 'elogios' : x.tema.toLowerCase()) + '. Edite-o antes de enviar' + (x.lingua && x.lingua !== 'pt' && x.original ? ' e responda em ' + LINGUA[x.lingua] : '') + '.</label><textarea id="dr-texto">' + esc(modelo(x)) + '</textarea></div>' : '') +
      '</div>' +
      (podeResp && pede ? '<div class="dr-foot"><span class="hint">Envie ' + esc(destino(x)) + '.</span><button type="button" class="btn btn-outline" id="dr-copiar">' + ic('copiar') + 'Copiar</button><button type="button" class="btn btn-primary" id="dr-feito">' + ic('certo') + 'Marcar como respondido</button></div>' : '');
    var trocou = el.dataset.caso && el.dataset.caso !== x.id && el.classList.contains('is-in');
    el.dataset.caso = x.id;
    melhorarSelects(el);
    entrar(el); entrar($('drawer-scrim'));
    if (trocou) { var bd = el.querySelector('.dr-body'); bd.classList.add('swap'); }

    $('dr-fechar').onclick = fecharGaveta;
    if ($('dr-orig')) $('dr-orig').onclick = function () { st.original = !st.original; desenharGaveta(); $('dr-orig').focus(); };
    if ($('dr-estado')) $('dr-estado').onchange = function (ev) { alterado[x.id] = ev.target.value; toast(x.id + ' passou a ' + ev.target.value.toLowerCase() + '.'); atualizarDepoisDeMudar(); };
    if ($('dr-copiar')) $('dr-copiar').onclick = function () {
      var ta = $('dr-texto');
      var falha = function () { ta.select(); toast('Não foi possível copiar. O texto está selecionado: carregue em Ctrl+C.', 'erro'); };
      try { navigator.clipboard.writeText(ta.value).then(function () { toast('Resposta copiada.'); }, falha); } catch (err) { falha(); }
    };
    if ($('dr-feito')) $('dr-feito').onclick = function () { respondidoAgora[x.id] = true; alterado[x.id] = 'Respondido'; toast(x.id + ' marcado como respondido.'); atualizarDepoisDeMudar(); };
    $$('.kv a, .rule-box a', el).forEach(function (a) { a.addEventListener('click', function () { fecharGaveta(); }); });
  }
  function atualizarDepoisDeMudar() {
    var r = rota();
    if (r.p === 'feedback') { desenharFeedback(); contarNav(); desenharGaveta(); }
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
    var todosF = filtrarF(j.d0, j.d1, ''), todosP = filtrarF(j.p0, j.p1, '');
    var linhas = D.AREAS.map(function (a) {
      var rows = filtrar(j.d0, j.d1, a), k = indicadores(rows);
      var f1 = todosF.filter(function (x) { return x.area === a; }), f0 = todosP.filter(function (x) { return x.area === a; });
      var probs = f1.filter(problema);
      var top = D.TEMAS.map(function (t) { return [t, probs.filter(function (x) { return x.tema === t.nome; }).length]; }).sort(function (p, q) { return q[1] - p[1]; })[0];
      return { a: a, info: D.AREA_INFO[a], k: k, top: top, nps: npsDe(f1.filter(function (x) { return x.fonte === 'voc'; })), sh: partilha([a], j.d0, j.d1),
        sent: sentimentoDe(f1), sentP: sentimentoDe(f0), nCom: f1.filter(temTexto).length, resp: respostas(f1), pend: pendentes(f1) };
    }).filter(function (l) {
      return (!q || norm(l.a + ' ' + l.info.gestor + ' ' + l.info.via + ' ' + l.info.area).indexOf(q) >= 0) &&
        (!f.via || l.info.via === f.via) &&
        (!f.servico || l.info.servicos.indexOf(f.servico) >= 0) &&
        (!f.abertos || l.pend.length > 0);
    });
    var ORD = {
      rating: function (p, r) { return (p.k.rating == null ? 9 : p.k.rating) - (r.k.rating == null ? 9 : r.k.rating); },
      sent: function (p, r) { return (p.sent.v == null ? 999 : p.sent.v) - (r.sent.v == null ? 999 : r.sent.v); },
      'sent-desc': function (p, r) { return (r.sent.v == null ? -999 : r.sent.v) - (p.sent.v == null ? -999 : p.sent.v); },
      com: function (p, r) { return r.nCom - p.nCom; },
      abertos: function (p, r) { return r.pend.length - p.pend.length; },
      nome: function (p, r) { return p.a.localeCompare(r.a, 'pt'); },
      'nome-desc': function (p, r) { return r.a.localeCompare(p.a, 'pt'); },
      'rating-desc': function (p, r) { return (r.k.rating == null ? -1 : r.k.rating) - (p.k.rating == null ? -1 : p.k.rating) || r.k.nReviews - p.k.nReviews; },
      total: function (p, r) { return r.k.total - p.k.total; },
      partilha: function (p, r) { return p.sh.v - r.sh.v; },
      nps: function (p, r) { return (p.nps.v == null ? 999 : p.nps.v) - (r.nps.v == null ? 999 : r.nps.v); },
      'nps-desc': function (p, r) { return (r.nps.v == null ? -999 : r.nps.v) - (p.nps.v == null ? -999 : p.nps.v); },
      'partilha-desc': function (p, r) { return r.sh.v - p.sh.v; },
      resp: function (p, r) { return (p.resp.taxa == null ? 999 : p.resp.taxa) - (r.resp.taxa == null ? 999 : r.resp.taxa); },
      'resp-desc': function (p, r) { return (r.resp.taxa == null ? -1 : r.resp.taxa) - (p.resp.taxa == null ? -1 : p.resp.taxa); },
      'abertos-asc': function (p, r) { return p.pend.length - r.pend.length; },
    };
    return linhas.sort(ORD[f.ordem] || ORD.sent);
  }
  // Sortable column headers: the first click sorts worst first (or A–Z), the next one flips it
  var ORD_COL = { nome: ['nome', 'nome-desc'], sent: ['sent', 'sent-desc'], rating: ['rating', 'rating-desc'], nps: ['nps', 'nps-desc'], partilha: ['partilha', 'partilha-desc'], resp: ['resp', 'resp-desc'], abertos: ['abertos', 'abertos-asc'] };
  var ORD_DESC = { 'nome-desc': 1, 'sent-desc': 1, 'rating-desc': 1, 'nps-desc': 1, 'partilha-desc': 1, 'resp-desc': 1, abertos: 1 };
  function thOrd(col, rot, tip, cls) {
    var on = ORD_COL[col].indexOf(st.areasF.ordem) >= 0, desc = !!ORD_DESC[st.areasF.ordem];
    var seta = '<svg class="th-seta" viewBox="0 0 12 12" aria-hidden="true">' + (on && desc ? '<path d="M6 2v8M2.5 6.5 6 10l3.5-3.5"/>' : on ? '<path d="M6 10V2M2.5 5.5 6 2l3.5 3.5"/>' : '<path d="M3.5 4.5 6 2l2.5 2.5M3.5 7.5 6 10l2.5-2.5"/>') + '</svg>';
    // the arrow stays glued to the last word
    var k = Math.max(rot.lastIndexOf(' '), rot.lastIndexOf('<br>') >= 0 ? rot.lastIndexOf('<br>') + 3 : -1);
    var txt = rot.slice(0, k + 1) + '<span class="nw">' + rot.slice(k + 1) + seta + '</span>';
    return '<th class="' + cls + ' th-ord' + (on ? ' on' : '') + '" aria-sort="' + (on ? (desc ? 'descending' : 'ascending') : 'none') + '"><span class="th-in"><button type="button" class="th-btn" data-ord="' + col + '">' + txt + '</button>' + (tip ? itip(tip) : '') + '</span></th>';
  }
  function pgAreas() {
    var j = janela(), f = st.areasF;
    function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
    var vias = D.AREAS.map(function (a) { return D.AREA_INFO[a].via; }).filter(function (v, i, arr) { return arr.indexOf(v) === i; }).sort();
    var servs = [].concat.apply([], D.AREAS.map(function (a) { return D.AREA_INFO[a].servicos; })).filter(function (v, i, arr) { return arr.indexOf(v) === i; });
    var bar = '<div class="fbar" role="group" aria-label="Filtros"><div class="input-wrap pill">' + ic('lupa') + '<label class="sr" for="a-q">Procurar lojas</label><input class="input" id="a-q" type="search" placeholder="Procurar loja ou gestor" value="' + esc(f.q) + '" autocomplete="off"></div>' +
      filtrosBase() +
      '<label class="sr" for="a-via">Autoestrada</label><select class="select pill" id="a-via" data-pref="Autoestrada">' + opt('', 'Todas', f.via) + vias.map(function (v) { return opt(v, v, f.via); }).join('') + '</select>' +
      '<label class="sr" for="a-servico">Serviço</label><select class="select pill" id="a-servico" data-pref="Serviço">' + opt('', 'Todos', f.servico) + servs.map(function (v) { return opt(v, v, f.servico); }).join('') + '</select>' +
      '<label class="sr" for="a-abertos">Comentários por tratar</label><select class="select pill" id="a-abertos" data-pref="Por tratar">' + opt('', 'Todas as lojas', f.abertos) + opt('1', 'Só lojas com comentários por tratar', f.abertos) + '</select>' +
      '<span class="so-movel"><label class="sr" for="a-ordem">Ordenar por</label><select class="select pill" id="a-ordem" data-pref="Ordenar por" data-padrao="sent">' + [['sent', 'Pior sentimento'], ['sent-desc', 'Melhor sentimento'], ['abertos', 'Mais por tratar'], ['rating', 'Pior nota Google'], ['rating-desc', 'Melhor nota Google'], ['nps', 'NPS mais baixo'], ['nps-desc', 'NPS mais alto'], ['partilha', 'Menos avaliações por 10 mil vendas'], ['resp', 'Menos comentários respondidos'], ['nome', 'Nome A–Z'], ['nome-desc', 'Nome Z–A']].map(function (o) { return opt(o[0], o[1], f.ordem); }).join('') + '</select></span>' +
      '<button type="button" class="link fbar-limpar" id="fbar-limpar"' + (!st.periodoEscolhido && !f.q && !f.via && !f.servico && !f.abertos ? ' hidden' : '') + '>Limpar filtros</button></div>';
    return '<div class="page-head"><div><h1>Lojas</h1><p class="meta" id="areas-meta">' + D.AREAS.length + ' lojas' + SEP + periodoTxt(j) + '</p></div></div>' + bar +

      '</div><div id="areas-corpo"></div>';
  }
  // To handle: open reviews as a link to them, and how many are overdue (waiting more than 3 days)
  function celulaTratar(l, j) {
    var n = l.pend.length;
    if (!n) return '<span class="handle-none">Tudo tratado</span>';
    var atr = l.pend.filter(function (x) { return diasAtras(x) > 3; }).length;
    return '<button type="button" class="handle-n" data-tratar="' + esc(l.a) + '" aria-label="' + n + ' comentários por tratar em ' + esc(l.a) + ', ver">' + n + (n === 1 ? ' aberto' : ' abertos') + '</button>' +
      (atr ? '<span class="handle-age late" title="À espera de resposta há mais de 3 dias">' + atr + ' em atraso</span>' : '<span class="handle-age">dentro do prazo</span>');
  }
  function desenharAreas() {
    var el = $('areas-corpo'); if (!el) return;
    var j = janela(), linhas = linhasAreas();
    var fa = st.areasF; if ($('fbar-limpar')) $('fbar-limpar').hidden = !st.periodoEscolhido && !fa.q && !fa.via && !fa.servico && !fa.abertos;
    $('areas-meta').innerHTML = (linhas.length === D.AREAS.length ? D.AREAS.length + ' lojas' : linhas.length + ' de ' + D.AREAS.length + ' lojas') + SEP + periodoTxt(j);
    if (!linhas.length) {
      el.innerHTML = '<section class="panel">' + vazio('Nenhuma loja corresponde', 'Nenhuma das 35 lojas corresponde a esta pesquisa e a estes filtros.', 'Limpar filtros') + '</section>';
      el.querySelector('[data-limpar]').onclick = function () { st.areasF = { q: '', via: '', servico: '', abertos: '', ordem: st.areasF.ordem }; render(); };
      return;
    }
    // Ask for reviews: the network rate and the stores furthest below it
    var shAll = partilha(D.AREAS, j.d0, j.d1), mediaSh = shAll.v;
    var poucas = linhasAreas().slice().sort(function (p, q) { return p.sh.v - q.sh.v; }).filter(function (l) { return l.sh.v < mediaSh * 0.75; });
    // Shown only when a store is well below the network: with nothing to act on, the strip is just noise
    var h = !poucas.length ? '' : '<section class="share-strip" aria-label="Lojas com poucas avaliações"><div class="sh-txt"><b>Lojas com poucas avaliações</b><span>A Colibri recebe <b class="tnum">' + nf(mediaSh, 1) + '</b> avaliações Google por 10 mil vendas. ' +
      (poucas.length ? poucas.length + (poucas.length === 1 ? ' loja está' : ' lojas estão') + ' um quarto ou mais abaixo disso; é aí que um código QR na caixa ou no talão mais ajudaria.' : 'Nenhuma loja está muito abaixo disso.') + '</span></div>' +
      (poucas.length ? '<ul class="sh-list">' + poucas.slice(0, 5).map(function (l) { return '<li><button type="button" data-area="' + esc(l.a) + '"><span>' + esc(l.a) + '</span><b class="tnum">' + nf(l.sh.v, 1) + '</b></button></li>'; }).join('') + '</ul>' : '') + '</section>';
    h +=
      '<section class="panel"><div class="lojas-wrap"><table class="tbl tbl-lojas"><thead><tr>' + thOrd('nome', 'Loja', '', 'loja-th') + '<th>Gestor</th>' + thOrd('sent', 'Sentimento', 'Sentimento líquido: % de comentários positivos menos % de negativos, nas 5 fontes. Vai de −100 a 100, como o NPS: mais alto é melhor e acima de 0 há mais positivos do que negativos. O Google conta pelas estrelas (1 a 2 negativo, 3 neutro, 4 a 5 positivo), o survey pela nota de 0 a 10 e o Jira, o STE e as redes sociais pelo texto.', 'num th-2l') + thOrd('rating', 'Nota<br>Google', '', 'num th-2l') + thOrd('nps', 'NPS', 'Net Promoter Score do Survey VoC: % de promotores (nota 9 a 10) menos % de detratores (0 a 6). Vai de −100 a 100.', 'num') + thOrd('partilha', 'Avaliações por<br>10 mil vendas', 'Avaliações Google que a loja recebe por cada 10 mil vendas. Mostra se a nota Google assenta em avaliações suficientes e em que lojas vale a pena pedir mais.', 'num th-2l') + thOrd('resp', 'Comentários<br>respondidos', '% de comentários negativos e neutros que já têm resposta, nas fontes a que se pode responder: Google, Jira, STE e redes sociais. O survey e os elogios ficam de fora.', 'num th-2l') + thOrd('abertos', 'Por tratar', '', 'num th-2l th-av') + '<th>Tema principal</th></tr></thead><tbody>' +
      linhas.map(function (l) {
        var d = l.sent.v == null || l.sentP.v == null ? { cls: 'flat' } : delta(l.sent.v, l.sentP.v, true, 'abs');
        return '<tr class="row-link" data-area="' + esc(l.a) + '" tabindex="0"><td' + (fotoLoja(l.a) ? ' class="loja-td com-foto" style="--foto:url(\'' + new URL(fotoLoja(l.a).src, location.href).href + '\')"' : ' class="loja-td"') + '><span class="loja-cell"><span><span class="strong">' + esc(l.a) + '</span><span class="sub">' + l.info.via + SEP + l.info.km + SEP + l.info.sentido + '</span></span></span></td>' +
          '<td class="c-gestor"><span class="who-cell" title="' + esc(l.info.gestor) + '">' + avatar(l.info.gestor) + '<span>' + esc(l.info.gestor) + '</span></span></td>' +
          '<td class="num" data-l="Sentimento">' + (l.sent.v == null ? '<span class="n muted" title="Menos de 10 registos">–</span>' : '<span class="n" title="' + nf(l.sent.n) + ' registos de todas as fontes">' + sinal(l.sent.v) + '</span>' + (d.cls === 'flat' ? '' : pilula(d))) + '</td>' +
          '<td class="num" data-l="Classificação">' + (l.k.rating == null ? '–' : '<span class="n">' + nf(l.k.rating, 1) + '</span><span class="rate-star" aria-hidden="true">★</span>') + '</td>' +
          '<td class="num" data-l="NPS">' + (l.nps.n < 10 ? '<span class="n muted" title="Menos de 10 respostas ao survey">–</span>' : '<span class="n" title="' + l.nps.n + ' respostas ao survey">' + sinal(l.nps.v) + '</span>') + '</td>' +
          '<td class="num" data-l="Avaliações / 10 mil vendas"><span class="n' + (l.sh.v < mediaSh * 0.75 ? ' poucas' : '') + '">' + nf(l.sh.v, 1) + '</span></td>' +
          '<td class="num" data-l="Comentários respondidos">' + (l.resp.taxa == null ? '–' : '<span class="resp"><span class="resp-bar" aria-hidden="true"><i style="width:' + Math.round(l.resp.taxa) + '%"></i></span><span class="n">' + nf(l.resp.taxa) + '%</span></span>') + '</td>' +
          '<td class="num c-handle" data-l="Por tratar">' + celulaTratar(l, j) + '</td>' +
          '<td class="c-topic" data-l="Tema principal">' + (l.top && l.top[1] ? '<span class="topic">' + esc(l.top[0].nome) + '</span><span class="topic-n">' + l.top[1] + (l.top[1] === 1 ? ' problema' : ' problemas') + '</span>' : '–') + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';

    // Topics by store: a grid of counts, so a heatmap (one hue, darker = more)
    var areas = linhas.map(function (l) { return l.a; });
    var neg = filtrarF(j.d0, j.d1, '').filter(function (x) { return problema(x) && areas.indexOf(x.area) >= 0; });
    var top = D.TEMAS.map(function (t) { return { t: t, n: neg.filter(function (x) { return x.tema === t.nome; }).length }; }).filter(function (x) { return x.n; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 7);
    var vals = areas.map(function (a) { return top.map(function (x) { return neg.filter(function (y) { return y.area === a && y.tema === x.t.nome; }).length; }); });
    var vmax = Math.max.apply(null, [1].concat([].concat.apply([], vals)));
    h += '<div class="sec-head"><h2 title="Todas as fontes, gravidade 3 a 5">Comentários com problema por tema e loja</h2><span class="heat-key">menos<i></i>mais</span></div><section class="panel panel-body"><div class="tbl-wrap"><table class="heat"><colgroup><col class="first">' + top.map(function () { return '<col>'; }).join('') + '</colgroup><thead><tr><th></th>' +
      top.map(function (x) { return '<th title="' + esc(x.t.nome) + '">' + esc(x.t.curto) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      areas.map(function (a, i) {
        return '<tr><td class="a">' + esc(a) + '</td>' + vals[i].map(function (v, k) {
          var p = v / vmax;
          return '<td class="c" title="' + esc(a + ', ' + top[k].t.nome + ': ' + v) + '" style="background:' + (v ? 'rgba(0,85,85,' + (0.07 + p * 0.85).toFixed(2) + ')' : '#FAFAF8') + ';color:' + (p > 0.5 ? '#FFFFFF' : '#003C3C') + '">' + (v || '') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div></section>';
    el.innerHTML = h;
    $$('[data-tratar]', el).forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); st.area = b.dataset.tratar; irFeedback({ agrupar: 'estado' }); }; });
    $$('.sh-list [data-area]', el).forEach(function (b) { b.onclick = function () { irArea(b.dataset.area); }; });
    $$('[data-ord]', el).forEach(function (b) {
      b.onclick = function () {
        var par = ORD_COL[b.dataset.ord], i = par.indexOf(st.areasF.ordem);
        st.areasF.ordem = i === 0 ? par[1] : par[0];
        desenharAreas(); var n = document.querySelector('[data-ord="' + b.dataset.ord + '"]'); if (n) n.focus();
      };
    });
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
    $('fbar-limpar').onclick = function () { st.periodo = periodoPadrao(); st.periodoEscolhido = false; st.areasF = { q: '', via: '', servico: '', abertos: '', ordem: st.areasF.ordem }; render(); };
    desenharAreas();
  }

  // Motorway strip map: the Colibri service areas along the store's motorway, placed by km,
  // with this store highlighted and the neighbours' Google rating in the period (same direction where there is one).
  var VIAS = {
    A1: { de: 'Lisboa', ate: 'Porto', km: 303, para: 'Norte' }, A2: { de: 'Lisboa', ate: 'Algarve', km: 240, para: 'Sul' },
    A3: { de: 'Porto', ate: 'Valença', km: 111, para: 'Norte' }, A4: { de: 'Porto', ate: 'Amarante', km: 50, para: 'Este' },
    A5: { de: 'Lisboa', ate: 'Cascais', km: 24, para: 'Oeste' }, A6: { de: 'Marateca', ate: 'Caia', km: 158, para: 'Este' },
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
      L.control.zoom({ position: 'topright', zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(map);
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
      var html = '<span class="lf-pin" data-vg="' + esc(o.p.area) + '" data-ir="#/stores/' + slug(o.p.loja) + '" title="Abrir ' + esc(o.p.loja) + '"></span><a class="vg-lbl mini ' + lado + '" href="#/stores/' + slug(o.p.loja) + '" data-vg="' + esc(o.p.area) + '" title="' + esc(o.p.loja) + '" aria-label="Abrir ' + esc(o.p.loja) + ', ' + (o.p.r == null ? 'sem classificação' : nf(o.p.r, 1) + ' estrelas') + '"><span class="nm">' + esc(o.p.area) + '</span><span class="rt tnum">' + rtVia(o.p) + '</span></a>';
      L.marker(o.ll, { icon: L.divIcon({ className: 'lf-loja', html: html, iconSize: [0, 0], iconAnchor: [0, 0] }), keyboard: false }).addTo(LF.grupo);
    });
    var ladoA = ca.x > W * 0.62 ? 'esq' : 'dir';
    var mk_ = L.marker(de || atual.ll, { zIndexOffset: 1000, keyboard: false, interactive: false, icon: L.divIcon({ className: 'lf-loja lf-atual', iconSize: [0, 0], iconAnchor: [0, 0],
      html: '<span class="lf-halo"></span><span class="lf-pin atual"></span><span class="vg-lbl atual mini ' + ladoA + '"><span class="nm">' + esc(nome) + '</span><span class="rt tnum">' + rtVia(atual.p) + '</span></span>' }) }).addTo(LF.grupo);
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
        '<a class="vg-lbl ' + lado2 + '" href="#/stores/' + slug(o.p.loja) + '" data-vg="' + esc(o.p.area) + '" aria-label="Abrir ' + esc(o.p.loja) + '"' + st_ + '>' + corpo + '</a>';
    }).join('');
    el.innerHTML = svg + rotulos +
      cidade(v.de, fimA, pt(linha[Math.min(4, linha.length - 1)])) + cidade(v.ate, fimB, pt(linha[Math.max(0, linha.length - 5)])) +
      '<span class="vg-marco">' + marco(info, true) + '</span>' +
      '<span class="vg-escala"><i style="width:' + (kmBarra * pxKm).toFixed(0) + 'px"></i>' + kmBarra + ' km</span>' +
      '<span class="vg-fonte">© OpenStreetMap, Natural Earth</span>';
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

  var ICONE_SERVICO = { 'Restaurante': 'mesa', 'Colibri Express': 'chavena', 'Minimercado': 'saco', 'Carregamento elétrico': 'raio', 'Zona infantil': 'pessoa' };
  function pgArea(nome) {
    var info = D.AREA_INFO[nome];
    if (!info) return '<section class="panel">' + vazio('Loja não encontrada', 'Não há nenhuma loja chamada ' + esc(nome) + '. O link pode ser antigo.', '') + '<p style="text-align:center;padding-bottom:28px"><a class="link" href="#/stores">Voltar às 35 lojas</a></p></section>';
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
      if (!p) return '<span class="viz ' + qual + ' fim"><span class="d">' + (qual === 'antes' ? 'Desde' : 'Em direção a') + '</span><b>' + esc(cidade) + '</b><span class="d">' + (qual === 'antes' ? 'nenhuma Colibri antes' : 'nenhuma Colibri à frente') + '</span></span>';
      return '<a class="viz ' + qual + '" href="#/stores/' + slug(p.loja) + '" data-vg="' + esc(p.area) + '"><span class="d">' + (qual === 'antes' ? '← Anterior' + SEP : 'Seguinte' + SEP) + Math.abs(p.km - meu) + ' km' + (qual === 'antes' ? '' : ' →') + '</span><b>' + esc(p.area) + '</b><span class="r tnum">' + rtVia(p) + '</span></a>';
    }

    // Position among the 35 stores by Google rating (ties: more reviews first), now and in the previous period
    function ranking(d0, d1) {
      return D.AREAS.map(function (a) { var x = indicadores(filtrar(d0, d1, a)); return { a: a, r: x.rating == null ? -1 : x.rating, n: x.nReviews }; })
        .sort(function (p, q) { return q.r - p.r || q.n - p.n; }).map(function (x) { return x.a; });
    }
    var rkG = ranking(j.d0, j.d1).indexOf(nome) + 1;
    var npsL = npsDe(todasF), npsRede = npsDe(filtrarF(j.d0, j.d1, '', function (x) { return x.fonte === 'voc'; })).v;
    var rkN = D.AREAS.map(function (a) { var v = npsDe(filtrarF(j.d0, j.d1, a, function (x) { return x.fonte === 'voc'; })); return { a: a, v: v.n >= 10 ? v.v : -999, n: v.n }; })
      .sort(function (p, q) { return q.v - p.v || q.n - p.n; }).map(function (x) { return x.a; }).indexOf(nome) + 1;
    var vocL = todasF.filter(function (x) { return x.fonte === 'voc'; });
    var distN = [['9–10', 'promotores', 'pro', function (v) { return v >= 9; }], ['7–8', 'neutros', 'pas', function (v) { return v >= 7 && v <= 8; }], ['0–6', 'detratores', 'det', function (v) { return v <= 6; }]]
      .map(function (d) { return { rot: d[0], nome: d[1], cls: d[2], c: vocL.filter(function (x) { return d[3](x.nps); }).length }; });
    var nmax = Math.max.apply(null, [1].concat(distN.map(function (x) { return x.c; })));
    var rk = rankingSent(j.d0, j.d1).indexOf(nome) + 1, rkp = semComparacao(j) ? 0 : rankingSent(j.p0, j.p1).indexOf(nome) + 1, rkd = rkp ? rkp - rk : null;
    var s360 = sentimentoDe(todasF), r360 = respostas(todasF);
    var rkTick = rkd == null ? '' : rkd === 0 ? '<sup class="tick flat">= 0</sup>' :
      '<sup class="tick ' + (rkd > 0 ? 'good' : 'bad') + ' tnum"><span aria-hidden="true">' + (rkd > 0 ? '↑' : '↓') + '</span><span class="sr">' + (rkd > 0 ? 'subiu ' : 'desceu ') + '</span>' + Math.abs(rkd) + '</sup>';

    // Star breakdown of the period, like the Google Maps profile
    var g = rows.filter(function (x) { return x.fonte === 'google'; });
    var dist = [5, 4, 3, 2, 1].map(function (n) { return { n: n, c: g.filter(function (x) { return x.estrelas === n; }).length }; });
    var dmax = Math.max.apply(null, [1].concat(dist.map(function (x) { return x.c; })));
    var mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Colibri ' + info.area + ' ' + info.via);

    var h = '<div class="area-top"><a class="link back" href="#/stores">' + ic('voltar') + 'Lojas</a>' + filtros({ exportar: true }) + '</div>' +
      '<section class="store-card" aria-labelledby="t-loja">' +
      (pv && window.COLIBRI_GEO ? '<div class="scd-mapa" id="scd-mapa" data-loja="' + esc(nome) + '" role="img" aria-label="Mapa da ' + info.via + ' de ' + esc(pv.v.de) + ' a ' + esc(pv.v.ate) + ', com as ' + pv.paradas.length + ' áreas de serviço Colibri"></div>' :
        '<figure class="scd-foto' + (fl ? '' : ' sem-foto') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '"' : '') + '>' + (fl ? '<figcaption>' + (fl.propria ? 'Foto: Colibri' : 'Foto ilustrativa de outra loja Colibri') + '</figcaption>' : marco(info, true)) + '</figure>') +
      '<div class="scd-info">' +
      '<div class="scd-title">' + (pv && window.COLIBRI_GEO ? '' : marco(info, true)) + '<div><h1 id="t-loja">' + esc(nome) + '</h1><p>' + 'Área de serviço de ' + esc(info.area) + SEP + info.sentido + (pv ? ', em direção a ' + esc(pv.destino) : '') + '</p></div></div>' +
      '<div class="scd-duo">' +
      '<div class="scd-met"><p class="scd-k"><img class="sf" src="' + LOGO.Google + '" alt="">Nota Google</p>' +
      '<div class="scd-score"><b class="tnum">' + (k.rating == null ? '–' : nf(k.rating, 1)) + '</b>' + (k.rating == null ? '' : estrelas(Math.round(k.rating))) + '<span>' + nf(k.nReviews) + (k.nReviews === 1 ? ' avaliação' : ' avaliações') + '</span></div>' +
      '<ul class="scd-dist" aria-label="Avaliações por número de estrelas">' + dist.map(function (x) {
        return '<li><span class="s tnum">' + x.n + '★</span><span class="bar" aria-hidden="true"><i style="width:' + (x.c / dmax * 100).toFixed(1) + '%"></i></span><span class="c tnum">' + x.c + '<span class="sr"> com ' + nEstrelas(x.n) + '</span></span></li>';
      }).join('') + '</ul>' +
      '<p class="scd-pos">' + (k.rating == null ? 'Sem avaliações no período' : '<b class="tnum">#' + rkG + '</b> de ' + D.AREAS.length + ' lojas' + itip('Lugar da loja entre as 35 pela nota Google no período (a 1.ª tem a melhor nota). A média das lojas é ' + nf(rTodas, 1) + (rVia == null ? '' : ' e, na ' + info.via + ', ' + nf(rVia, 1)) + '.') + '<span class="scd-media">média ' + nf(rTodas, 1) + '</span>') + '</p></div>' +
      '<div class="scd-met"><p class="scd-k">' + marcaFonte('voc') + 'NPS</p>' +
      '<div class="scd-score"><b class="tnum">' + (npsL.n < 10 ? '–' : sinal(npsL.v)) + '</b><span>' + nf(npsL.n) + (npsL.n === 1 ? ' resposta ao survey' : ' respostas ao survey') + '</span></div>' +
      '<ul class="scd-dist scd-dist-nps" aria-label="Respostas ao survey por grupo">' + distN.map(function (x) {
        return '<li class="' + x.cls + '"><span class="s tnum">' + x.rot + '</span><span class="bar" aria-hidden="true"><i style="width:' + (x.c / nmax * 100).toFixed(1) + '%"></i></span><span class="c tnum">' + x.c + '<span class="sr"> ' + x.nome + '</span></span></li>';
      }).join('') + '</ul>' +
      '<p class="scd-pos">' + (npsL.n < 10 ? 'Poucas respostas no período' : '<b class="tnum">#' + rkN + '</b> de ' + D.AREAS.length + ' lojas' + itip('Lugar da loja entre as 35 pelo NPS do Survey VoC no período (a 1.ª tem o NPS mais alto). Promotores (9 a 10) menos detratores (0 a 6). O NPS das 35 lojas juntas é ' + sinal(npsRede) + '.') + '<span class="scd-media">rede ' + sinal(npsRede) + '</span>') + '</p></div>' +
      '</div>' +
      '<ul class="scd-facts">' +
      '<li><span class="nw">Posição' + itip('Lugar da loja entre as 35, pelo sentimento líquido das 5 fontes no período escolhido. A 1.ª é a que tem o melhor sentimento.') + '</span><b class="tnum">#' + rk + '<i>/' + D.AREAS.length + '</i>' + rkTick + '</b><small>no sentimento</small></li>' +
      '<li><span class="nw">Sentimento' + itip('Sentimento líquido: % de comentários positivos menos % de negativos, nas 5 fontes. Vai de −100 a 100, como o NPS: mais alto é melhor e acima de 0 há mais positivos do que negativos. O Google conta pelas estrelas (1 a 2 negativo, 3 neutro, 4 a 5 positivo), o survey pela nota de 0 a 10 e o Jira, o STE e as redes sociais pelo texto.') + '</span><b class="tnum">' + (s360.v == null ? '–' : sinal(s360.v)) + '</b><small>das 5 fontes</small></li>' +
      '<li><span class="nw">Respondidos' + itip('% de comentários negativos e neutros que já têm resposta, nas fontes a que se pode responder: Google, Jira, STE e redes sociais. O survey e os elogios ficam de fora.') + '</span><b class="tnum">' + (r360.taxa == null ? '–' : nf(r360.taxa) + '<i>%</i>') + '</b><small>das 5 fontes</small></li>' +
      '<li class="' + (pend.length ? 'tem' : '') + '"><span>Por tratar</span><b class="tnum">' + nf(pend.length) + '</b>' + (pend.length ? '<button type="button" class="link" id="a-tratar">Ver' + ic('seta') + '</button>' : '<small>tudo tratado</small>') + '</li></ul>' +
      '<div class="scd-actions"><button type="button" class="btn btn-primary" id="a-casos">Ver comentários da loja</button><a class="btn btn-outline" href="' + mapa + '" target="_blank" rel="noopener">Abrir no Google Maps' + ic('seta') + '</a></div>' +
      '</div></section>' +
      '<div class="profile"><aside class="profile-side">' +
      // Store details as a plain label/value sheet (no cover, nothing centred)
      // The manager on a wide photo of their store, name over the photo (the store list uses the same look)
      '<section class="ficha' + (CORPO[info.gestor] ? ' com-palco' : '') + '" aria-labelledby="t-ficha"><h2 id="t-ficha" class="sr">Ficha da loja</h2>' +
      (CORPO[info.gestor] ?
        // Manager standing in front of the store: cover on top, the cut-out breaks out of its bottom edge, details to her right
        '<div class="ficha-palco"><div class="ficha-capa palco-capa' + (fl ? '' : ' sem') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '" role="img" aria-label="' + (fl.propria ? 'Foto da loja' : 'Foto ilustrativa de outra loja Colibri') + '"' : '') + '>' + '</div>' +
        '<img class="corpo" src="assets/gestores/' + CORPO[info.gestor] + '" alt="" decoding="async">' +
        '<div class="palco-info"><b>' + esc(info.gestor) + '</b><span class="sub">Gestor da Colibri ' + esc(nome) + '</span>' +
        '<span class="ficha-acoes"><button type="button" class="act-ic" data-contacto="Email" data-tip="Enviar email a ' + esc(info.gestor.split(' ')[0]) + '" aria-label="Enviar email a ' + esc(info.gestor) + '">' + IC_OUTLOOK + '</button><button type="button" class="act-ic" data-contacto="Teams" data-tip="Conversar no Teams" aria-label="Conversar com ' + esc(info.gestor) + ' no Teams">' + IC_TEAMS + '</button></span></div></div>' +
        '<div class="ficha-corpo"><dl>' :
        '<div class="ficha-capa' + (fl ? '' : ' sem') + '"' + (fl ? ' style="' + fotoVar(fl.src) + '" role="img" aria-label="' + (fl.propria ? 'Foto da loja' : 'Foto ilustrativa de outra loja Colibri') + '"' : '') + '>' + (fl && !fl.propria ? '<span class="capa-cred">Foto ilustrativa</span>' : '') +
        '<span class="ficha-quem">' + avatar(info.gestor) + '<span><b>' + esc(info.gestor) + '</b><span class="sub">Gestor da Colibri ' + esc(nome) + '</span></span></span></div>' +
        '<div class="ficha-corpo"><span class="ficha-acoes"><button type="button" class="act-ic" data-contacto="Email" data-tip="Enviar email a ' + esc(info.gestor.split(' ')[0]) + '" aria-label="Enviar email a ' + esc(info.gestor) + '">' + IC_OUTLOOK + '</button><button type="button" class="act-ic" data-contacto="Teams" data-tip="Conversar no Teams" aria-label="Conversar com ' + esc(info.gestor) + ' no Teams">' + IC_TEAMS + '</button></span><dl>') +
      '<div><dt>Perfil Google</dt><dd><a class="link ficha-link" href="' + mapa + '" target="_blank" rel="noopener"><img class="pf-ic" src="' + LOGO.Google + '" alt="">Colibri ' + esc(nome) + '</a></dd></div>' +
      '<div><dt>Serviços</dt><dd class="servs">' + info.servicos.map(function (sv) { return '<span class="serv">' + ic(ICONE_SERVICO[sv] || 'certo') + esc(sv) + '</span>'; }).join('') + '</dd></div>' +
      '</dl><a class="link ficha-comp" href="#/stores">Comparar com outras lojas' + ic('seta') + '</a></div></section>' +
      '</aside><div class="profile-main">';

    // Por tratar
    if (queda) h += '<div class="drop-alert" role="note"><span class="al-ic queda" aria-hidden="true">↓</span><div><b>Alerta de descida da classificação, ' + quandoData(queda.data) + '</b><span>Os últimos 30 dias têm média ' + nf(queda.para, 1) + ', contra ' + nf(queda.de, 1) + ' nos 90 dias anteriores. Enviado às Operações e à Direção no Teams.</span></div></div>';
    h += '<section class="pending" aria-labelledby="t-pend"><div class="pending-head"><h2 id="t-pend">Por tratar</h2><span class="tnum">' + (pend.length ? pend.length + (pend.length === 1 ? ' comentário por tratar' : ' comentários por tratar') + ', todas as fontes' : 'Nada pendente') + '</span></div>' +
      (pend.length ? pend.slice(0, 3).map(function (x) {
        return '<button type="button" class="pending-item ci" data-abrir="' + x.id + '"><span class="ci-src">' + marcaFonte(x.fonte, x.canal) + '</span><span class="ci-main"><b>' + esc(x.texto) + '</b><span class="ci-meta">' + nota(x) + '<span>' + esc(x.tema) + '</span></span></span><span class="ci-lado">' + selo(x.grav) + '<span class="ci-data">' + quando(x) + '</span></span>' + ic('chevron') + '</button>';
      }).join('') + (pend.length > 3 ? '<div style="padding:10px 12px 4px"><button type="button" class="link" id="a-pend">Ver os ' + pend.length + ' comentários por tratar' + ic('seta') + '</button></div>' : '')
        : '<div class="pending-item"><div class="t"><b style="font-weight:500">Todos os comentários desta loja estão respondidos ou fechados.</b></div></div>') + '</section>';

    // Números
    function stat(kx, v, unid, d) { return '<div class="stat"><p class="k">' + kx + '</p><p class="v tnum">' + v + (unid ? '<small>' + unid + '</small>' : '') + pilula(d) + '</p></div>'; }
    h += '<section class="panel"><div class="panel-head"><h2>Resumo</h2><p>' + periodoTxt(j) + ', em comparação com o período anterior</p></div><div class="stat-row">' +
      stat('Avaliações', nf(k.total), '', delta(k.total, kp.total, null, 'rel')) +
      stat('Avaliações de 1–2 estrelas', nf(k.neg), '', delta(k.neg, kp.neg, false, 'rel')) +
      stat('Classificação Google', k.rating == null ? '–' : nf(k.rating, 1), k.rating == null ? '' : 'em 5', delta(k.rating, kp.rating, true, 'dec')) +
      stat('Avaliações respondidas', k.taxa == null ? '–' : nf(k.taxa), k.taxa == null ? '' : '%', delta(k.taxa, kp.taxa, true, 'pp')) +
      stat('Avaliações por 10 mil vendas', nf(partilha([nome], j.d0, j.d1).v, 1), '', delta(partilha([nome], j.d0, j.d1).v, partilha([nome], j.p0, j.p1).v, true, 'dec')) +
      stat('NPS', sinal(npsDe(todasF).v), '', delta(npsDe(todasF).v, npsDe(todasP).v, true, 'abs')) +
      '</div></section>';

    // NPS and Google over time at this store, on the same scale as the Overview
    h += '<section class="panel loja-conv"><div class="panel-head"><div><h2>NPS e nota Google</h2><p>NPS de −100 a 100 no eixo da esquerda; nota média das avaliações Google, de 1 a 5★, no eixo da direita. Cada ponto é a média de 3 meses.</p></div>' +
      '<span class="legend"><span><i style="background:' + COR.nps + ';height:3px"></i>NPS (VoC)</span><span><i style="background:' + COR.google + ';height:3px"></i>Nota Google</span></span></div>' +
      '<div class="panel-body" style="padding-top:6px"><div id="ch-loja-conv" role="img" aria-label="NPS e nota Google por mês em ' + esc(nome) + '"></div><p class="ov-read" id="loja-conv-read"></p></div></section>';
    // Each measure against the whole network, on its own scale
    function painelRede(id, t, cor, aria) {
      return '<section class="panel"><div class="panel-head"><div><h2>' + t + '</h2><p>Esta loja e o total da rede (' + D.AREAS.length + ' lojas), média de 3 meses.</p></div>' +
        '<span class="legend"><span><i style="background:' + cor + ';height:3px"></i>Loja</span><span><i class="leg-tr"></i>Rede</span></span></div>' +
        '<div class="panel-body" style="padding-top:6px"><div id="' + id + '" class="ch-rede" role="img" aria-label="' + aria + '"></div></div></section>';
    }
    h += '<div class="loja-rede">' + painelRede('ch-loja-nps', 'NPS face à rede', COR.nps, 'NPS por mês em ' + esc(nome) + ' e no total da rede') +
      painelRede('ch-loja-est', 'Nota Google face à rede', COR.google, 'Nota Google por mês em ' + esc(nome) + ' e no total da rede') + '</div>';

    // Where the feedback comes from, and the topics to act on at this store
    var porF = ORDEM_FONTE.map(function (f) { var r = todasF.filter(function (x) { return x.fonte === f; }); return { f: f, n: r.length, r: r }; });
    var mxF = Math.max.apply(null, [1].concat(porF.map(function (x) { return x.n; })));
    function medida(x) {
      if (x.f === 'google') { var g = netGoogle(x.r); return g.rating == null ? '' : nf(g.rating, 1) + '★'; }
      if (x.f === 'voc') { var v = npsDe(x.r); return v.n < 10 ? '' : 'NPS ' + sinal(v.v); }
      var p = x.r.filter(function (y) { return y.sentimento === 'negative'; }).length;
      return x.n ? nf(p / x.n * 100) + '% negativos' : '';
    }
    var lf = st.loja;
    function selFonte(id, atual, fontes) {
      return '<div class="ctl"><label class="ctl-k" for="' + id + '">Fonte</label><select class="select mini campo" id="' + id + '"><option value="">Todas</option>' + fontes.map(function (f) { return '<option value="' + f + '"' + (atual === f ? ' selected' : '') + '>' + esc(FONTE[f].curto === 'VoC' ? 'Survey' : FONTE[f].curto) + '</option>'; }).join('') + '</select></div>';
    }
    var EF = ['google', 'voc', 'meta'];
    if (EF.indexOf(lf.efonte) < 0) lf.efonte = '';
    h += '<div class="two-col loja-360">' + '<section class="panel ov-act"><div class="panel-head"><h2>Onde atuar aqui</h2>' + selFonte('lj-pfonte', lf.pfonte, ORDEM_FONTE) + '</div>' + listaPrio(prioridades('local', j, nome, lf.pfonte), 3, false) + '<p class="lj-mais"><a class="link" href="#/priorities" id="a-prio">Todas as prioridades' + ic('seta') + '</a></p></section>' +
      '<section class="panel ov-fortes"><div class="panel-head"><h2>O que os clientes elogiam aqui</h2>' + selFonte('lj-efonte', lf.efonte, EF) + '</div>' + pontosFortes(todasF.filter(function (x) { return !lf.efonte || x.fonte === lf.efonte; }), 3) + '</section></div>' +
      '<section class="panel"><div class="panel-head"><h2>Opiniões por fonte</h2><p>' + nf(todasF.length) + ' em ' + periodoTxt(j) + '</p></div><div class="panel-body"><ul class="src-rows src-rows-lg">' + porF.map(function (x) {
      return '<li>' + marcaFonte(x.f) + '<span class="l">' + FONTE[x.f].nome + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.n / mxF * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(x.n) + '</b><span class="m tnum">' + medida(x) + '</span></li>';
    }).join('') + '</ul></div></section>';

    // Temas vs. média: Google 1–2 stars or survey detractors (0–6), as chosen
    var tNps = lf.tneg === 'voc';
    var eNeg = tNps ? function (x) { return x.fonte === 'voc' && x.nps <= 6; } : isNeg;
    var todasNeg = tNps ? filtrarF(j.d0, j.d1, '', eNeg) : filtrar(j.d0, j.d1, '').filter(isNeg);
    var negT = tNps ? vocL.filter(eNeg) : neg;
    var temas = D.TEMAS.map(function (t) {
      return { t: t, n: negT.filter(function (x) { return x.tema === t.nome; }).length, avg: todasNeg.filter(function (x) { return x.tema === t.nome; }).length / D.AREAS.length };
    }).filter(function (x) { return x.n || x.avg >= 1; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 6);
    var mx = Math.max.apply(null, [1].concat(temas.map(function (x) { return Math.max(x.n, x.avg); })));
    h += '<section class="panel loja-tneg"><div class="panel-head"><div><h2>' + (tNps ? 'Detratores do NPS por tema' : 'Avaliações de 1–2 estrelas por tema') + '</h2><p>' + periodoTxt(j) + (tNps ? ', respostas ao survey com nota de 0 a 6' : '') + '</p></div>' + ctlSwitch('Fonte', 'data-tneg', lf.tneg, [['google', 'Google 1–2★'], ['voc', 'Detratores NPS']]) + '</div><div class="panel-body"><div class="bars">' +
      (temas.length ? temas.map(function (x, i) {
        return '<button type="button" class="bar-row' + (i === 0 && x.n ? ' top' : '') + '" data-tema="' + esc(x.t.nome) + '" aria-label="' + esc(x.t.nome) + ': ' + x.n + (tNps ? ' detratores' : ' notas baixas') + ', média das lojas ' + nf(x.avg, 1) + '"><span class="lbl">' + esc(x.t.nome) + '</span><span class="track"><span class="fill" style="width:0" data-w="' + (x.n / mx * 100).toFixed(1) + '%"></span><span class="avg" style="left:' + (x.avg / mx * 100).toFixed(1) + '%"></span></span><span class="n tnum">' + x.n + '</span></button>';
      }).join('') : '<p class="empty-line">' + (tNps ? 'Sem detratores neste período.' : 'Sem avaliações de 1–2 estrelas neste período.') + '</p>') +
      '</div><p class="bar-key"><span><i></i>Média das ' + D.AREAS.length + ' lojas</span></p></div></section>';

    // Evolução
    h += '<section class="panel"><div class="panel-head"><h2>Avaliações de 1–2 estrelas por mês</h2><p>Últimos 12 meses, em comparação com a média das lojas</p></div><div class="panel-body" style="padding-top:8px"><div id="ch-area" role="img" aria-label="Avaliações de 1–2 estrelas por mês em ' + esc(nome) + ' e média das lojas"></div></div></section>';

    // Recentes
    var rec = rows.slice().sort(function (a, b) { return dataDe(b) - dataDe(a); }).slice(0, 5);
    h += '<section class="panel"><div class="panel-head"><h2>Avaliações recentes</h2><p>Em português, traduzidas quando necessário</p></div>' + (rec.length ? '<ul class="feed-list">' + rec.map(function (x) {
      return '<li><button type="button" class="ci" data-abrir="' + x.id + '"><span class="ci-src"><img class="sf" src="' + LOGO.Google + '" alt="Google"></span><span class="ci-main"><b>' + esc(x.texto) + '</b><span class="ci-meta">' + estrelas(x.estrelas) + '<span>' + esc(x.autor) + '</span><span>' + esc(x.tema) + '</span>' + (x.original ? '<span>Traduzida do ' + LINGUA[x.lingua] + '</span>' : '') + '</span></span><span class="ci-lado"><span class="ci-data">' + quando(x) + '</span></span>' + ic('chevron') + '</button></li>';
    }).join('') + '</ul>' : '<p class="panel-body empty-line">Sem avaliações neste período.</p>') + '</section>';

    snapLoja = { nome: nome, info: info, pv: pv, j: j, k: k, kp: kp, dist: dist, rk: rk, rkG: rkG, rkN: rkN, npsL: npsL, npsRede: npsRede, distN: distN, tNps: tNps, pfonte: lf.pfonte, efonte: lf.efonte, prio: prioridades('local', j, nome, lf.pfonte), rkp: rkp, rTodas: rTodas, rVia: rVia, todasF: todasF, todasP: todasP, pend: pend, s360: s360, r360: r360,
      porF: porF.map(function (x) { return { f: x.f, n: x.n, m: medida(x) }; }), temas: temas, fortes: dadosFortes(todasF.filter(function (x) { return !lf.efonte || x.fonte === lf.efonte; }), 3), rec: rec, part: partilha([nome], j.d0, j.d1).v, partP: partilha([nome], j.p0, j.p1).v, queda: queda };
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
    $$('[data-elogio]').forEach(function (b) { b.onclick = function () { st.area = nome; irFeedback({ tema: b.dataset.elogio, grav: '1' }); }; });
    if ($('a-prio')) $('a-prio').onclick = function () { st.area = nome; st.prio.nivel = 'local'; st.prio.aberto = null; };
    $$('[data-contacto]').forEach(function (b) { b.onclick = function () { toast((b.dataset.contacto === 'Email' ? 'Aqui abriria um email para ' : 'Aqui abriria uma conversa no Teams com ') + D.AREA_INFO[nome].gestor + '.'); }; });
    if ($('a-tratar')) $('a-tratar').onclick = function () { st.area = nome; irFeedback({ agrupar: 'estado' }); };
    if ($('a-pend')) $('a-pend').onclick = function () { st.area = nome; irFeedback({ resp: 'nao' }); };
    $$('[data-abrir]').forEach(function (b) { b.onclick = function () { st.area = nome; irComentario(b.dataset.abrir, {}); }; });
    $$('.bar-row').forEach(function (b) { b.onclick = function () { st.area = nome; irFeedback({ fonte: st.loja.tneg, tema: b.dataset.tema }); }; });
    function refazer() { var y = window.scrollY; render(); window.scrollTo(0, y); }
    $$('[data-tneg]').forEach(function (b) { b.onclick = function () { if (st.loja.tneg === b.dataset.tneg) return; st.loja.tneg = b.dataset.tneg; refazer(); var n = document.querySelector('[data-tneg="' + st.loja.tneg + '"]'); if (n) n.focus({ preventScroll: true }); }; });
    if ($('lj-pfonte')) $('lj-pfonte').onchange = function (e) { st.loja.pfonte = e.target.value; refazer(); };
    if ($('lj-efonte')) $('lj-efonte').onchange = function (e) { st.loja.efonte = e.target.value; refazer(); };
    graficoConvLoja(nome);
    var meses = meses12();
    var sA = meses.map(function (m) { return D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && x.area === nome; }).length; });
    var sM = meses.map(function (m) { return +(D.MENCOES.filter(function (x) { return x.m === m && isNeg(x); }).length / D.AREAS.length).toFixed(1); });
    chart($('ch-area'), {
      grid: { left: 4, right: 12, top: 18, bottom: 4, containLabel: true },
      tooltip: Object.assign({ trigger: 'axis' }, TOOLTIP),
      xAxis: Object.assign({ type: 'category', boundaryGap: false, data: meses.map(function (m) { return mesTxt(m); }) }, EIXO),
      yAxis: Object.assign({ type: 'value', min: 0, splitNumber: 3, axisLabel: { color: '#8F8D8A', fontSize: 12 } }, GRELHA),
      series: [
        { name: 'Média das lojas', type: 'line', smooth: 0.35, smoothMonotone: 'x', data: sM, symbol: 'none', lineStyle: { width: 1.5, type: [4, 3], color: '#9A9895' } },
        { name: nome, type: 'line', smooth: 0.35, smoothMonotone: 'x', data: sA, symbol: 'circle', symbolSize: 6, lineStyle: { width: 2.5, color: '#005555' }, itemStyle: { color: '#FFFFFF', borderColor: '#005555', borderWidth: 2 },
          areaStyle: window.echarts ? { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: 'rgba(0,85,85,.14)' }, { offset: 1, color: 'rgba(0,85,85,0)' }]) } : null },
      ],
    });
  }

  // Month axis with a label every two months ("dez" / "fev" …, the year under the first label of each year).
  // On a narrow chart, where every other month would not fit, it falls back to every fourth or sixth month.
  function eixoMeses(meses, el, margens) {
    var largura = Math.max(120, (el.clientWidth || 600) - (margens || 90)), passo = 2;
    while (largura / Math.ceil(meses.length / passo) < 30 && passo < 12) passo += 2;
    return Object.assign({}, EIXO, { type: 'category', boundaryGap: false, data: meses.map(String),
      axisLabel: Object.assign({}, EIXO.axisLabel, { interval: passo - 1, lineHeight: 15, formatter: function (v, i) {
        var m = +v, ano = mesTxt(m, true).split(' ')[1], antes = i >= passo ? mesTxt(meses[i - passo], true).split(' ')[1] : null;
        return mesTxt(m) + (i < passo || ano !== antes ? '\n' + ano : '');
      } }) });
  }

  // NPS (left axis, −100 to 100) and the average Google rating (right axis, 1 to 5 stars) at one store, then one chart
  // each for the store against the whole network (dashed). 3-month pools (a store has few answers a month). The two
  // scales of the first chart line up tick for tick (−100/1★ … 100/5★) only so the grid is shared.
  function graficoConvLoja(nome) {
    var el = $('ch-loja-conv'); if (!el) return;
    var j = janela(), meses = mesesVista(j), MIN = 10;
    var s = meses.map(function (m) {
      var tudo = (POR_MES[m - 2] || []).concat(POR_MES[m - 1] || [], POR_MES[m] || []), r = tudo.filter(function (x) { return x.area === nome; });
      var a = npsDe(r), b = netGoogle(r), ar = npsDe(tudo), br = netGoogle(tudo);
      return { nps: a.n >= MIN ? +a.v.toFixed(1) : null, est: b.n >= MIN && b.rating != null ? +b.rating.toFixed(2) : null, na: a.n, nb: b.n,
        npsR: ar.n >= MIN ? +ar.v.toFixed(1) : null, estR: br.n >= MIN && br.rating != null ? +br.rating.toFixed(2) : null };
    });
    function col(k) { return s.map(function (p) { return p[k]; }); }
    var A = col('nps'), B = col('est'), AR = col('npsR'), BR = col('estR');
    if (snapLoja && snapLoja.nome === nome) snapLoja.conv = { meses: meses, nps: A, est: B, npsR: AR, estR: BR };
    if (!A.concat(B).some(function (v) { return v != null; })) { el.innerHTML = '<p class="empty-line ov-empty">Poucas respostas nesta loja para desenhar a evolução.</p>'; return; }
    var iSel = meses.indexOf(j.desde), rotS = function (p) { return sinal(p.value); }, rotE = function (p) { return p.value == null ? '' : nf(p.value, 1) + '★'; };
    var ser = linhaPeriodo('NPS (VoC)', A, COR.nps, iSel, rotS).concat(linhaPeriodo('Nota Google', B, COR.google, iSel, rotE).map(function (x) { x.yAxisIndex = 1; return x; }));
    if (iSel > 0) ser[0].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, label: { show: true, position: 'insideTop', color: '#5E7F7F', fontSize: 11, formatter: periodoTxt(j) }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
    ser.forEach(function (x) { x.labelLayout = { moveOverlap: 'shiftY' }; });
    function ultimo(arr) { for (var i = arr.length - 1; i >= 0; i--) if (arr[i] != null) return i; return -1; }
    var za = ultimo(A), zb = ultimo(B);
    if ($('loja-conv-read')) {
      var fr = [];
      if (za >= 0) fr.push('o NPS da loja foi <b class="tnum">' + sinal(A[za]) + '</b>');
      if (zb >= 0) fr.push('a nota Google <b class="tnum">' + nf(B[zb], 1) + '★</b>');
      $('loja-conv-read').innerHTML = fr.length ? 'Nos 3 meses até ' + mesTxt(meses[Math.max(za, zb)], true) + ', ' + fr.join(' e ') + '.' : '';
    }
    function tr(cor, tracejado) { return '<span style="display:inline-block;width:12px;height:0;border-top:' + (tracejado ? '2px dashed ' : '3px solid ') + cor + ';margin-right:6px;vertical-align:middle;opacity:' + (tracejado ? .7 : 1) + '"></span>'; }
    var cc = chart(el, {
      grid: { left: 44, right: 92, top: 22, bottom: 40 },
      tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#C9C6C0' } }, formatter: function (ps) {
        var i = ps[0].dataIndex, p = s[i];
        return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[i] - 2) + '–' + mesTxt(meses[i], true) + '</div>' +
          tr(COR.nps) + 'NPS <b>' + (p.nps == null ? '–' : sinal(p.nps)) + '</b> <span style="opacity:.6">' + SEP + p.na + ' respostas</span><br>' +
          tr(COR.google) + 'Nota Google <b>' + (p.est == null ? '–' : nf(p.est, 1) + '★') + '</b> <span style="opacity:.6">' + SEP + p.nb + ' avaliações</span>';
      } }, TOOLTIP),
      xAxis: eixoMeses(meses, el, 136),
      yAxis: [
        { type: 'value', min: -100, max: 100, interval: 50, axisLabel: { color: COR.nps, fontSize: 11, formatter: function (v) { return sinal(v); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } },
        { type: 'value', min: 1, max: 5, interval: 1, axisLabel: { color: '#A35F00', fontSize: 11, margin: 50, formatter: function (v) { return v + '★'; } }, splitLine: { show: false } }
      ],
      series: ser,
    });
    ajustar(cc);
    // the two measures against the network, each on its own scale
    function comRede(id, loja, rede, cor, nomeL, eixoY, rot, n) {
      var e = $(id); if (!e) return;
      if (!loja.some(function (v) { return v != null; })) { e.innerHTML = '<p class="empty-line ov-empty">Poucas respostas nesta loja.</p>'; return; }
      var sr = linhaPeriodo(nomeL, loja, cor, iSel, rot);
      sr.unshift({ name: 'Rede', type: 'line', data: rede, connectNulls: true, smooth: 0.25, smoothMonotone: 'x', symbol: 'none', z: 1, silent: true,
        lineStyle: { width: 1.8, type: [5, 4], color: '#8F8D8A' }, emphasis: { disabled: true },
        endLabel: { show: true, formatter: function (p) { return rot({ value: Array.isArray(p.value) ? p.value[1] : p.value }); }, color: '#6E6D6B', fontSize: 12, distance: 8 } });
      sr.forEach(function (x) { x.labelLayout = { moveOverlap: 'shiftY' }; });
      if (iSel > 0) sr[1].markArea = { silent: true, itemStyle: { color: 'rgba(0,85,85,.05)' }, data: [[{ xAxis: iSel }, { xAxis: meses.length - 1 }]] };
      ajustar(chart(e, {
        grid: { left: 44, right: 92, top: 16, bottom: 40 },
        tooltip: Object.assign({ trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#C9C6C0' } }, formatter: function (ps) {
          var i = ps[0].dataIndex, p = s[i];
          return '<div style="opacity:.7;margin-bottom:4px">' + mesTxt(meses[i] - 2) + '–' + mesTxt(meses[i], true) + '</div>' +
            tr(cor) + 'Loja <b>' + (loja[i] == null ? '–' : rot({ value: loja[i] })) + '</b> <span style="opacity:.6">' + SEP + p[n] + (n === 'na' ? ' respostas' : ' avaliações') + '</span><br>' +
            tr('#8F8D8A', 1) + 'Rede <b>' + (rede[i] == null ? '–' : rot({ value: rede[i] })) + '</b>';
        } }, TOOLTIP),
        xAxis: eixoMeses(meses, e, 136),
        yAxis: eixoY,
        series: sr,
      }));
    }
    comRede('ch-loja-nps', A, AR, COR.nps, 'NPS (VoC)', { type: 'value', min: -100, max: 100, interval: 50, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (v) { return sinal(v); } }, splitLine: { lineStyle: { color: '#F1EFEB' } } }, rotS, 'na');
    comRede('ch-loja-est', B, BR, COR.google, 'Nota Google', { type: 'value', min: 1, max: 5, interval: 1, axisLabel: { color: '#8F8D8A', fontSize: 11, formatter: function (v) { return v + '★'; } }, splitLine: { lineStyle: { color: '#F1EFEB' } } }, rotE, 'nb');
  }

  // ======================================================================
  // METHOD: sources and coverage, periods, who writes, severity rules, priority score
  // ======================================================================
  function pgMetodo() {
    var j = janela(), rows = filtrarF(j.d0, j.d1);
    function sec(id, t, sub, corpo) { return '<section class="panel mt-sec" aria-labelledby="mt-' + id + '"><div class="panel-head"><div><h2 id="mt-' + id + '">' + t + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></div>' + corpo + '</section>'; }
    var h = '<div class="page-head"><div><h1>Metodologia</h1><p class="meta">De onde vêm os números e como os comentários são classificados e ordenados' + SEP + esc(areaTxt()) + SEP + periodoTxt(j) + '</p></div>' + filtros({ area: true }) + '</div>' +
      '<nav class="mt-toc" aria-label="Nesta página"><a href="#mt-fontes">Fontes</a><a href="#mt-perfil">Quem dá opinião</a><a href="#mt-regras">Regras de gravidade</a><a href="#mt-score">Pontuação de prioridade</a><a href="#mt-periodos">Períodos</a></nav>';

    // 1. Sources and coverage
    var fs = D.FONTES_360.map(function (f) {
      var r = rows.filter(function (x) { return x.fonte === f.id; });
      var lojas = D.AREAS.filter(function (a) { return r.some(function (x) { return x.area === a; }); }).length;
      return { f: f, n: r.length, com: r.filter(temTexto).length, lojas: lojas };
    });
    h += sec('fontes', 'Fontes e cobertura', 'Cada registo é guardado no mesmo formato: fonte, data, nota, loja, jornada, motivo, sentimento, gravidade e comentário.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl"><thead><tr><th>Fonte</th><th>Nota</th><th class="num">Registos</th><th class="num">Com comentário</th><th class="num">Lojas</th><th>Público</th><th>O que sabemos do cliente</th><th>Estado</th></tr></thead><tbody>' +
      fs.map(function (x) {
        return '<tr><td><span class="src-cell">' + marcaFonte(x.f.id) + '<span><b>' + esc(x.f.nome) + '</b><span class="sub">' + esc(x.f.canais.join(', ')) + '</span></span></span></td><td>' + esc(x.f.metrica) + '</td>' +
          '<td class="num tnum">' + nf(x.n) + '</td><td class="num tnum">' + nf(x.com) + '</td><td class="num tnum">' + x.lojas + ' de ' + D.AREAS.length + '</td>' +
          '<td>' + (x.f.publico ? 'Sim' : 'Não') + '</td><td>' + esc(x.f.perfil) + '</td><td><span class="badge ' + (x.f.fase === 'Piloto' ? 'ok' : 'dashed') + '">' + (x.f.fase === 'Piloto' ? 'No piloto' : 'A seguir') + '</span></td></tr>';
      }).join('') + '</tbody></table></div><p class="mt-note">Os dados de exemplo vão de dezembro de 2023 a novembro de 2026. Em produção, cada fonte é lida todas as noites às 02:00 e associada à loja pelo código da loja. As vendas por loja vêm da BU, para os problemas poderem ser contados por 100 mil vendas.</p>');

    // 2. Who gives feedback
    var v = rows.filter(function (x) { return x.fonte === 'voc'; });
    function grupo(t, chaves, f) {
      var c = chaves.map(function (k) { return { k: k, n: v.filter(function (x) { return f(x) === k; }).length }; }), tot = Math.max(1, v.length);
      return '<div class="mt-perfil"><h3>' + t + '</h3><ul class="pr-mot">' + c.map(function (x) { return '<li><span class="l">' + esc(x.k) + '</span><span class="track"><span class="fill" style="width:' + (x.n / tot * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(x.n / tot * 100) + '%</b></li>'; }).join('') + '</ul></div>';
    }
    var g = rows.filter(function (x) { return x.fonte === 'google'; }), lingC = {};
    g.forEach(function (x) { lingC[x.lingua] = (lingC[x.lingua] || 0) + 1; });
    var lings = Object.keys(lingC).sort(function (p, q) { return lingC[q] - lingC[p]; });
    h += sec('perfil', 'Quem dá opinião', 'Só o survey VoC pergunta pelo cliente. O Google e as redes sociais mostram um nome público; as reclamações e os contactos têm dados pessoais que ficam no Jira e no STE.',
      '<div class="panel-body mt-perfis">' +
      grupo('Idade (VoC)', ['18–29', '30–44', '45–64', '65+'], function (x) { return x.perfil.idade; }) +
      grupo('Motivo da viagem (VoC)', ['Trabalho', 'Férias', 'Visita à família', 'Outro'], function (x) { return x.perfil.viagem; }) +
      grupo('Frequência de paragem (VoC)', ['Primeira vez', 'Algumas vezes por ano', 'Todos os meses', 'Todas as semanas'], function (x) { return x.perfil.freq; }) +
      '<div class="mt-perfil"><h3>Língua do texto (Google)</h3><ul class="pr-mot">' + lings.map(function (l) { return '<li><span class="l">' + LINGUA[l] + '</span><span class="track"><span class="fill" style="width:' + (lingC[l] / Math.max(1, g.length) * 100).toFixed(1) + '%"></span></span><b class="tnum">' + nf(lingC[l] / Math.max(1, g.length) * 100) + '%</b></li>'; }).join('') + '</ul></div>' +
      '</div><p class="mt-note">' + nf(v.length) + ' respostas ao survey e ' + nf(g.length) + ' avaliações Google neste período. O Google só dá o nome público do autor; a língua é lida no texto pela IA. Quem escreve uma avaliação não é uma amostra aleatória: os clientes insatisfeitos e os muito satisfeitos escrevem mais, e é por isso que o NPS do survey fica acima do saldo Google.</p>');

    // 3. Severity rules
    var com = rows.filter(temTexto), totC = Math.max(1, com.length);
    h += sec('regras', 'Regras de gravidade', 'Como num modelo de temas do Text iQ: a IA lê o tema, o motivo e alguns sinais no texto (segurança, dinheiro, fechado, avariado); depois, regras fixas, lidas de cima para baixo, dão o nível. Vale a primeira regra que se aplica.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl mt-regras"><thead><tr><th>Nível</th><th>Regra</th><th>Quando se aplica</th><th class="num">Comentários</th><th class="num">Peso</th></tr></thead><tbody>' +
      D.REGRAS.map(function (r) {
        var n = com.filter(function (x) { return x.regra === r.id; }).length;
        return '<tr><td>' + selo(r.nivel) + '</td><td><b>' + r.id + ' ' + esc(r.nome) + '</b></td><td class="mt-quando">' + esc(r.quando) + '</td><td class="num tnum"><button type="button" class="link" data-regra="' + r.nivel + '">' + nf(n) + '</button></td><td class="num tnum">' + nf(n / totC * 100) + '%</td></tr>';
      }).join('') + '</tbody></table></div><p class="mt-note">As gravidades 4 e 5 enviam um alerta ao gestor da loja por email e às Operações no Teams. As regras podem ser alteradas aqui sem treinar nada de novo; cada comentário guarda a regra que o classificou.</p>');

    // 4. Priority score
    var expl = {
      sev: ['Gravidade média dos comentários com problema (níveis 3 a 5)', 'Média de 4 ou mais'],
      inc: ['Comentários com problema por 100 mil vendas, face ao tema médio (Colibri) ou ao mesmo tema em toda a Colibri (loja)', 'O dobro da referência ou mais'],
      amp: ['Número de lojas com pelo menos um comentário com problema sobre o tema', 'Metade das lojas (18) ou mais'],
      ten: ['Variação face ao período anterior com a mesma duração, por venda', 'Subida de 50% ou mais'],
      con: ['Fontes que assinalam o tema: numa loja, qualquer comentário; em toda a Colibri, pelo menos a sua parte justa (1 em 12) dos problemas dessa fonte', 'As 5 fontes'],
    };
    var nomes = { sev: 'Gravidade', inc: 'Incidência', amp: 'Amplitude', ten: 'Tendência', con: 'Consistência' };
    function pesoDe(nv, k) { var w = PESOS[nv].filter(function (x) { return x[0] === k; })[0]; return w ? w[2] : '–'; }
    h += sec('score', 'Pontuação de prioridade', 'Cada tema recebe pontos de 0 a 100, a dois níveis: em toda a Colibri (tema) e em cada loja (tema × loja). Os pontos crescem em linha reta desde zero até ao valor que dá a pontuação máxima. Com o filtro Fonte só há uma fonte, por isso a consistência não conta e a pontuação é recalculada para 100.',
      '<div class="tbl-wrap"><table class="tbl mt-tbl"><thead><tr><th>Critério</th><th>O que mede</th><th>Pontuação máxima quando</th><th class="num">Colibri</th><th class="num">Loja</th></tr></thead><tbody>' +
      ['sev', 'inc', 'amp', 'ten', 'con'].map(function (k) {
        return '<tr><td><b>' + nomes[k] + '</b></td><td class="mt-quando">' + expl[k][0] + '</td><td>' + expl[k][1] + '</td><td class="num tnum">' + pesoDe('global', k) + '</td><td class="num tnum">' + pesoDe('local', k) + '</td></tr>';
      }).join('') + '<tr class="mt-total"><td><b>Total</b></td><td></td><td></td><td class="num tnum">100</td><td class="num tnum">100</td></tr></tbody></table></div>' +
      '<div class="panel-body mt-niveis"><p>' + nivelTag('act') + '<span>Pontuação de 70 ou mais. Tem um responsável e um plano esta semana.</span></p><p>' + nivelTag('watch') + '<span>45 a 69. Revisto na reunião semanal; passa a alta se subir.</span></p><p>' + nivelTag('ok') + '<span>Menos de 45. Sem ação; continua a ser medido.</span></p></div>' +
      '<p class="mt-note">Os números pequenos são puxados para a referência: juntam-se dois comentários de cada lado antes de comparar, para três comentários num mês calmo não parecerem uma crise. Um tema só entra no ranking de uma loja com três ou mais comentários com problema no período.</p>');

    // 5. Periods
    h += sec('periodos', 'Períodos', '',
      '<div class="panel-body"><dl class="rules mt-dl">' +
      '<dt>Último mês, 3, 6 ou 12 meses</dt><dd>Meses de calendário completos até novembro de 2026, comparados com o mesmo número de meses imediatamente antes.</dd>' +
      '<dt>Todo o histórico</dt><dd>O valor por defeito em todas as páginas: sem filtro de período, todo o histórico (dez 2023 a nov 2026), por isso os números não têm com que comparar. Escolha um período no topo para o restringir. Em Prioridades, a tendência compara então os últimos 3 meses com os 3 anteriores, para não perder esse critério.</dd>' +
      '<dt>Datas à escolha</dt><dd>Qualquer intervalo, ao dia, comparado com o mesmo número de dias imediatamente antes.</dd>' +
      '<dt>Gráficos ao longo do tempo</dt><dd>Mostram sempre pelo menos os últimos 12 meses, para haver histórico com que comparar. O período escolhido no topo é a parte a cor cheia. Cada ponto junta três meses de respostas, para um mês calmo não fazer oscilar a linha.</dd>' +
      '<dt>Por tema ou por tema e loja</dt><dd>Por tema ordena cada tema somando as 35 lojas, como as casas de banho em toda a Colibri. Por tema e loja ordena cada tema em cada loja, como as casas de banho em Aveiras Norte. O filtro Loja é outra coisa: escolhe que comentários entram.</dd>' +
      '<dt>Loja</dt><dd>Todas as páginas seguem a loja escolhida no topo. As prioridades de uma loja comparam a loja com o mesmo tema em toda a Colibri.</dd>' +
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
  var snap = null, snapLoja = null;
  function carregarScript(src) {
    return new Promise(function (res, rej) {
      if (window.PptxGenJS) return res();
      var sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc);
    });
  }
  function exportarPptx() {
    var daLoja = !!(snapLoja && document.querySelector('.store-card'));
    if (!daLoja && !snap) return;
    aCarregar('A preparar o PowerPoint');
    carregarScript('js/vendor/pptxgen.bundle.js')
      .then(daLoja ? construirPptxLoja : construirPptx)
      .then(function () { pronto(); toast('PowerPoint descarregado.'); },
        function (e) { pronto(); toast('Não foi possível criar o PowerPoint. Tente novamente.', 'erro'); if (window.console) console.error(e); });
  }
  function logoDataUrl() {
    try {
      var img = document.querySelector('.brand img'), c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0);
      return { data: c.toDataURL('image/png'), r: img.naturalHeight / img.naturalWidth };
    } catch (e) { return null; } // opened from disk: the browser blocks reading the image
  }
  // Shared look of every exported deck: colours, header, KPI tile, chart axes
  function kitPptx(titulo, sub) {
    var C = { ink: '1E1E1E', ink2: '484747', muted: '6E6D6B', line: 'E9E7E3', surf: 'F6F4F2', teal: '005555', good: '1B7A4B', bad: 'B3261E', nps: COR.nps.slice(1), google: COR.google.slice(1) };
    var F = 'Noto Sans';
    var pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
    pptx.author = 'Colibri VoC 360';
    pptx.title = titulo;
    var logo = logoDataUrl();
    var EIXOS = { fontFace: F, catAxisLabelColor: C.muted, valAxisLabelColor: C.muted, catAxisLabelFontSize: 10, valAxisLabelFontSize: 10, catAxisLineShow: false, valAxisLineShow: false,
      valGridLine: { color: 'E4E1DC', size: 0.5 }, catGridLine: { style: 'none' }, legendFontSize: 10, legendColor: C.ink2, legendFontFace: F };
    function deltaCor(d) { return d.cls === 'good' ? C.good : d.cls === 'bad' ? C.bad : C.muted; }
    function deltaTxt(d) { return d.txt === 'sem comparação' ? 'Sem comparação' : d.txt === 'sem variação' ? 'Sem variação' : d.txt.replace('↑ ', '+').replace('↓ ', '−'); }
    function cabecalho(sl, t, n) {
      sl.background = { color: 'FFFFFF' };
      sl.addText(t, { x: 0.6, y: 0.35, w: 9.5, h: 0.6, fontFace: F, fontSize: 24, bold: true, color: C.ink, margin: 0 });
      sl.addText(sub, { x: 0.6, y: 0.92, w: 9.5, h: 0.35, fontFace: F, fontSize: 13, color: C.muted, margin: 0 });
      if (logo) sl.addImage({ data: logo.data, x: 11.45, y: 0.4, w: 1.3, h: 1.3 * logo.r });
      sl.addText(String(n), { x: 12.2, y: 7.0, w: 0.6, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, align: 'right', margin: 0 });
    }
    function kpi(sl, x, titulo, valor, d, antes, w) {
      w = w || 2.9;
      sl.addShape(pptx.ShapeType.roundRect, { x: x, y: 1.55, w: w, h: 1.65, fill: { color: C.surf }, line: { color: C.surf }, rectRadius: 0.18 });
      sl.addText(titulo, { x: x + 0.22, y: 1.7, w: w - 0.4, h: 0.3, fontFace: F, fontSize: 13, color: C.ink2, margin: 0 });
      sl.addText([{ text: valor, options: { fontSize: 28, bold: true, color: C.ink } }].concat(d ? [{ text: '   ' + deltaTxt(d), options: { fontSize: 13, bold: true, color: deltaCor(d) } }] : []),
        { x: x + 0.22, y: 2.05, w: w - 0.4, h: 0.6, fontFace: F, margin: 0, valign: 'middle' });
      sl.addText(antes, { x: x + 0.22, y: 2.72, w: w - 0.4, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    }
    function capa(t1, t2, rodape) {
      var sl = pptx.addSlide(); sl.background = { color: 'FFFFFF' };
      if (logo) sl.addImage({ data: logo.data, x: 0.8, y: 0.8, w: 2.4, h: 2.4 * logo.r });
      sl.addText(t1, { x: 0.8, y: 2.6, w: 11.5, h: 0.9, fontFace: F, fontSize: 40, bold: true, color: C.ink, margin: 0 });
      sl.addText(t2, { x: 0.8, y: 3.5, w: 11.5, h: 0.9, fontFace: F, fontSize: 18, color: C.ink2, margin: 0, valign: 'top' });
      sl.addText(rodape, { x: 0.8, y: 6.6, w: 11.5, h: 0.35, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });
      sl.addShape(pptx.ShapeType.rect, { x: 0, y: 7.38, w: 13.33, h: 0.12, fill: { color: C.teal }, line: { color: C.teal } });
    }
    // Priority table, as on the Prioridades page
    function tabelaPrio(sl, lista, comLoja, y) {
      var hd = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
      var cab = [hd('#', 'right'), hd('Tema')].concat(comLoja ? [hd('Loja')] : []).concat([hd('Prioridade'), hd('Porquê')]);
      var corpo = lista.slice(0, 10).map(function (it, i) {
        return [{ text: String(i + 1), options: { align: 'right', color: C.muted } }, it.tema].concat(comLoja ? [it.area] : []).concat([
          { text: it.score + '  ' + NIVEIS[it.nivel], options: { bold: true, color: it.nivel === 'act' ? C.bad : it.nivel === 'watch' ? C.ink : C.muted } }, razoes(it, 3).join('; ')]);
      });
      if (!corpo.length) corpo = [[{ text: 'Nada para ordenar neste período.', options: { colspan: cab.length, color: C.muted } }]];
      sl.addTable([cab].concat(corpo), { x: 0.6, y: y || 1.6, w: 12.1, colW: comLoja ? [0.5, 2.5, 2.2, 1.6, 5.3] : [0.5, 3.1, 1.6, 6.9], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.42, valign: 'middle' });
    }
    return { pptx: pptx, C: C, F: F, logo: logo, EIXOS: EIXOS, cabecalho: cabecalho, kpi: kpi, capa: capa, tabelaPrio: tabelaPrio };
  }
  function tabelaFortes(K, sl, lista, nota) {
    var C = K.C, hd = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
    sl.addText(nota, { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: K.F, fontSize: 14, color: C.ink2, margin: 0 });
    var corpo = lista.map(function (x, i) { return [{ text: String(i + 1), options: { align: 'right', color: C.muted } }, { text: x.t, options: { bold: true } }, { text: nf(x.n), options: { align: 'right' } }, x.mot, { text: nf(x.quota) + '%', options: { align: 'right', bold: true, color: C.good } }]; });
    if (!corpo.length) corpo = [[{ text: 'Sem elogios com comentário neste período.', options: { colspan: 5, color: C.muted } }]];
    sl.addTable([[hd('#', 'right'), hd('Tema'), hd('Elogios', 'right'), hd('Mais citado'), hd('Positivos', 'right')]].concat(corpo),
      { x: 0.6, y: 2.0, w: 12.1, colW: [0.5, 3.6, 1.5, 4.9, 1.6], fontFace: K.F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.45, valign: 'middle' });
  }
  function construirPptx() {
    var S = snap, j = S.j;
    var sub = areaTxt() + ', ' + periodoTxt(j);
    var K = kitPptx('VoC 360: Visão geral', sub), pptx = K.pptx, C = K.C, F = K.F, logo = K.logo, EIXOS = K.EIXOS, cabecalho = K.cabecalho, kpi = K.kpi;
    function ant(v) { return S.semComp ? 'Todo o histórico' : v + ' ' + S.antTxt; }
    var n = 1;

    // 1. Cover
    K.capa('VoC 360', 'Visão geral: ' + sub, 'Avaliações Google, survey VoC, Jira, STE e redes sociais das 35 lojas Colibri. Exportado a ' + dataLonga({ m: 23, dia: HOJE.getDate() }));
    var sl;
    // 2. The four numbers, with the split by source shown under them on the page
    sl = pptx.addSlide(); cabecalho(sl, 'Números principais', ++n);
    // five numbers, as on the page: NPS, Google, CRM (Jira and STE), comments and replies
    var KW = 2.3, KX = function (i) { return 0.6 + i * (KW + 0.15); };
    kpi(sl, KX(0), 'NPS do survey VoC', sinal(S.n1.v), delta(S.n1.v, S.n0.v, true, 'abs'), ant(sinal(S.n0.v)), KW);
    kpi(sl, KX(1), 'Classificação Google', S.g1.rating == null ? '–' : nf(S.g1.rating, 1), delta(S.g1.rating, S.g0.rating, true, 'dec'), ant(S.g0.rating == null ? '–' : nf(S.g0.rating, 1)), KW);
    if (S.crm) kpi(sl, KX(2), 'CRM: Jira e STE', nf(S.crm.n1), delta(S.crm.n1, S.crm.n0, false, 'rel'), ant(nf(S.crm.n0)), KW);
    kpi(sl, KX(3), 'Comentários', nf(S.total), delta(S.total, S.totalP, null, 'rel'), ant(nf(S.totalP)), KW);
    kpi(sl, KX(4), 'Comentários respondidos', S.r1.taxa == null ? '–' : nf(S.r1.taxa) + '%', delta(S.r1.taxa, S.r0.taxa, true, 'pp'), ant(S.r0.taxa == null ? '–' : nf(S.r0.taxa) + '%'), KW);
    if (S.crm) sl.addText('CRM: Jira ' + nf(S.crm.fs[0].n) + ', STE ' + nf(S.crm.fs[1].n) + '; ' + nf(S.crm.rec) + ' reclamações e ' + nf(S.crm.esc) + ' pedidos de esclarecimento' + (S.crm.por == null ? '' : '; ' + nf(S.crm.por, 1) + ' por 10 mil vendas') + '.', { x: 0.6, y: 3.25, w: 12.1, h: 0.25, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    var hdK = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
    var TABK = { fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.4, valign: 'middle' };
    sl.addText('Comentários por fonte', { x: 0.6, y: 3.5, w: 5.8, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    sl.addTable([[hdK('Fonte'), hdK('Comentários', 'right')]].concat(S.porF.map(function (x) { return [FONTE[x.f].nome, { text: nf(x.n), options: { align: 'right', bold: true } }]; })),
      Object.assign({ x: 0.6, y: 3.9, w: 5.8, colW: [4, 1.8] }, TABK));
    sl.addText('Comentários respondidos por fonte', { x: 6.9, y: 3.5, w: 5.8, h: 0.3, fontFace: F, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    sl.addTable([[hdK('Fonte'), hdK('Respondidos', 'right')]].concat(S.respF.map(function (x) { return [FONTE[x.f].nome, { text: x.taxa == null ? '–' : nf(x.taxa) + '%', options: { align: 'right', bold: true } }]; })),
      Object.assign({ x: 6.9, y: 3.9, w: 5.8, colW: [4, 1.8] }, TABK));
    sl.addText(S.r1.tempo == null ? 'O survey não tem resposta pública e fica de fora.' : 'Primeira resposta em ' + nf(S.r1.tempo) + ' h, em média. O survey não tem resposta pública e fica de fora.', { x: 6.9, y: 6.1, w: 5.8, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });

    // 3. NPS × Google Reviews, in the view chosen on the page
    sl = pptx.addSlide(); cabecalho(sl, S.vista === 'temas' ? 'NPS × Google Reviews por tema' : 'NPS × Google Reviews', ++n);
    if (S.vista === 'temas') {
      var tc = S.temasConv || [];
      sl.addText('Promotores menos detratores, de −100 a 100. Temas ordenados pela distância entre as duas fontes, ' + periodoTxt(j) + '.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
      if (tc.length) sl.addChart(pptx.ChartType.bar, [{ name: 'NPS (VoC)', labels: tc.map(function (x) { return x.t.nome; }), values: tc.map(function (x) { return Math.round(x.a.v); }) },
        { name: 'Saldo Google', labels: tc.map(function (x) { return x.t.nome; }), values: tc.map(function (x) { return Math.round(x.b.v); }) }], Object.assign({}, EIXOS,
        { x: 0.6, y: 2.0, w: 12.1, h: 4.9, barDir: 'bar', barGrouping: 'clustered', chartColors: [C.nps, C.google], showValue: true, dataLabelFontSize: 9, dataLabelColor: C.ink2, showLegend: true, legendPos: 't',
          valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50, valAxisLabelFormatCode: '0', catAxisOrientation: 'maxMin', catAxisLabelPos: 'low', barGapWidthPct: 40 }));
      else sl.addText('Poucas respostas por tema para esta loja e período.', { x: 0.6, y: 2.1, w: 12, h: 0.4, fontFace: F, fontSize: 14, color: C.muted, margin: 0 });
    } else if (S.conv) {
      sl.addText('Promotores menos detratores, de −100 a 100' + (st.ov.tema ? ', tema ' + st.ov.tema : '') + ', média de 3 meses. No Google, 5★ contam como promotores e 1–3★ como detratores.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
      var lab = S.conv.meses.map(function (m) { return mesTxt(m); });
      sl.addChart(pptx.ChartType.line, [{ name: 'NPS (VoC)', labels: lab, values: S.conv.nps.slice() }, { name: 'Saldo Google', labels: lab, values: S.conv.net.slice() }], Object.assign({}, EIXOS,
        { displayBlanksAs: 'span', x: 0.6, y: 2.0, w: 12.1, h: 4.6, chartColors: [C.nps, C.google], lineSize: 2, lineDataSymbol: 'none', showLegend: true, legendPos: 't', valAxisLabelFormatCode: '0', valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50 }));
      var rd = $('ov-read') ? $('ov-read').textContent : '';
      if (rd) sl.addText(rd, { x: 0.6, y: 6.65, w: 12, h: 0.35, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    }

    // 4 and 5. Where to act (the scope chosen on the page first) and what customers praise
    function tabelaPrio(titulo, lista, comLoja) { sl = pptx.addSlide(); cabecalho(sl, titulo, ++n); K.tabelaPrio(sl, lista, comLoja); }
    var glob = function () { tabelaPrio('Onde atuar: por tema', prioridades('global', j), false); };
    var loc = function () { tabelaPrio(st.area ? 'Onde atuar: ' + st.area : 'Onde atuar: por tema e loja', prioridades('local', j, st.area || null), !st.area); };
    if (st.area) loc(); else if (st.ov.nivel === 'local') { loc(); glob(); } else { glob(); loc(); }
    sl = pptx.addSlide(); cabecalho(sl, 'O que os clientes elogiam', ++n);
    tabelaFortes(K, sl, S.fortes, 'Temas com mais comentários positivos' + (st.area ? ' em ' + st.area : '') + ', de todas as fontes.');

    // 6. Sentiment over time, exactly as drawn on the page (view, source and topic)
    sl = pptx.addSlide(); cabecalho(sl, 'Sentimento ao longo do tempo', ++n);
    var SS = S.sent;
    if (SS) {
      var lS = SS.meses.map(function (m) { return mesTxt(m); });
      var nomesS = SS.fontes ? SS.fontes.slice(1).map(function (f) { return f.nome === 'Redes sociais' ? 'redes sociais' : f.nome; }) : [];
      var filtrosS = 'todas as fontes' + (nomesS.length ? ', comparadas com ' + (nomesS.length > 1 ? nomesS.slice(0, -1).join(', ') + ' e ' + nomesS[nomesS.length - 1] : nomesS[0]) : '') + (st.ov.stema ? ', tema ' + st.ov.stema : '');
      sl.addText('Sentimento líquido (% de positivos menos % de negativos), ' + filtrosS + ', média de 3 meses. Quanto mais alto, melhor.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
      var serS = SS.fontes ? SS.fontes.map(function (f) { return { name: f.nome, labels: lS, values: f.v.slice() }; })
        : [{ name: 'Todas as fontes', labels: lS, values: SS.S.map(function (p) { return p.net; }) }];
      var corS = SS.fontes ? SS.fontes.map(function (f) { return f.cor.slice(1); }) : [COR.todas.slice(1)];
      var optS = Object.assign({}, EIXOS, { displayBlanksAs: 'span', x: 0.6, y: 2.0, w: 12.1, h: 4.6, lineSize: 2, lineDataSymbol: 'none', showLegend: !!SS.fontes, legendPos: 't', valAxisLabelFormatCode: '0', valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50 });
      sl.addChart(pptx.ChartType.line, serS, Object.assign(optS, { chartColors: corS }));
      var rs = $('sent-read') ? $('sent-read').textContent : '';
      if (rs) sl.addText(rs, { x: 0.6, y: 6.65, w: 12, h: 0.35, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    }

    // 7. Severity rules
    sl = pptx.addSlide(); cabecalho(sl, 'Como se define a gravidade', ++n);
    var hd2 = function (t) { return { text: t, options: { bold: true, color: C.muted, fill: { color: C.surf } } }; };
    sl.addTable([[hd2('Nível'), hd2('Regra'), hd2('Quando se aplica')]].concat(D.REGRAS.map(function (r) { return [{ text: r.nivel + ' ' + NIVEL_GRAV[r.nivel], options: { bold: true } }, r.id + ' ' + r.nome, r.quando]; })),
      { x: 0.6, y: 1.6, w: 12.1, colW: [1.6, 3.2, 7.3], fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, rowH: 0.5, valign: 'middle' });
    sl.addText('A primeira regra que se aplica dá o nível. As gravidades 4 e 5 enviam um alerta.', { x: 0.6, y: 6.6, w: 12, h: 0.3, fontFace: F, fontSize: 12, color: C.muted, margin: 0 });

    var nome = 'Colibri VoC 360 - Visao geral - ' + (st.area || 'Todas as lojas') + ' - ' + periodoTxt(j).replace(/[^\wÀ-ÿ\s–-]/g, '') + '.pptx';
    return pptx.writeFile({ fileName: nome });
  }

  // The store report: same look as the Overview deck, with what a store manager needs
  function construirPptxLoja() {
    var S = snapLoja, j = S.j, k = S.k, kp = S.kp, info = S.info, nome = S.nome;
    var sub = 'Colibri ' + nome + ', ' + periodoTxt(j);
    var K = kitPptx('VoC 360: ' + nome, sub), pptx = K.pptx, C = K.C, F = K.F, sl, n = 1;
    var semComp = semComparacao(j);
    function ant(v) { return semComp ? 'Todo o histórico' : v + ' no período anterior'; }
    function d(a, b, bom, tipo) { return semComp ? null : delta(a, b, bom, tipo); }
    var hd = function (t, al) { return { text: t, options: { bold: true, color: C.muted, align: al || 'left', fill: { color: C.surf } } }; };
    var TAB = { x: 0.6, w: 12.1, fontFace: F, fontSize: 12, color: C.ink, border: { type: 'solid', pt: 0.5, color: C.line }, valign: 'middle' };

    // 1. Cover
    K.capa(nome, 'Relatório da loja: ' + periodoTxt(j) + '\nÁrea de serviço de ' + info.area + ', ' + info.sentido.toLowerCase() + (S.pv ? ', em direção a ' + S.pv.destino : '') + '. Gestor: ' + info.gestor,
      'Avaliações Google, survey VoC, Jira, STE e redes sociais desta loja. Exportado a ' + dataLonga({ m: 23, dia: HOJE.getDate() }));

    // 2. Main numbers, star breakdown and how the store compares
    sl = pptx.addSlide(); K.cabecalho(sl, 'Números principais', ++n);
    var nps1 = npsDe(S.todasF), nps0 = npsDe(S.todasP);
    K.kpi(sl, 0.6, 'Classificação Google', k.rating == null ? '–' : nf(k.rating, 1), d(k.rating, kp.rating, true, 'dec'), ant(kp.rating == null ? '–' : nf(kp.rating, 1)));
    K.kpi(sl, 3.65, 'NPS do survey VoC', sinal(nps1.v), d(nps1.v, nps0.v, true, 'abs'), ant(sinal(nps0.v)));
    var r0 = respostas(S.todasP);
    K.kpi(sl, 6.7, 'Comentários respondidos', S.r360.taxa == null ? '–' : nf(S.r360.taxa) + '%', d(S.r360.taxa, r0.taxa, true, 'pp'), ant(r0.taxa == null ? '–' : nf(r0.taxa) + '%'));
    K.kpi(sl, 9.75, 'Por tratar', nf(S.pend.length), null, 'Comentários de todas as fontes');
    // Google stars and survey groups side by side, as on the page
    sl.addText('Avaliações Google por estrelas', { x: 0.6, y: 3.5, w: 3.3, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: C.ink, margin: 0 });
    sl.addChart(pptx.ChartType.bar, [{ name: 'Avaliações', labels: S.dist.map(function (x) { return x.n + '★'; }), values: S.dist.map(function (x) { return x.c; }) }], Object.assign({}, K.EIXOS,
      { x: 0.6, y: 3.85, w: 3.3, h: 2.9, barDir: 'bar', chartColors: ['E3A21A'], showValue: true, dataLabelFontSize: 10, dataLabelColor: C.ink2, showLegend: false, valAxisHidden: true, valGridLine: { style: 'none' }, catAxisOrientation: 'maxMin', barGapWidthPct: 60 }));
    sl.addText('Respostas ao survey (NPS)', { x: 4.1, y: 3.5, w: 3.1, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: C.ink, margin: 0 });
    sl.addChart(pptx.ChartType.bar, [{ name: 'Respostas', labels: S.distN.map(function (x) { return x.rot + ' ' + x.nome; }), values: S.distN.map(function (x) { return x.c; }) }], Object.assign({}, K.EIXOS,
      { x: 4.1, y: 3.85, w: 3.1, h: 2.9, barDir: 'bar', chartColors: ['00706B', 'BDB8B0', 'C9473F'], showValue: true, dataLabelFontSize: 10, dataLabelColor: C.ink2, showLegend: false, valAxisHidden: true, valGridLine: { style: 'none' }, catAxisOrientation: 'maxMin', barGapWidthPct: 60 }));
    var comp = [
      ['Posição na nota Google', k.rating == null ? '–' : '#' + S.rkG + ' de ' + D.AREAS.length + ' (média ' + nf(S.rTodas, 1) + (S.rVia == null ? '' : ', ' + info.via + ' ' + nf(S.rVia, 1)) + ')'],
      ['Posição no NPS', S.npsL.n < 10 ? '–' : '#' + S.rkN + ' de ' + D.AREAS.length + ' (rede ' + sinal(S.npsRede) + ')'],
      ['Posição no sentimento', '#' + S.rk + ' de ' + D.AREAS.length + (S.rkp && !semComp ? ' (era #' + S.rkp + ')' : '')],
      ['Avaliações Google', nf(k.nReviews) + ' no período'],
      ['Avaliações por 10 mil vendas', nf(S.part, 1)],
      ['Sentimento, todas as fontes', S.s360.v == null ? '–' : sinal(S.s360.v)],
      ['Opiniões, todas as fontes', nf(S.todasF.length)],
    ];
    sl.addTable(comp.map(function (r) { return [{ text: r[0], options: { color: C.muted } }, { text: r[1], options: { bold: true } }]; }), Object.assign({}, TAB, { x: 7.4, y: 3.85, w: 5.3, colW: [2.4, 2.9], rowH: 0.39, fontSize: 11.5, border: { type: 'none' } }));
    if (S.queda) sl.addText('Alerta de descida da classificação: os últimos 30 dias têm média ' + nf(S.queda.para, 1) + ', contra ' + nf(S.queda.de, 1) + ' nos 90 dias anteriores.', { x: 7.4, y: 6.75, w: 5.3, h: 0.4, fontFace: F, fontSize: 11, color: C.bad, margin: 0 });

    // 2b. NPS and Google rating over time at this store, two axes, as on the page
    sl = pptx.addSlide(); K.cabecalho(sl, 'NPS e nota Google', ++n);
    var labC = S.conv ? rotMeses(S.conv.meses) : [];
    function ln(nm, v, cor, extra) { return { type: pptx.ChartType.line, data: [{ name: nm, labels: labC, values: v.slice() }], options: Object.assign({ chartColors: [cor], lineSize: 2, lineDataSymbol: 'none' }, extra || {}) }; }
    var catM = { catAxisLabelFrequency: 2 };
    if (S.conv) {
      sl.addText('NPS de −100 a 100 no eixo da esquerda; nota média das avaliações Google, de 1 a 5★, no eixo da direita. Média de 3 meses.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 13, color: C.ink2, margin: 0 });
      var sec = { secondaryValAxis: true, secondaryCatAxis: true };
      sl.addChart([
        ln('NPS (VoC)', S.conv.nps, C.nps),
        ln('Nota Google', S.conv.est, C.google, sec)
      ], Object.assign({}, K.EIXOS, { displayBlanksAs: 'span', x: 0.6, y: 2.0, w: 12.1, h: 4.6, showLegend: true, legendPos: 't',
        valAxes: [
          { showValAxisTitle: false, valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50, valAxisLabelFormatCode: '0', valAxisLabelColor: C.nps, valGridLine: { color: 'E4E1DC', size: 0.5 } },
          { showValAxisTitle: false, valAxisMinVal: 1, valAxisMaxVal: 5, valAxisMajorUnit: 1, valAxisLabelFormatCode: '0"★"', valAxisLabelColor: 'A35F00', valGridLine: { style: 'none' } }
        ],
        catAxes: [Object.assign({ catAxisTitle: '' }, catM), { catAxisHidden: true }] }));
      var rdL = $('loja-conv-read') ? $('loja-conv-read').textContent : '';
      if (rdL) sl.addText(rdL, { x: 0.6, y: 6.65, w: 12, h: 0.35, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });
    } else sl.addText('Poucas respostas nesta loja para desenhar a evolução.', { x: 0.6, y: 1.8, w: 12, h: 0.4, fontFace: F, fontSize: 14, color: C.muted, margin: 0 });

    // 2c. The store against the network: NPS and Google rating, one chart each, network dashed, as on the page
    if (S.conv) {
      sl = pptx.addSlide(); K.cabecalho(sl, 'NPS e nota Google face à rede', ++n);
      sl.addText('Esta loja e o total da rede (' + D.AREAS.length + ' lojas), a tracejado. Média de 3 meses.', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 13, color: C.ink2, margin: 0 });
      [['NPS face à rede', S.conv.nps, S.conv.npsR, C.nps, { valAxisMinVal: -100, valAxisMaxVal: 100, valAxisMajorUnit: 50, valAxisLabelFormatCode: '0' }, 'NPS (VoC)', 2.0],
       ['Nota Google face à rede', S.conv.est, S.conv.estR, C.google, { valAxisMinVal: 1, valAxisMaxVal: 5, valAxisMajorUnit: 1, valAxisLabelFormatCode: '0"★"' }, 'Nota Google', 4.55]].forEach(function (g) {
        sl.addText(g[0], { x: 0.6, y: g[6], w: 12, h: 0.3, fontFace: F, fontSize: 13, bold: true, color: C.ink, margin: 0 });
        if (!g[1].some(function (v) { return v != null; })) { sl.addText('Poucas respostas nesta loja.', { x: 0.6, y: g[6] + 0.45, w: 12, h: 0.4, fontFace: F, fontSize: 12, color: C.muted, margin: 0 }); return; }
        sl.addChart([
          ln(g[5], g[1], g[3]),
          ln('Rede', g[2], '8F8D8A', { lineSize: 1.5, lineDash: 'dash' })
        ], Object.assign({}, K.EIXOS, g[4], catM, { displayBlanksAs: 'span', x: 0.6, y: g[6] + 0.3, w: 12.1, h: 2.2, showLegend: true, legendPos: 'r', valGridLine: { color: 'E4E1DC', size: 0.5 } }));
      });
    }

    // 3. Where to act at this store (same source filter as on the page)
    sl = pptx.addSlide(); K.cabecalho(sl, 'Onde atuar nesta loja' + (S.pfonte ? ', só ' + FONTE[S.pfonte].nome : ''), ++n);
    K.tabelaPrio(sl, S.prio, false);

    // 3b. What customers praise at this store
    sl = pptx.addSlide(); K.cabecalho(sl, 'O que os clientes elogiam nesta loja', ++n);
    tabelaFortes(K, sl, S.fortes, 'Temas com mais comentários positivos, ' + (S.efonte ? 'de ' + FONTE[S.efonte].nome : 'de todas as fontes') + ', ' + periodoTxt(j) + '.');

    // 4. Negatives by topic against the network average: Google 1–2 stars or survey detractors, as on the page
    sl = pptx.addSlide(); K.cabecalho(sl, S.tNps ? 'Detratores do NPS por tema' : 'Avaliações de 1–2 estrelas por tema', ++n);
    if (S.temas.length) {
      sl.addChart(pptx.ChartType.bar, [{ name: nome, labels: S.temas.map(function (x) { return x.t.nome; }), values: S.temas.map(function (x) { return x.n; }) },
        { name: 'Média das ' + D.AREAS.length + ' lojas', labels: S.temas.map(function (x) { return x.t.nome; }), values: S.temas.map(function (x) { return +x.avg.toFixed(1); }) }], Object.assign({}, K.EIXOS,
        { x: 0.6, y: 1.6, w: 12.1, h: 5.3, barDir: 'bar', barGrouping: 'clustered', chartColors: [C.teal, 'B9B6B1'], showValue: true, dataLabelFontSize: 10, dataLabelColor: C.ink2, showLegend: true, legendPos: 't', valAxisHidden: true, valGridLine: { style: 'none' }, catAxisOrientation: 'maxMin', barGapWidthPct: 50 }));
    } else sl.addText(S.tNps ? 'Sem detratores neste período.' : 'Sem avaliações de 1–2 estrelas neste período.', { x: 0.6, y: 1.8, w: 12, h: 0.4, fontFace: F, fontSize: 14, color: C.muted, margin: 0 });

    // 5. Low ratings per month against the network average
    sl = pptx.addSlide(); K.cabecalho(sl, 'Avaliações de 1–2 estrelas por mês', ++n);
    var meses = meses12(), lab = meses.map(function (m) { return mesTxt(m); });
    var sA = meses.map(function (m) { return D.MENCOES.filter(function (x) { return x.m === m && isNeg(x) && x.area === nome; }).length; });
    var sM = meses.map(function (m) { return +(D.MENCOES.filter(function (x) { return x.m === m && isNeg(x); }).length / D.AREAS.length).toFixed(1); });
    sl.addText('Últimos 12 meses, em comparação com a média das lojas', { x: 0.6, y: 1.5, w: 12, h: 0.35, fontFace: F, fontSize: 14, color: C.ink2, margin: 0 });
    sl.addChart(pptx.ChartType.line, [{ name: nome, labels: lab, values: sA }, { name: 'Média das ' + D.AREAS.length + ' lojas', labels: lab, values: sM }], Object.assign({}, K.EIXOS,
      { x: 0.6, y: 2.0, w: 12.1, h: 4.9, chartColors: [C.teal, '9A9895'], lineSize: 2, lineDataSymbol: 'circle', lineDataSymbolSize: 6, showLegend: true, legendPos: 't', valAxisLabelFormatCode: '0', valAxisMinVal: 0 }));

    // 6. Comments still to handle, most severe first
    sl = pptx.addSlide(); K.cabecalho(sl, 'Comentários por tratar', ++n);
    var linhasP = S.pend.slice(0, 10).map(function (x) {
      return [{ text: x.grav + ' ' + NIVEL_GRAV[x.grav], options: { bold: x.grav >= 4, color: x.grav >= 4 ? C.bad : C.ink } }, x.texto, FONTE[x.fonte].curto, x.tema, (function (dd) { return dd.getDate() + ' ' + MES[dd.getMonth()] + ' ' + dd.getFullYear(); })(dataDe(x))];
    });
    if (!linhasP.length) linhasP = [[{ text: 'Todos os comentários desta loja estão respondidos ou fechados.', options: { colspan: 5, color: C.muted } }]];
    sl.addTable([[hd('Gravidade'), hd('Comentário'), hd('Fonte'), hd('Tema'), hd('Data')]].concat(linhasP), Object.assign({}, TAB, { y: 1.6, colW: [1.3, 5.6, 1.6, 1.8, 1.8], fontSize: 11, rowH: 0.42 }));
    if (S.pend.length > 10) sl.addText('Mais ' + (S.pend.length - 10) + ' por tratar na página Comentários do VoC 360.', { x: 0.6, y: 6.75, w: 12, h: 0.3, fontFace: F, fontSize: 11, color: C.muted, margin: 0 });

    // 6b. Recent Google reviews
    sl = pptx.addSlide(); K.cabecalho(sl, 'Avaliações recentes', ++n);
    var linhasR = S.rec.map(function (x) { return [{ text: '★'.repeat(x.estrelas) + '☆'.repeat(5 - x.estrelas), options: { color: 'E3A21A' } }, x.texto, x.autor, x.tema, (function (dd) { return dd.getDate() + ' ' + MES[dd.getMonth()] + ' ' + dd.getFullYear(); })(dataDe(x))]; });
    if (!linhasR.length) linhasR = [[{ text: 'Sem avaliações neste período.', options: { colspan: 5, color: C.muted } }]];
    sl.addTable([[hd('Nota'), hd('Avaliação'), hd('Autor'), hd('Tema'), hd('Data')]].concat(linhasR), Object.assign({}, TAB, { y: 1.6, colW: [1.3, 5.9, 1.4, 1.8, 1.7], fontSize: 11, rowH: 0.42 }));

    // 7. Where the feedback comes from
    sl = pptx.addSlide(); K.cabecalho(sl, 'Opiniões por fonte', ++n);
    sl.addTable([[hd('Fonte'), hd('Opiniões', 'right'), hd('Medida')]].concat(S.porF.map(function (x) { return [FONTE[x.f].nome, { text: nf(x.n), options: { align: 'right', bold: true } }, x.m || '–']; })),
      Object.assign({}, TAB, { y: 1.6, w: 8, colW: [3.6, 1.6, 2.8], rowH: 0.5 }));

    var ficheiro = 'Colibri VoC 360 - ' + nome + ' - ' + periodoTxt(j).replace(/[^\wÀ-ÿ\s–-]/g, '') + '.pptx';
    return pptx.writeFile({ fileName: ficheiro });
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
  var NAO_FILTRO = { 'dr-estado': 1, 'f-agrupar': 1, 'a-ordem': 1, 'pf-pordem': 1, 'ov-ordem': 1 };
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
          '<div class="dd-opts" role="listbox" id="' + id + '-l" aria-label="' + esc(nome) + '">' + opcoesHtml + '</div><p class="dd-none" hidden>Nenhuma loja encontrada</p>';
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
        limpar.setAttribute('aria-label', 'Limpar ' + (nome || 'filtro').toLowerCase());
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
  // Atualização dos dados: popover com o estado de cada fonte.
  (function () {
    var btn = $('sync-btn'), pop = $('sync-pop');
    if (!btn) return;
    function fechar(foco) { if (pop.hidden) return; pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (foco) btn.focus(); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (pop.hidden) { pop.hidden = false; btn.setAttribute('aria-expanded', 'true'); } else fechar(); });
    document.addEventListener('click', function (e) { if (!$('sync').contains(e.target)) fechar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { e.stopPropagation(); fechar(true); } }, true);
  })();
  window.addEventListener('hashchange', render);
  desenharEquipa();
  render();

  // Carregamento real: sai quando o primeiro ecrã está desenhado e os tipos de letra e imagens chegaram.
  // For other waits (e.g. reading files): aCarregar('Reading files') ... pronto().
  function aCarregar(txt) {
    var l = $('loader');
    $('loader-txt').textContent = txt || 'A carregar';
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
