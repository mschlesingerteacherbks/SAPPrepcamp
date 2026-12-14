/* Gemeinsame Aufgabentypen für alle Prüfungsfelder */
(function () {
  var h = LL.h;

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[%$€£\s\-–]/g, '').replace(/us(?=\d)/, '').replace(/,/g, '.')
      .replace(/[.!;:]+$/, '').replace(/(\d)(days?|million|billion|percent|percentage|dollars?|usd|euros?|pounds?)$/, '$1');
  }
  function words(s) { return String(s || '').trim().split(/\s+/).filter(Boolean).length; }
  function toks(s) { return String(s || '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, ' ').trim().split(' ').filter(Boolean); }
  /* Anteil der 3-Wort-Folgen der Antwort, die wörtlich im Text stehen */
  function copied(ans, src) {
    var a = toks(ans), s = toks(src); if (a.length < 6) return 0;
    var set = {}, i, hit = 0, n = 0;
    for (i = 0; i + 2 < s.length; i++) set[s[i] + ' ' + s[i + 1] + ' ' + s[i + 2]] = 1;
    for (i = 0; i + 2 < a.length; i++) { n++; if (set[a[i] + ' ' + a[i + 1] + ' ' + a[i + 2]]) hit++; }
    return n ? hit / n : 0;
  }
  function qhead(i, text) { return h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(i + 1)), text); }

  function mc(it, i, ctx) {
    var tries = 0, fin = false, sel = -1;
    var fb = h('div', { class: 'fb' });
    var chk = h('button', { class: 'btn small', type: 'button', disabled: true }, 'Prüfen');
    var opts = it.options.map(function (o, j) {
      return h('button', { class: 'opt', type: 'button', onclick: function () {
        if (fin || opts[j].disabled) return;
        sel = j; opts.forEach(function (b, k) { b.classList.toggle('sel', k === j); }); chk.disabled = false;
      } }, o);
    });
    chk.onclick = function () {
      if (fin || sel < 0) return;
      if (sel === it.answer) {
        fin = true; opts[sel].classList.remove('sel'); opts[sel].classList.add('ok');
        opts.forEach(function (b) { b.disabled = true; });
        fb.className = 'fb ok'; fb.textContent = '✔ ' + it.explain; chk.remove();
        ctx.xp(tries === 0 ? 10 : 5); ctx.done({});
      } else {
        tries++; opts[sel].classList.remove('sel'); opts[sel].classList.add('bad'); opts[sel].disabled = true;
        sel = -1; chk.disabled = true;
        fb.className = 'fb bad'; fb.textContent = 'Nicht ganz. Tipp: ' + it.hint;
        if (tries >= 2) {
          var rest = []; opts.forEach(function (b, k) { if (k !== it.answer && !b.disabled) rest.push(k); });
          if (rest.length > 1) { opts[rest[0]].disabled = true; opts[rest[0]].classList.add('out'); fb.textContent += ' Eine falsche Option wurde ausgeblendet.'; }
        }
      }
    };
    return h('div', {}, qhead(i, it.q), opts, h('div', { class: 'row' }, chk), fb);
  }

  function gap(it, i, ctx) {
    var tries = 0, fin = false, inputs = [], fb = h('div', { class: 'fb' });
    var parts = it.q.split(/\{\{(\d+)\}\}/);
    var line = h('div', { class: 'gaptext' }, h('span', { class: 'qnum' }, String(i + 1)));
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    parts.forEach(function (p, k) {
      if (k % 2 === 0) line.append(p);
      else {
        var inp = h('input', { type: 'text', class: 'gap', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Lücke ' + (+p + 1) });
        inp.onkeydown = function (e) { if (e.key === 'Enter') chk.click(); };
        inputs[+p] = inp; line.append(inp);
      }
    });
    var reveal = null;
    var row = h('div', { class: 'row' }, chk);
    function finish(assisted) {
      fin = true; chk.remove(); if (reveal) reveal.remove();
      fb.className = 'fb ok'; fb.textContent = assisted ? 'Die Lösung wurde angezeigt. Such die Stelle noch einmal, damit du sie wiedererkennst.' : '✔ Richtig!';
      ctx.xp(assisted ? 0 : (tries === 0 ? 10 : 5)); ctx.done({});
    }
    chk.onclick = function () {
      if (fin) return;
      var allOk = true;
      inputs.forEach(function (inp, k) {
        if (inp.classList.contains('ok')) return;
        var ok = it.fields[k].indexOf(norm(inp.value)) >= 0;
        inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok && inp.value.trim() !== '');
        if (ok) inp.disabled = true; else allOk = false;
      });
      if (allOk) { finish(false); return; }
      tries++;
      fb.className = 'fb bad'; fb.textContent = 'Noch nicht alles richtig. Grüne Felder sind korrekt.';
      if (tries >= 2) fb.textContent += ' Tipp: ' + it.hint;
      if (tries >= 3) inputs.forEach(function (inp, k) { if (!inp.disabled) inp.placeholder = it.fields[k][0].charAt(0) + ' …'; });
      if (tries >= 5 && !reveal) {
        reveal = h('button', { class: 'btn ghost small', type: 'button', onclick: function () {
          inputs.forEach(function (inp, k) { inp.value = it.fields[k][0]; inp.classList.remove('bad'); inp.classList.add('ok'); inp.disabled = true; });
          finish(true);
        } }, 'Lösung anzeigen (ohne XP)');
        row.append(reveal);
      }
    };
    return h('div', {}, line, row, fb);
  }

  function select(it, i, ctx) {
    var tries = 0, fin = false, sels = [], fb = h('div', { class: 'fb' });
    var rows = it.rows.map(function (r) {
      var s = h('select', {}, h('option', { value: '' }, '– wählen –'), r[1].map(function (o, j) { return h('option', { value: String(j) }, o); }));
      sels.push(s);
      return h('div', { class: 'row', style: 'margin:6px 0' }, h('strong', {}, r[0]), s);
    });
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    chk.onclick = function () {
      if (fin) return; var all = true;
      sels.forEach(function (s, k) {
        var ok = s.value !== '' && +s.value === it.rows[k][2];
        s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok && s.value !== ''); if (!ok) all = false; else s.disabled = true;
      });
      if (all) { fin = true; chk.remove(); fb.className = 'fb ok'; fb.textContent = '✔ Richtig!'; ctx.xp(tries === 0 ? 10 : 5); ctx.done({}); }
      else { tries++; fb.className = 'fb bad'; fb.textContent = 'Noch nicht ganz.' + (tries >= 2 ? ' Tipp: ' + it.hint : ''); }
    };
    return h('div', {}, qhead(i, it.q), rows, h('div', { class: 'row' }, chk), fb);
  }

  function order(it, i, ctx) {
    var tries = 0, fin = false, fb = h('div', { class: 'fb' });
    var ident = it.items.map(function (t, k) { return k; });
    var arr = LL.shuffle(ident);
    while (arr.join() === ident.join()) arr = LL.shuffle(arr);
    var ul = h('ol', { class: 'order' });
    function draw(mark) {
      ul.innerHTML = '';
      arr.forEach(function (idx, pos) {
        ul.append(h('li', { class: mark ? (idx === pos ? 'ok' : 'bad') : '' },
          h('button', { class: 'mv', type: 'button', 'aria-label': 'nach oben', onclick: function () { if (fin || pos === 0) return; var t = arr[pos - 1]; arr[pos - 1] = arr[pos]; arr[pos] = t; draw(false); } }, '▲'),
          h('button', { class: 'mv', type: 'button', 'aria-label': 'nach unten', onclick: function () { if (fin || pos === arr.length - 1) return; var t = arr[pos + 1]; arr[pos + 1] = arr[pos]; arr[pos] = t; draw(false); } }, '▼'),
          h('span', {}, (pos + 1) + '. ' + it.items[idx])));
      });
    }
    draw(false);
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    chk.onclick = function () {
      if (fin) return;
      var ok = arr.every(function (idx, pos) { return idx === pos; });
      if (ok) { fin = true; draw(true); chk.remove(); fb.className = 'fb ok'; fb.textContent = '✔ Richtig!'; ctx.xp(tries === 0 ? 10 : 5); ctx.done({}); }
      else { tries++; fb.className = 'fb bad'; fb.textContent = 'Noch nicht die richtige Reihenfolge.' + (tries >= 2 ? ' Tipp: ' + it.hint : ''); if (tries >= 2) draw(true); }
    };
    return h('div', {}, qhead(i, it.q), ul, h('div', { class: 'row' }, chk), fb);
  }

  /* True / False mit Belegzeile (it.lines wird vom Feld gesetzt) */
  function tf(it, i, ctx) {
    var tries = 0, fin = false, val = null, fb = h('div', { class: 'fb' });
    var bT = h('button', { class: 'chipbtn', type: 'button' }, 'True');
    var bF = h('button', { class: 'chipbtn', type: 'button' }, 'False');
    var line = h('input', { type: 'text', class: 'gap', style: 'width:5em', inputmode: 'numeric', placeholder: 'Zeile', 'aria-label': 'Zeile' });
    function pick(v) { if (fin) return; val = v; bT.classList.toggle('sel', v === true); bF.classList.toggle('sel', v === false); bT.classList.remove('bad'); bF.classList.remove('bad'); }
    bT.onclick = function () { pick(true); }; bF.onclick = function () { pick(false); };
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    var row = h('div', { class: 'row' }, bT, bF, h('span', { class: 'small muted' }, 'Beleg: Zeile'), line, chk);
    var reveal = null;
    function finish(assisted) {
      fin = true; chk.remove(); if (reveal) reveal.remove(); line.disabled = true;
      (it.answer ? bT : bF).classList.add('ok'); line.classList.add('ok');
      fb.className = 'fb ok'; fb.textContent = (assisted ? 'Lösung: ' : '✔ ') + (it.answer ? 'True' : 'False') + ' – Zeile ' + it.lines.join(' / ') + '. ' + (it.explain || '');
      ctx.xp(assisted ? 0 : (tries === 0 ? 10 : 5)); ctx.done({});
    }
    chk.onclick = function () {
      if (fin) return;
      if (val === null) { fb.className = 'fb info'; fb.textContent = 'Wähle zuerst True oder False.'; return; }
      var ln = parseInt(line.value, 10), okV = val === it.answer, okL = it.lines.indexOf(ln) >= 0;
      if (okV && okL) { finish(false); return; }
      tries++;
      if (!okV) { (val ? bT : bF).classList.add('bad'); fb.className = 'fb bad'; fb.textContent = 'Die Aussage stimmt so nicht mit dem Text überein. Lies die Stelle noch einmal genau.'; }
      else { line.classList.add('bad'); fb.className = 'fb bad'; fb.textContent = 'True/False stimmt! Aber die Zeile passt noch nicht. Gib die Zeile an, in der die Information steht.'; }
      if (tries >= 2) fb.textContent += ' Tipp: ' + it.hint;
      if (tries >= 3) { var a = Math.max(1, it.lines[0] - 3); fb.textContent += ' Die Stelle steht zwischen Zeile ' + a + ' und ' + (it.lines[it.lines.length - 1] + 3) + '.'; }
      if (tries >= 5 && !reveal) { reveal = h('button', { class: 'btn ghost small', type: 'button', onclick: function () { line.value = it.lines[0]; finish(true); } }, 'Lösung anzeigen (ohne XP)'); row.append(reveal); }
    };
    line.oninput = function () { line.classList.remove('bad'); };
    line.onkeydown = function (e) { if (e.key === 'Enter') chk.click(); };
    return h('div', {}, qhead(i, it.q), row, fb);
  }

  /* offene Antwort (Englisch, Selbstcheck) und SAP (Deutsch, Punkte) */
  function openLike(it, i, ctx, mode) {
    var sap = mode === 'sap';
    var ta = h('textarea', { placeholder: sap ? 'Deine Antwort auf Deutsch, in ganzen Sätzen …' : 'Your answer in English …', rows: sap ? 4 : 3 });
    var wc = h('div', { class: 'wc' });
    var cmp = h('button', { class: 'btn small', type: 'button', disabled: true }, 'Mit Musterlösung vergleichen');
    var out = h('div'), warn = h('div', { class: 'fb' });
    var min = it.minWords || 6, warned = false;
    ta.oninput = function () { var n = words(ta.value); wc.textContent = n + ' Wörter (mindestens ' + min + ')'; cmp.disabled = n < min; };
    wc.textContent = '0 Wörter (mindestens ' + min + ')';
    cmp.onclick = function () {
      if (it.source && !warned && copied(ta.value, it.source) > 0.45) {
        warned = true; warn.className = 'fb bad';
        warn.textContent = '✋ Das sieht stark nach abgeschrieben aus. Abgeschriebene Sätze bringen in der Prüfung keine Punkte. Formuliere die Antwort in deinen eigenen Worten um.';
        return;
      }
      warn.className = 'fb'; ta.disabled = true; cmp.remove();
      var pts = sap ? it.points : it.points.map(function (p) { return [p, 1]; });
      var maxP = pts.reduce(function (s, p) { return s + p[1]; }, 0);
      var boxes = pts.map(function (p) { return [h('input', { type: 'checkbox' }), p]; });
      var tot = h('strong', {}, '0 von ' + maxP + ' Punkten');
      function sum() { var s = 0; boxes.forEach(function (x) { if (x[0].checked) s += x[1][1]; }); return s; }
      boxes.forEach(function (b) { b[0].onchange = function () { tot.textContent = sum() + ' von ' + maxP + ' Punkten'; }; });
      var ok = h('button', { class: 'btn small', type: 'button' }, 'Auswertung bestätigen');
      ok.onclick = function () {
        var s = sum();
        boxes.forEach(function (x) { x[0].disabled = true; }); ok.remove();
        ctx.xp(sap ? s * 5 : Math.round(10 * s / maxP));
        out.append(h('div', { class: 'fb ok' }, s === maxP ? '✔ Stark – alle Punkte erfasst.' : 'Gut gemacht. Fehlende Punkte kannst du beim nächsten Mal gezielt suchen.'));
        ctx.done({ score: s, max: maxP });
      };
      out.append(
        h('div', { class: 'sample' }, h('strong', {}, 'Musterlösung: '), sap ? it.model : it.sample),
        h('div', { class: 'points' }, h('p', { class: 'small muted' }, 'Sei ehrlich zu dir selbst: Hake nur an, was wirklich und verständlich in deiner Antwort steht.'),
          boxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][0] + (sap ? ' (' + b[1][1] + ' P.)' : ''))); })),
        h('div', { class: 'row' }, tot, ok));
    };
    return h('div', {}, qhead(i, it.q), ta, wc, warn, h('div', { class: 'row' }, cmp), out);
  }

  var TYPES = { mc: mc, gap: gap, select: select, order: order, tf: tf,
    open: function (it, i, c) { return openLike(it, i, c, 'open'); },
    sap: function (it, i, c) { return openLike(it, i, c, 'sap'); } };

  function solEl(it) {
    var d = h('div', { class: 'answer' });
    function line(t) { d.append(h('div', {}, t)); }
    if (it.type === 'mc') line('✔ ' + it.options[it.answer] + ' – ' + it.explain);
    if (it.type === 'gap') line(it.q.replace(/\{\{(\d+)\}\}/g, function (m, k) { return '[' + it.fields[+k].join(' / ') + ']'; }));
    if (it.type === 'select') it.rows.forEach(function (r) { line(r[0] + ' ' + r[1][r[2]]); });
    if (it.type === 'order') line(it.items.map(function (t, k) { return (k + 1) + '. ' + t; }).join('  →  '));
    if (it.type === 'tf') line((it.answer ? 'True' : 'False') + ' · Zeile ' + (it.lines || []).join(' / ') + (it.explain ? ' – ' + it.explain : ''));
    if (it.type === 'open') { line('Muster: ' + it.sample); it.points.forEach(function (p) { line('• ' + p); }); }
    if (it.type === 'sap') { line('Muster: ' + it.model); it.points.forEach(function (p) { line('• ' + p[0] + ' (' + p[1] + ' P.)'); }); }
    return d;
  }

  function renderTasks(items, opts) {
    var wrap = h('div', { class: 'tasks' });
    var fillEl = h('div', {}); fillEl.style.width = '0%';
    var lab = h('div', { class: 'small muted', style: 'margin:4px 0 8px' }, '0 von ' + items.length + ' Aufgaben');
    wrap.append(lab, h('div', { class: 'progress' }, fillEl));
    var cards = [], n = 0, sc = 0, mx = 0, hasScore = false;
    items.forEach(function (it, i) {
      var card = h('div', { class: 'task' + (i && !LL.lk ? ' locked' : '') });
      if (LL.lk) {
        var sol = null, sb = h('button', { class: 'btn ghost small sol-btn', type: 'button' }, '🔑 Lösung');
        sb.onclick = function () { if (sol) { sol.remove(); sol = null; } else { sol = h('div', { class: 'sol' }, solEl(it)); card.append(sol); } };
        card.append(sb);
      }
      var ctx = {
        xp: function (x) { if (!opts.practice) LL.addXp(x); },
        done: function (r) {
          card.classList.add('finished'); n++;
          if (r && r.max) { hasScore = true; sc += r.score; mx += r.max; }
          fillEl.style.width = (n / items.length * 100) + '%';
          lab.textContent = n + ' von ' + items.length + ' Aufgaben';
          if (cards[i + 1]) cards[i + 1].classList.remove('locked');
          if (n === items.length) opts.onAllDone({ score: sc, max: mx, hasScore: hasScore });
        }
      };
      card.append(TYPES[it.type](it, i, ctx));
      cards.push(card); wrap.append(card);
    });
    return wrap;
  }

  LL.tasks = { norm: norm, words: words, copied: copied, renderTasks: renderTasks, solEl: solEl, TYPES: TYPES };
})();
