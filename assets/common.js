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

  var LL = {
    h: h,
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
      var xp = h('span', { class: 'chip xp', id: 'xpchip' }, String(LL.xp()));
      var nm = h('span', { class: 'chip', id: 'namechip' }, LL.name() || 'Gast');
      var lkChip = LK ? h('button', { class: 'chip lk', type: 'button', onclick: LL.lkLogout, title: 'Lehrkraft-Ansicht beenden' }, '🔑 Lehrkraft-Ansicht · beenden') : null;
      var bar = h('div', { class: 'topbar' }, brand, h('span', { class: 'title' }, opts.title || ''), h('span', { class: 'spacer' }), lkChip, nm, xp);
      document.body.prepend(bar);
      document.addEventListener('ll-change', function () {
        xp.textContent = String(LL.xp());
        nm.textContent = LL.name() || 'Gast';
      });
    }
  };
  window.LL = LL;
})();
