/* Gemeinsame Hilfen: Speicher, Header (BKS-Logo + SLG), Namen, XP */
(function () {
  var BASE_KEY = 'bks-lernlandschaft-v1';
  /* Lehrkraft-Code: nur ein Gelegenheitsschutz. Der Code steht nicht im Klartext hier, ist aber im öffentlichen Quelltext nicht wirklich geheim. */
  var LK_HASH = '28j90dkamm';
  function hash(s) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, ch; i < s.length; i++) { ch = s.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  var LK = false;
  try {
    var qp = new URLSearchParams(location.search).get('lk');
    if (qp && hash(qp) === LK_HASH) sessionStorage.setItem('bks-lk', '1');
    LK = sessionStorage.getItem('bks-lk') === '1';
  } catch (e) { LK = false; }
  /* Die Lehrkraft-Ansicht nutzt einen eigenen Speicher, damit Schüler-Fortschritt nicht vermischt wird */
  var KEY = LK ? BASE_KEY + '-lk' : BASE_KEY;
  var mem = null;
  function load() {
    try { var s = localStorage.getItem(KEY); return s ? JSON.parse(s) : {}; } catch (e) { return mem || {}; }
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { mem = S; } }

  function h(tag, props) {
    var el = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') el[k] = v;
      else if (k === 'html') el.innerHTML = v;
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      if (Array.isArray(c)) c.forEach(function (x) { if (x != null) el.append(x.nodeType ? x : document.createTextNode(x)); });
      else el.append(c.nodeType ? c : document.createTextNode(c));
    }
    return el;
  }

  /* Schlichtes Linien-Icon-Set (24×24, Strichfarbe = Textfarbe) */
  var IC = {
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><path d="M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z"/>',
    book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/><path d="M8 7h7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    spark: '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M18.5 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-3 5 3-1.5-7.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l2.5 2.5M18.5 4.5 21 7"/>',
    star: '<path fill="currentColor" stroke="none" d="M12 2.8l2.8 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.1l-5.7 3 1.2-6.3L2.9 9.4l6.3-.8z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    note: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15H4V4h11v1"/>',
    pin: '<path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
    ladder: '<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  function icon(name, size) {
    var s = h('span', { class: 'icon', 'aria-hidden': 'true' });
    s.innerHTML = '<svg viewBox="0 0 24 24" width="' + (size || 18) + '" height="' + (size || 18) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (IC[name] || IC.check) + '</svg>';
    return s;
  }

  var LL = {
    h: h,
    icon: icon,
    /* Medaille als Grafik: r = Anteil der Punkte (0–1) oder null */
    medal: function (r, size) {
      var cls = r == null ? 'none' : r >= 0.85 ? 'gold' : r >= 0.65 ? 'silver' : 'bronze';
      var m = h('span', { class: 'medal ' + cls, title: { gold: 'Gold', silver: 'Silber', bronze: 'Bronze', none: 'geschafft' }[cls] });
      if (size) { m.style.width = m.style.height = size + 'px'; }
      m.append(icon(r == null ? 'check' : 'star', size ? Math.round(size * 0.5) : 14));
      return m;
    },
    /* Kopfbereich mit Icon und dezenter Deko */
    hero: function (iconName, title, sub) {
      return h('div', { class: 'card accent hero' }, h('div', { class: 'hero-ico' }, icon(iconName, 26)),
        h('div', {}, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null));
    },
    /* waagerechte Schrittleiste */
    steps: function (items) {
      return h('ol', { class: 'stepper' }, items.map(function (s, i) { return h('li', {}, h('span', { class: 'sn' }, String(i + 1)), h('div', {}, h('strong', {}, s[0]), h('div', { class: 'small muted' }, s[1]))); }));
    },
    certPending: function (missing, what) {
      return h('div', {}, LL.hero('award', 'Finisher-Certificate', 'Das Zertifikat erscheint, sobald du die ' + what + ' abgeschlossen hast.'),
        h('div', { class: 'card' }, h('h3', {}, 'Noch offen'), h('ul', { class: 'plain' }, missing.map(function (m) { return h('li', {}, h('span', { class: 'medal none open' }), ' ', m); }))));
    },
    lk: LK,
    lkLogin: function () {
      var c = window.prompt('Code für die Lehrkraft-Ansicht:');
      if (c == null) return;
      if (hash(c.trim()) === LK_HASH) { try { sessionStorage.setItem('bks-lk', '1'); } catch (e) {} location.href = location.pathname; }
      else LL.toast('Code nicht korrekt');
    },
    lkLogout: function () { try { sessionStorage.removeItem('bks-lk'); } catch (e) {} location.href = location.pathname; },
    resetStudent: function () { try { localStorage.removeItem(BASE_KEY); } catch (e) {} },
    get: function (path, def) {
      var o = S, p = path.split('.');
      for (var i = 0; i < p.length; i++) { if (o == null || typeof o !== 'object') return def; o = o[p[i]]; }
      return o === undefined ? def : o;
    },
    set: function (path, val) {
      var o = S, p = path.split('.');
      for (var i = 0; i < p.length - 1; i++) { if (typeof o[p[i]] !== 'object' || o[p[i]] === null) o[p[i]] = {}; o = o[p[i]]; }
      o[p[p.length - 1]] = val; save();
      document.dispatchEvent(new CustomEvent('ll-change', { detail: path }));
    },
    xp: function () { return LL.get('xp', 0); },
    addXp: function (n) {
      if (!n) return;
      LL.set('xp', LL.xp() + n);
      LL.toast('+' + n + ' XP');
    },
    name: function () { return LL.get('name', ''); },
    toast: function (msg) {
      var t = h('div', { class: 'toast' }, msg);
      document.body.append(t);
      setTimeout(function () { t.remove(); }, 1400);
    },
    shuffle: function (a) {
      var r = a.slice();
      for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
      return r;
    },
    /* Header mit BKS-Logo und dezentem Kürzel SLG */
    header: function (opts) {
      opts = opts || {};
      var img = h('img', { src: 'bks-logo.png', alt: 'BKS' });
      var slg = h('span', { class: 'slg', title: LK ? 'SLG' : '' }, 'SLG');
      if (!LK) slg.addEventListener('click', function (e) { if (e.detail >= 3) { e.preventDefault(); LL.lkLogin(); } });
      var brand = h('div', { class: 'brand' }, h('a', { href: 'index.html', title: 'Zur Übersicht', style: 'display:flex;align-items:center' }, img), slg);
      img.onerror = function () {
        var fb = h('span', { class: 'fallback' }, 'BKS');
        img.replaceWith(fb);
      };
      var xpNum = h('span', {}, String(LL.xp()));
      var xp = h('span', { class: 'chip xp', id: 'xpchip', title: 'Erfahrungspunkte' }, icon('star', 14), xpNum, ' XP');
      var nm = h('span', { class: 'chip', id: 'namechip' }, LL.name() || 'Gast');
      var lkChip = LK ? h('button', { class: 'chip lk', type: 'button', onclick: LL.lkLogout, title: 'Lehrkraft-Ansicht beenden' }, icon('key', 14), ' Lehrkraft-Ansicht · beenden') : null;
      var bar = h('div', { class: 'topbar' }, brand, h('span', { class: 'title' }, opts.title || ''), h('span', { class: 'spacer' }), lkChip, nm, xp);
      document.body.prepend(bar);
      document.addEventListener('ll-change', function () {
        xpNum.textContent = String(LL.xp());
        nm.textContent = LL.name() || 'Gast';
      });
    }
  };
  window.LL = LL;
})();
