/* Gemeinsame Hilfen: Speicher, Header (BKS-Logo + SLG), Namen, XP */
(function () {
  var KEY = 'bks-lernlandschaft-v1';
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
      var brand = h('a', { class: 'brand', href: 'index.html', title: 'Zur Übersicht' }, img, h('span', { class: 'slg', title: 'SLG' }, 'SLG'));
      img.onerror = function () {
        var fb = h('span', { class: 'fallback' }, 'BKS');
        img.replaceWith(fb);
      };
      var xp = h('span', { class: 'chip xp', id: 'xpchip' }, String(LL.xp()));
      var nm = h('span', { class: 'chip', id: 'namechip' }, LL.name() || 'Gast');
      var bar = h('div', { class: 'topbar' }, brand, h('span', { class: 'title' }, opts.title || ''), h('span', { class: 'spacer' }), nm, xp);
      document.body.prepend(bar);
      document.addEventListener('ll-change', function () {
        xp.textContent = String(LL.xp());
        nm.textContent = LL.name() || 'Gast';
      });
    }
  };
  window.LL = LL;
})();
