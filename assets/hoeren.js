/* Engine Hörverstehen */
(function () {
  var h = LL.h, D = window.HOEREN;
  var app = document.getElementById('app');
  var STEPS = [
    { id: 'intro', ico: '🏁', t: 'Start' },
    { id: 'strategie', ico: '🧭', t: 'Strategie' },
    { id: 'warmup', ico: '🔥', t: 'Warm-up' },
    { sep: 'Audios' },
    { id: 'a1', ico: '1', t: 'Customer call', audio: 0 },
    { id: 'a2', ico: '2', t: 'Design presentation', audio: 1 },
    { id: 'a3', ico: '3', t: 'Business news', audio: 2 },
    { sep: 'Mehr' },
    { id: 'ki', ico: '🤖', t: 'KI-Training' },
    { id: 'faq', ico: '❓', t: 'FAQ' },
    { id: 'cert', ico: '🏅', t: 'Zertifikat' }
  ];
  var cur = LL.get('h.cur', 'intro');
  var navEl, mainEl;

  /* ------------------------------------------------------------ Helfer */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[%$€\s\-–]/g, '').replace(/us(?=\d)/, '').replace(/,/g, '.').replace(/[.!;:]+$/, '').replace(/(\d)(days?|million|billion|percent|percentage|dollars?|usd)$/, '$1');
  }
  function words(s) { return String(s || '').trim().split(/\s+/).filter(Boolean).length; }
  function qhead(i, text) { return h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(i + 1)), text); }
  function audioDone(a) { return !!(LL.get('h.' + a.id + '.en') && LL.get('h.' + a.id + '.de')); }
  function isDone(id) {
    if (id === 'intro') return !!LL.get('h.intro');
    if (id === 'strategie') return !!LL.get('h.strategie');
    if (id === 'warmup') return !!LL.get('h.warmup');
    if (id === 'ki') return !!LL.get('h.ki');
    if (id === 'faq') return !!LL.get('h.faq');
    if (id === 'cert') return !!LL.get('h.certSeen');
    var a = D.audios.filter(function (x) { return x.id === id; })[0];
    return a ? audioDone(a) : false;
  }
  function isLocked(id) {
    if (id === 'a1') return !(isDone('strategie') && isDone('warmup'));
    if (id === 'a2') return !isDone('a1');
    if (id === 'a3') return !isDone('a2');
    if (id === 'ki' || id === 'cert') return !isDone('a3');
    return false;
  }
  function go(id) { cur = id; LL.set('h.cur', id); renderNav(); renderMain(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ------------------------------------------------------------ Player */
  function mkPlayer(src, o) {
    o = o || {};
    var max = o.maxPlays || 0, seek = o.seek !== false, plays = 0, counted = false;
    var a = new Audio(src); a.preload = 'metadata';
    var btn = h('button', { class: 'btn', type: 'button' }, '▶ Abspielen');
    var fill = h('div', { class: 'pfill' });
    var bar = h('div', { class: 'pbar' + (seek ? ' seek' : '') }, fill);
    var time = h('span', { class: 'ptime' }, '0:00');
    var info = h('span', { class: 'pinfo' });
    function fmt(s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
    function upd() {
      fill.style.width = (a.duration ? (a.currentTime / a.duration * 100) : 0) + '%';
      time.textContent = fmt(a.currentTime) + ' / ' + fmt(a.duration);
      if (max) {
        var left = max - plays + (counted ? 1 : 0);
        info.textContent = counted ? 'Durchgang ' + plays + ' von ' + max : (plays >= max ? 'Alle ' + max + ' Durchgänge genutzt' : 'Noch ' + (max - plays) + ' Durchgänge');
        btn.disabled = (!counted && plays >= max);
      } else { info.textContent = plays ? 'Gehört: ' + plays + '×' : ''; }
      btn.textContent = a.paused ? (counted ? '▶ Weiter' : '▶ Abspielen') : '⏸ Pause';
    }
    btn.onclick = function () {
      if (a.paused) { if (max && !counted && plays >= max) return; a.play().catch(function () { LL.toast('Audio konnte nicht gestartet werden'); }); }
      else a.pause();
    };
    a.addEventListener('play', function () { if (!counted) { counted = true; plays++; } upd(); });
    a.addEventListener('pause', upd);
    a.addEventListener('timeupdate', upd);
    a.addEventListener('loadedmetadata', upd);
    a.addEventListener('ended', function () { counted = false; a.currentTime = 0; upd(); });
    if (seek) bar.onclick = function (e) { if (!a.duration) return; var r = bar.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * a.duration; upd(); };
    upd();
    var el = h('div', { class: 'player' }, btn, bar, time, info);
    el.stop = function () { a.pause(); };
    el.audio = a;
    return el;
  }
  function notesBox(key) {
    var ta = h('textarea', { placeholder: 'Stichworte, Zahlen, Namen … (Englisch ist okay)', rows: 4 });
    ta.value = LL.get(key, '');
    ta.oninput = function () { LL.set(key, ta.value); };
    return h('details', { class: 'notes', open: true }, h('summary', {}, '📝 Notizen (nur für dich)'), ta);
  }

  /* ------------------------------------------------------------ Aufgabentypen */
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
    parts.forEach(function (p, k) {
      if (k % 2 === 0) line.append(p);
      else {
        var inp = h('input', { type: 'text', class: 'gap', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Lücke ' + (+p + 1) });
        inp.onkeydown = function (e) { if (e.key === 'Enter') chk.click(); };
        inputs[+p] = inp; line.append(inp);
      }
    });
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    var reveal = null;
    function finish(assisted) {
      fin = true; chk.remove(); if (reveal) reveal.remove();
      fb.className = 'fb ok'; fb.textContent = assisted ? 'Die Lösung wurde angezeigt. Hör die Stelle noch einmal, damit du sie wiedererkennst.' : '✔ Richtig!';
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
    var row = h('div', { class: 'row' }, chk);
    return h('div', {}, line, row, fb);
  }

  function select(it, i, ctx) {
    var tries = 0, fin = false, sels = [], fb = h('div', { class: 'fb' });
    var rows = it.rows.map(function (r, k) {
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
    var arr = LL.shuffle(it.items.map(function (t, k) { return k; }));
    while (arr.join() === it.items.map(function (t, k) { return k; }).join()) arr = LL.shuffle(arr);
    var ul = h('ol', { class: 'order' });
    function draw(mark) {
      ul.innerHTML = '';
      arr.forEach(function (idx, pos) {
        var li = h('li', { class: mark ? (idx === pos ? 'ok' : 'bad') : '' },
          h('button', { class: 'mv', type: 'button', 'aria-label': 'nach oben', onclick: function () { if (fin || pos === 0) return; var t = arr[pos - 1]; arr[pos - 1] = arr[pos]; arr[pos] = t; draw(false); } }, '▲'),
          h('button', { class: 'mv', type: 'button', 'aria-label': 'nach unten', onclick: function () { if (fin || pos === arr.length - 1) return; var t = arr[pos + 1]; arr[pos + 1] = arr[pos]; arr[pos] = t; draw(false); } }, '▼'),
          h('span', {}, (pos + 1) + '. ' + it.items[idx]));
        ul.append(li);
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

  /* offene Antwort (Englisch: Selbstcheck) und SAP (Deutsch: Punkte) */
  function openLike(it, i, ctx, mode) {
    var sap = mode === 'sap';
    var ta = h('textarea', { placeholder: sap ? 'Deine Antwort auf Deutsch …' : 'Your answer in English …', rows: sap ? 4 : 3 });
    var wc = h('div', { class: 'wc' });
    var cmp = h('button', { class: 'btn small', type: 'button', disabled: true }, 'Mit Musterlösung vergleichen');
    var out = h('div');
    var min = it.minWords || 6;
    ta.oninput = function () { var n = words(ta.value); wc.textContent = n + ' Wörter (mindestens ' + min + ')'; cmp.disabled = n < min; };
    wc.textContent = '0 Wörter (mindestens ' + min + ')';
    cmp.onclick = function () {
      ta.disabled = true; cmp.remove();
      var pts = sap ? it.points : it.points.map(function (p) { return [p, 1]; });
      var maxP = pts.reduce(function (s, p) { return s + p[1]; }, 0);
      var boxes = pts.map(function (p) { var cb = h('input', { type: 'checkbox' }); return [cb, p]; });
      var tot = h('strong', {}, '0 von ' + maxP + ' Punkten');
      boxes.forEach(function (b) { b[0].onchange = function () { var s = 0; boxes.forEach(function (x) { if (x[0].checked) s += x[1][1]; }); tot.textContent = s + ' von ' + maxP + ' Punkten'; }; });
      var ok = h('button', { class: 'btn small', type: 'button' }, 'Auswertung bestätigen');
      ok.onclick = function () {
        var s = 0; boxes.forEach(function (x) { if (x[0].checked) s += x[1][1]; });
        boxes.forEach(function (x) { x[0].disabled = true; }); ok.remove();
        ctx.xp(sap ? s * 5 : Math.round(10 * s / maxP));
        var msg = s === maxP ? '✔ Stark – alle Punkte erfasst.' : 'Gut gemacht. Fehlende Punkte kannst du beim nächsten Hören gezielt suchen.';
        out.append(h('div', { class: 'fb ok' }, msg)); ctx.done({ score: s, max: maxP });
      };
      out.append(
        h('div', { class: 'sample' }, h('strong', {}, 'Musterlösung: '), sap ? it.model : it.sample),
        h('div', { class: 'points' }, h('p', { class: 'small muted' }, 'Sei ehrlich zu dir selbst: Hake nur an, was wirklich in deiner Antwort steht.'),
          boxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][0] + (sap ? ' (' + b[1][1] + ' P.)' : ''))); })),
        h('div', { class: 'row' }, tot, ok));
    };
    return h('div', {}, qhead(i, it.q), ta, wc, h('div', { class: 'row' }, cmp), out);
  }
  var TYPES = { mc: mc, gap: gap, select: select, order: order,
    open: function (it, i, c) { return openLike(it, i, c, 'open'); },
    sap: function (it, i, c) { return openLike(it, i, c, 'sap'); } };

  function renderTasks(items, opts) {
    var wrap = h('div', { class: 'tasks' });
    var bar = h('div', { style: 'width:100%;height:100%;transform-origin:left' });
    var fillEl = h('div', {}); bar = fillEl; fillEl.style.width = '0%';
    var prog = h('div', { class: 'progress' }, fillEl);
    var lab = h('div', { class: 'small muted', style: 'margin:4px 0 8px' }, '0 von ' + items.length + ' Aufgaben');
    wrap.append(lab, prog);
    var cards = [], n = 0, sc = 0, mx = 0, hasScore = false;
    items.forEach(function (it, i) {
      var card = h('div', { class: 'task' + (i ? ' locked' : '') });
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

  /* ------------------------------------------------------------ Ansichten */
  function pageHead(title, sub) { return h('div', { class: 'card accent' }, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null); }

  function viewIntro() {
    var inp = h('input', { type: 'text', placeholder: 'Vor- und Nachname', value: LL.name(), style: 'min-width:260px', autocomplete: 'name' });
    inp.oninput = function () { LL.set('name', inp.value.trim()); };
    var start = h('button', { class: 'btn', type: 'button', onclick: function () { LL.set('h.intro', true); go('strategie'); } }, 'Los geht’s →');
    return h('div', {},
      pageHead('🎧 Hörverstehen', 'Rezeption: 20 % deiner Abschlussprüfung. Hier trainierst du das Verstehen gesprochener Texte Schritt für Schritt.'),
      h('div', { class: 'card' }, h('h3', {}, 'Dein Name'), h('p', { class: 'muted' }, 'Er erscheint auf deinem Finisher-Certificate.'), inp),
      h('div', { class: 'card' }, h('h2', {}, 'Was erwartet dich in der Prüfung?'),
        h('ul', {}, h('li', {}, 'Ein Hörtext von ca. 3 Minuten, mündlich, im Handlungsrahmen einer Alltagssituation im Beruf.'),
          h('li', {}, 'Du hörst ihn zwei- bis dreimal. Die Fragen stehen auf Deutsch und werden auf Deutsch beantwortet.'),
          h('li', {}, 'Die Fragen folgen dem Text. Jede Antwort kannst du also in der Reihenfolge des Hörtextes finden.'),
          h('li', {}, 'Die Prüfung beginnt mit dem Hörverstehen. Ein Wörterbuch ist erlaubt, ein Handy nicht.'))),
      h('div', { class: 'card' }, h('h2', {}, 'So läuft dein Training'),
        h('div', { class: 'grid g3' },
          h('div', { class: 'callout' }, h('strong', {}, '1 · Vorbereiten'), h('p', { class: 'small' }, 'Strategie lernen und im Warm-up Schlüsselwörter erkennen.')),
          h('div', { class: 'callout' }, h('strong', {}, '2 · Üben'), h('p', { class: 'small' }, 'Drei Audios mit englischen Aufgaben und im Prüfungsformat auf Deutsch.')),
          h('div', { class: 'callout' }, h('strong', {}, '3 · Weitermachen'), h('p', { class: 'small' }, 'Mit einem fertigen KI-Prompt eigene neue Hörtexte erzeugen.'))),
        h('p', { class: 'muted small' }, 'Jede Aufgabe schaltet die nächste frei. Für richtige Antworten sammelst du XP und für jedes Audio eine Medaille.')),
      h('div', { class: 'row' }, start));
  }

  function viewStrategie() {
    var box = h('div', {}, pageHead('🧭 Strategie', 'Sechs Gewohnheiten, die beim Hörverstehen helfen.'));
    box.append(h('div', { class: 'grid g2' }, D.tips.map(function (t) { return h('div', { class: 'card' }, h('h3', {}, t.ico + ' ' + t.t), h('p', {}, t.d)); })));
    box.append(h('div', { class: 'card' }, h('h3', {}, '✍️ Schnell notieren: Kürzel'),
      h('table', { class: 't' }, h('tr', {}, h('th', {}, 'Kürzel'), h('th', {}, 'Bedeutung')), D.shorthand.map(function (r) { return h('tr', {}, h('td', {}, r[0]), h('td', {}, r[1])); }))));
    /* Check */
    var done = 0, total = D.judge.length;
    var info = h('div', { class: 'small muted' }, '0 von ' + total);
    var fin = h('div', { class: 'row' });
    var card = h('div', { class: 'card accent' }, h('h2', {}, 'Check: Hilfreich oder Fehler?'), h('p', { class: 'muted' }, 'Beurteile jede Aussage. Wenn du daneben liegst, probierst du es nochmal.'), info);
    D.judge.forEach(function (j, k) {
      var fb = h('div', { class: 'fb' }); var ok = false;
      var yes = h('button', { class: 'btn ghost small', type: 'button' }, '👍 Hilfreich');
      var no = h('button', { class: 'btn ghost small', type: 'button' }, '👎 Fehler');
      function ans(v) {
        if (ok) return;
        if (v === j.good) {
          ok = true; yes.disabled = no.disabled = true; fb.className = 'fb ok'; fb.textContent = '✔ ' + j.why; done++; LL.addXp(5);
          info.textContent = done + ' von ' + total;
          if (done === total) { LL.set('h.strategie', true); renderNav(); fin.append(h('button', { class: 'btn', type: 'button', onclick: function () { go('warmup'); } }, 'Weiter zum Warm-up →')); }
        } else { fb.className = 'fb bad'; fb.textContent = 'Überlege noch einmal. Was würde dir in der Prüfung helfen?'; }
      }
      yes.onclick = function () { ans(true); }; no.onclick = function () { ans(false); };
      card.append(h('div', { class: 'task' }, h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(k + 1)), j.s), h('div', { class: 'row' }, yes, no), fb));
    });
    card.append(fin);
    if (LL.get('h.strategie')) card.append(h('p', { class: 'pill ok' }, '✔ bereits abgeschlossen'));
    box.append(card);
    return box;
  }

  function viewWarmup() {
    var box = h('div', {}, pageHead('🔥 Warm-up', 'Schlüsselwörter erkennen: Was würdest du dir beim Hören aufschreiben?'));
    var done = 0, total = D.warmups.length, fin = h('div', { class: 'row' });
    D.warmups.forEach(function (w) {
      var sel = {}; var fb = h('div', { class: 'fb' }); var ok = false;
      var chips = h('div', { class: 'chips' });
      var btns = LL.shuffle(w.chips).map(function (c) {
        var b = h('button', { class: 'chipbtn', type: 'button' }, c[0]);
        b.onclick = function () { if (ok) return; b.classList.toggle('sel'); sel[c[0]] = b.classList.contains('sel'); b.classList.remove('bad'); };
        b._c = c; return b;
      });
      btns.forEach(function (b) { chips.append(b); });
      var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
      chk.onclick = function () {
        if (ok) return; var wrong = 0, missing = 0;
        btns.forEach(function (b) {
          var on = b.classList.contains('sel'), need = b._c[1] === 1;
          if (on && !need) { wrong++; b.classList.add('bad'); b.classList.remove('sel'); }
          if (!on && need) missing++;
        });
        if (!wrong && !missing) {
          ok = true; btns.forEach(function (b) { if (b.classList.contains('sel')) b.classList.add('ok'); b.disabled = true; }); chk.remove();
          fb.className = 'fb ok'; fb.textContent = '✔ Genau diese Stellen gehören in deine Notizen.'; LL.addXp(10); done++;
          if (done === total) { LL.set('h.warmup', true); renderNav(); fin.append(h('button', { class: 'btn', type: 'button', onclick: function () { go('a1'); } }, 'Weiter zu Audio 1 →')); }
        } else { fb.className = 'fb bad'; fb.textContent = (wrong ? wrong + ' Auswahl(en) sind eher Füllwörter. ' : '') + (missing ? 'Es fehlen noch ' + missing + ' wichtige Stelle(n).' : ''); }
      };
      box.append(h('div', { class: 'card' }, h('h3', {}, w.title), h('div', { class: 'script' }, w.text), h('p', { class: 'muted' }, w.task), chips, h('div', { class: 'row' }, chk), fb));
    });
    box.append(fin);
    if (LL.get('h.warmup')) box.append(h('p', { class: 'pill ok' }, '✔ bereits abgeschlossen'));
    return box;
  }

  /* ---- Audio-Ansicht ---- */
  var PART_LABEL = {
    vocab: function (a) { return a.flow[0] === 'vocab' ? '🔤 Wörter vorab' : '🔤 Wortschatz-Check'; },
    en: function (a) { return a.flow[0] === 'en' ? '🇬🇧 Teil A · English tasks' : '🇬🇧 Vertiefung · English tasks'; },
    de: function (a) { return a.flow[0] === 'de' ? '🇩🇪 Prüfungssimulation' : '🇩🇪 Prüfungsformat (Deutsch)'; },
    tr: function () { return '📄 Transcript'; }
  };
  var audioPart = {};
  var activePlayer = null;

  function viewAudio(a) {
    if (activePlayer) { activePlayer.stop(); activePlayer = null; }
    var box = h('div');
    var done = audioDone(a);
    box.append(h('div', { class: 'card accent' },
      h('div', { class: 'row' }, h('span', { class: 'pill' }, 'Audio ' + a.num), h('span', { class: 'pill' }, a.level), h('span', { class: 'pill' }, '⏱ ' + a.length), done ? h('span', { class: 'pill ok' }, '✔ geschafft') : null),
      h('h1', { style: 'margin-top:8px' }, a.title), h('p', { class: 'muted' }, a.topic),
      a.simulationNote ? h('div', { class: 'callout' }, a.simulationNote) : null));
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    box.append(tabs, panel);
    function unlocked(p) {
      if (p === 'tr') return !!(LL.get('h.' + a.id + '.en') && LL.get('h.' + a.id + '.de'));
      var i = a.flow.indexOf(p); return i === 0 || !!LL.get('h.' + a.id + '.' + a.flow[i - 1]);
    }
    function drawTabs() {
      tabs.innerHTML = '';
      a.flow.forEach(function (p) {
        var b = h('button', { type: 'button', class: (audioPart[a.id] === p ? 'cur ' : '') + (LL.get('h.' + a.id + '.' + p) ? 'done' : ''), disabled: !unlocked(p),
          onclick: function () { show(p); } }, (LL.get('h.' + a.id + '.' + p) ? '✔ ' : '') + PART_LABEL[p](a));
        tabs.append(b);
      });
    }
    function next() { for (var i = 0; i < a.flow.length; i++) if (!LL.get('h.' + a.id + '.' + a.flow[i]) && unlocked(a.flow[i])) return a.flow[i]; return null; }
    function show(p) {
      if (activePlayer) { activePlayer.stop(); activePlayer = null; }
      audioPart[a.id] = p; drawTabs(); panel.innerHTML = '';
      var practice = !!LL.get('h.' + a.id + '.' + p);
      if (practice && p !== 'tr') panel.append(h('div', { class: 'fb info' }, '✔ Diesen Teil hast du schon geschafft. Du übst jetzt noch einmal ohne XP.'));
      var onFinish = function (extra) {
        if (!practice) {
          LL.set('h.' + a.id + '.' + p, true);
          if (extra && extra.hasScore) { LL.set('h.' + a.id + '.deScore', extra.score); LL.set('h.' + a.id + '.deMax', extra.max); }
          LL.addXp(15);
        }
        renderNav(); drawTabs();
        var card = h('div', { class: 'card accent' });
        if (extra && extra.hasScore) card.append(h('h3', {}, 'Ergebnis: ' + extra.score + ' von ' + extra.max + ' Punkten'), h('p', {}, levelText(extra.score / extra.max)));
        else card.append(h('h3', {}, '✔ Teil geschafft'));
        var n = next();
        if (n) card.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { show(n); } }, 'Weiter: ' + PART_LABEL[n](a) + ' →')));
        if (audioDone(a)) {
          var nxt = D.audios[a.num];
          card.append(h('p', {}, medal(a) + ' Audio ' + a.num + ' ist abgeschlossen.'));
          card.append(h('div', { class: 'row' }, nxt ? h('button', { class: 'btn', type: 'button', onclick: function () { go(nxt.id); } }, 'Zu Audio ' + nxt.num + ' →') : h('button', { class: 'btn', type: 'button', onclick: function () { go('cert'); } }, 'Zum Zertifikat →')));
        }
        panel.append(card); card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      if (p === 'vocab') panel.append(buildVocab(a, practice, onFinish));
      if (p === 'en') panel.append(buildEn(a, practice, onFinish));
      if (p === 'de') panel.append(buildDe(a, practice, onFinish));
      if (p === 'tr') panel.append(buildTr(a, practice, onFinish));
    }
    var start = audioPart[a.id] || next() || a.flow[0];
    show(start);
    return box;
  }
  function levelText(r) {
    if (r >= 0.85) return '🌟 Prüfungsreif. So darf es in der Prüfung aussehen.';
    if (r >= 0.65) return '👍 Fast da. Höre die Stellen, an denen Punkte fehlten, in ein paar Tagen noch einmal gezielt.';
    return '🔁 Es lohnt sich, den Text noch einmal mit deinen Notizen durchzugehen und die Frageabfolge im Transcript zu prüfen.';
  }
  function medal(a) {
    var s = LL.get('h.' + a.id + '.deScore'), m = LL.get('h.' + a.id + '.deMax');
    if (!m) return '🏅'; var r = s / m; return r >= 0.85 ? '🥇' : (r >= 0.65 ? '🥈' : '🥉');
  }

  function buildVocab(a, practice, fin) {
    var post = a.flow[0] !== 'vocab';
    var german = LL.shuffle(a.vocab.map(function (v) { return v[1]; }));
    var rows = [], sels = [], fb = h('div', { class: 'fb' }); var tries = 0;
    a.vocab.forEach(function (v, k) {
      var s = h('select', {}, h('option', { value: '' }, '– wählen –'), german.map(function (g) { return h('option', { value: g }, g); }));
      sels.push(s); rows.push(h('tr', {}, h('td', {}, h('strong', {}, v[0])), h('td', {}, s)));
    });
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    chk.onclick = function () {
      var all = true;
      sels.forEach(function (s, k) {
        var ok = s.value === a.vocab[k][1]; s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok && s.value !== '');
        if (ok) s.disabled = true; else all = false;
      });
      if (all) { chk.remove(); fb.className = 'fb ok'; fb.textContent = '✔ Alle richtig!'; if (!practice) LL.addXp(tries === 0 ? 15 : 8); fin(); }
      else { tries++; fb.className = 'fb bad'; fb.textContent = 'Grüne Felder stimmen. Die roten noch einmal überdenken.'; }
    };
    return h('div', { class: 'card' }, h('h2', {}, post ? 'Wortschatz-Check' : 'Wörter vorab'),
      h('p', { class: 'muted' }, post ? 'Jetzt kennst du den Text. Sichere dir die wichtigsten Begriffe.' : 'Diese Begriffe kommen im Hörtext vor. Ordne zu, bevor du hörst.'),
      h('table', { class: 't' }, rows), h('div', { class: 'row', style: 'margin-top:10px' }, chk), fb);
  }

  function buildEn(a, practice, fin) {
    var box = h('div', {});
    box.append(h('div', { class: 'callout frame' }, h('strong', {}, 'Situation: '), a.frameEn));
    var pl = mkPlayer(a.file, { seek: true }); activePlayer = pl;
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Audio'), h('p', { class: 'small muted' }, 'Du darfst so oft hören, wie du willst, und vor- und zurückspulen. Die Aufgaben folgen dem Text.'), pl, notesBox('h.' + a.id + '.notes.en')));
    /* Der englische Selbstcheck zählt nicht als Prüfungspunktzahl */
    box.append(renderTasks(a.en, { practice: practice, onAllDone: function () { fin({}); } }));
    return box;
  }

  function buildDe(a, practice, fin) {
    var box = h('div', {});
    var items = a.de.qs.map(function (q) { return { type: 'sap', q: q.q, minWords: q.minWords, model: q.model, points: q.points }; });
    box.append(h('div', { class: 'callout frame' }, h('strong', {}, 'Handlungsrahmen: '), a.frameDe));
    var pl = mkPlayer(a.file, { seek: false, maxPlays: 3 }); activePlayer = pl;
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Prüfungsmodus'),
      h('p', { class: 'small muted' }, 'Wie in der Prüfung: höchstens 3 Durchgänge, kein Vor- und Zurückspulen. Lies zuerst die Fragen, hör dann zu und notiere. Beantworte danach in vollständigen Sätzen auf Deutsch.'),
      a.de.simulation ? null : h('p', { class: 'small muted' }, 'Das Audio kennst du schon. Hier übst du vor allem, deine Notizen in ausreichend ausführliche deutsche Antworten umzusetzen.'),
      pl, notesBox('h.' + a.id + '.notes.de')));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Fragen (in der Reihenfolge des Textes)')));
    box.append(renderTasks(items, { practice: practice, onAllDone: function (r) { fin(r); } }));
    return box;
  }

  function buildTr(a, practice, fin) {
    var box = h('div', {});
    var checks = [
      ['Zahlen oder Namen überhört', 'Übe gezielt: Zahlen sofort als Ziffern notieren. Das trainiert das Warm-up „Zahlen und Trends“ noch einmal.'],
      ['Gründe oder Folgen nicht erwischt', 'Achte auf Signalwörter wie because, so, although, as a result. Danach kommt oft die Antwort.'],
      ['Zu viel mitgeschrieben und den Anschluss verloren', 'Nur Stichworte beim ersten Hören, ausformuliert wird erst danach.'],
      ['Verstanden, aber auf Deutsch nicht ausführlich genug', 'Nutze die Musterlösungen als Maßstab: Zahl, Grund, Person immer mitnennen.'],
      ['Nichts davon: Es lief gut', 'Prima! Schnapp dir als Nächstes einen neuen Text im KI-Training.']
    ];
    var res = h('div', { class: 'fb info', style: 'display:none' });
    var c = h('div', { class: 'card' }, h('h2', {}, 'Transcript'), h('p', { class: 'muted' }, 'Lies mit und markiere die Stellen, an denen du Antworten gefunden hast.'),
      h('div', { class: 'script' }, a.transcript.map(function (l) { return h('p', {}, l); })));
    box.append(c);
    var r = h('div', { class: 'card' }, h('h3', {}, 'Was ist dir schwergefallen?'));
    checks.forEach(function (x) { r.append(h('button', { class: 'opt', type: 'button', onclick: function () { res.style.display = 'block'; res.textContent = '💡 ' + x[1]; } }, x[0])); });
    r.append(res);
    var ok = h('button', { class: 'btn', type: 'button' }, 'Transcript gelesen ✔');
    ok.onclick = function () { ok.remove(); fin(); };
    if (!practice) r.append(h('div', { class: 'row', style: 'margin-top:10px' }, ok));
    box.append(r);
    return box;
  }

  /* ---- KI-Training ---- */
  function viewKi() {
    var box = h('div', {}, pageHead('🤖 KI-Training', 'Mit deiner eigenen KI unbegrenzt neue Hörverstehen-Aufgaben erzeugen. Wähle aus, kopiere den Prompt und füge ihn bei deiner KI ein.'));
    var topic = h('select', {}, D.aiThemes.map(function (t) { return h('option', { value: t }, t); }));
    var kind = h('select', {}, ['Dialogue / phone call', 'Short presentation', 'News report', 'Voicemail message', 'Interview'].map(function (t) { return h('option', { value: t }, t); }));
    var lvl = h('select', {}, h('option', { value: 'B1' }, 'B1'), h('option', { value: 'B2', selected: true }, 'B2'));
    var fmt = h('select', {}, h('option', { value: 'de' }, 'Prüfungsformat: Fragen und Antworten auf Deutsch'), h('option', { value: 'en' }, 'English: Multiple Choice, Lückentext und offene Fragen gemischt'));
    var cnt = h('select', {}, [5, 6, 8].map(function (n) { return h('option', { value: n, selected: n === 6 }, String(n)); }));
    var out = h('textarea', { readonly: true, rows: 16, style: 'font-size:.88rem' });
    function build() {
      var q = fmt.value === 'de'
        ? cnt.value + ' Fragen auf Deutsch (Prüfungsformat), die ich auf Deutsch in ein bis zwei vollständigen Sätzen beantworten muss'
        : cnt.value + ' Fragen auf Englisch, gemischt aus Multiple Choice, Lückentext und offenen Fragen';
      out.value =
'Du bist mein Prüfungstrainer für das Hörverstehen im Fach Englisch (Abschlussprüfung Höhere Handelsschule, Niveau ' + lvl.value + '). Wir üben Schritt für Schritt.\n\n' +
'AUFGABE\n' +
'1. Schreibe zum Thema "' + topic.value + '" eine kurze Handlungssituation auf Deutsch (2–3 Sätze: Wer bin ich im Beruf, was ist der Zweck des Hörens?).\n' +
'2. Schreibe außerdem einen englischen Hörtext (Textsorte: ' + kind.value + ', ca. 400–450 Wörter, ca. 3 Minuten gesprochen, Niveau ' + lvl.value + '). Gib den Hörtext noch NICHT aus.\n' +
'3. Schreibe ' + q + '. Die Fragen müssen in der Reihenfolge des Hörtextes stehen und sich bei einmaligem Hören beantworten lassen. Zahlen, Namen und Gründe sollen vorkommen.\n' +
'4. Gib mir jetzt nur Handlungssituation und Fragen aus und schreibe dann: "Bereit? Schreibe TEXT, wenn du hören möchtest."\n\n' +
'ABLAUF\n' +
'- Wenn ich TEXT schreibe, gib mir den Hörtext zum Vorlesen (ich nutze die Vorlesefunktion meines Geräts und mache mir dabei Notizen). Zeige ihn danach nicht noch einmal, außer ich schreibe NOCHMAL.\n' +
'- Danach beantworte ich die Fragen selbst. Gib mir KEINE Lösungen, bevor ich geantwortet habe.\n' +
'- Prüfe dann meine Antworten und antworte in dieser Form: kurz Stärken nennen, dann höchstens 2–3 Verbesserungspunkte. Gib eine Musterlösung mit Inhaltspunkten und sage mir, wie viele Punkte ich hätte.\n' +
'- Frage mich am Ende, ob ich ein neues Thema, einen schwierigeren Text oder dasselbe Thema in anderer Textsorte üben möchte.\n\n' +
'WICHTIG: Bleibe realistisch am Prüfungsformat, erfinde keine Lösungen zum Text, die dort nicht vorkommen, und schreibe nichts Zusätzliches vor meiner Antwort.';
    }
    [topic, kind, lvl, fmt, cnt].forEach(function (s) { s.onchange = build; }); build();
    var copy = h('button', { class: 'btn', type: 'button' }, '📋 Prompt kopieren');
    copy.onclick = function () {
      var ok = function () { LL.toast('Kopiert'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(ok, function () { out.select(); document.execCommand('copy'); ok(); });
      else { out.select(); try { document.execCommand('copy'); ok(); } catch (e) { LL.toast('Markiere den Text und kopiere ihn von Hand'); } }
      LL.set('h.ki', true); renderNav();
    };
    function lab(t, el) { return h('label', { style: 'display:block;margin:8px 0' }, h('div', { class: 'small muted' }, t), el); }
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Prompt zusammenstellen'),
      h('div', { class: 'grid g2' }, lab('Thema', topic), lab('Textsorte', kind), lab('Niveau', lvl), lab('Fragenformat', fmt), lab('Anzahl Fragen', cnt))),
      h('div', { class: 'card accent' }, h('h3', {}, 'Dein Prompt'), out, h('div', { class: 'row', style: 'margin-top:10px' }, copy)),
      h('div', { class: 'card' }, h('h3', {}, 'So gehst du vor'),
        h('ol', {}, h('li', {}, 'Prompt bei deiner KI einfügen. Du bekommst Situation und Fragen.'), h('li', {}, 'Lies die Fragen, schreibe TEXT und lass dir den Hörtext vorlesen. Mach Notizen.'),
          h('li', {}, 'Beantworte die Fragen schriftlich. Erst dann lässt du dich korrigieren.'), h('li', {}, 'Wiederhole mit einem neuen Thema oder einem schwierigeren Niveau.')),
        h('p', { class: 'small muted' }, 'Hinweis: KI kann Fehler machen. Wenn dir eine Musterlösung seltsam vorkommt, prüfe sie am Text oder frag deine Lehrkraft.')));
    return box;
  }

  function viewFaq() {
    LL.set('h.faq', true);
    var box = h('div', {}, pageHead('❓ FAQ', 'Häufige Fragen rund ums Hörverstehen.'));
    D.faq.forEach(function (f) { box.append(h('details', { class: 'faq' }, h('summary', {}, f[0]), h('p', {}, f[1]))); });
    return box;
  }

  function viewCert() {
    LL.set('h.certSeen', true);
    var nameIn = h('input', { type: 'text', placeholder: 'Dein Name', value: LL.name(), style: 'min-width:240px' });
    var nm = h('div', { class: 'nm' }, LL.name() || '…');
    nameIn.oninput = function () { LL.set('name', nameIn.value.trim()); nm.textContent = nameIn.value.trim() || '…'; };
    var d = new Date(); var date = d.toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    var badges = h('div', { class: 'badges' }, D.audios.map(function (a) {
      var s = LL.get('h.' + a.id + '.deScore'), m = LL.get('h.' + a.id + '.deMax');
      return h('div', { class: 'badge' }, h('div', { style: 'font-size:1.6rem' }, medal(a)), h('strong', {}, 'Audio ' + a.num), h('div', { class: 'small muted' }, a.title), m ? h('div', { class: 'small' }, s + ' / ' + m + ' Punkte') : null);
    }));
    var logo = h('img', { src: 'bks-logo.png', alt: 'BKS', style: 'height:38px' });
    logo.onerror = function () { logo.replaceWith(h('strong', { style: 'color:var(--bks);font-size:1.4rem' }, 'BKS')); };
    return h('div', {},
      h('div', { class: 'card noprint' }, h('h3', {}, 'Dein Name auf dem Zertifikat'), nameIn),
      h('div', { class: 'cert' },
        h('div', { class: 'row', style: 'justify-content:center;gap:8px' }, logo, h('span', { class: 'slg' }, 'SLG')),
        h('h1', {}, 'Finisher-Certificate'), h('p', {}, 'Hörverstehen · Abschlussprüfung Englisch'), nm,
        h('p', {}, 'hat alle drei Hörverstehen-Trainings erfolgreich abgeschlossen.'), badges,
        h('p', { class: 'muted' }, '⭐ ' + LL.xp() + ' XP · ' + date)),
      h('div', { class: 'row noprint', style: 'margin-top:14px' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, '🖨️ Drucken / als PDF speichern'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { go('ki'); } }, 'Weiter mit KI-Training')));
  }

  /* ------------------------------------------------------------ Navigation */
  function renderNav() {
    navEl.innerHTML = '';
    STEPS.forEach(function (s) {
      if (s.sep) { navEl.append(h('div', { class: 'sep' }, s.sep)); return; }
      var lock = isLocked(s.id), done = isDone(s.id);
      var b = h('button', { type: 'button', class: (cur === s.id ? 'cur ' : '') + (done ? 'done' : ''), disabled: lock, onclick: function () { go(s.id); } },
        h('span', { class: 'ico' }, done ? '✓' : (lock ? '🔒' : s.ico)), h('span', {}, s.t));
      navEl.append(b);
    });
  }
  function renderMain() {
    mainEl.innerHTML = '';
    if (isLocked(cur)) cur = 'intro';
    var a = D.audios.filter(function (x) { return x.id === cur; })[0];
    var v = cur === 'intro' ? viewIntro() : cur === 'strategie' ? viewStrategie() : cur === 'warmup' ? viewWarmup() :
      a ? viewAudio(a) : cur === 'ki' ? viewKi() : cur === 'faq' ? viewFaq() : viewCert();
    mainEl.append(v);
  }

  document.body.classList.add('f-hoeren');
  LL.header({ title: 'Hörverstehen' });
  navEl = h('nav', { class: 'nav' }); mainEl = h('main');
  app.append(h('div', { class: 'layout' }, navEl, mainEl));
  renderNav(); renderMain();
  window.__ll = { go: go, state: function () { return cur; } };
})();
