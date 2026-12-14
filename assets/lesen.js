/* Engine Leseverstehen */
(function () {
  var h = LL.h, D = window.LESEN;
  var renderTasks = LL.tasks.renderTasks, solEl = LL.tasks.solEl;
  var app = document.getElementById('app');
  var STEPS = [
    { id: 'intro', ico: '🏁', t: 'Start' },
    { id: 'strategie', ico: '🧭', t: 'Strategie' },
    { id: 'werkstatt', ico: '🛠️', t: 'Antwort-Werkstatt' },
    { sep: 'Texte' },
    { id: 't1', ico: '1', t: 'Apprenticeships' },
    { id: 't2', ico: '2', t: 'Online returns' },
    { id: 't3', ico: '3', t: 'Recruiting abroad' },
    { id: 't4', ico: '4', t: 'Greenwashing' },
    { sep: 'Mehr' },
    { id: 'ki', ico: '🤖', t: 'KI-Training' },
    { id: 'faq', ico: '❓', t: 'FAQ' },
    { id: 'cert', ico: '🏅', t: 'Zertifikat' },
    { id: 'lk', ico: '🔑', t: 'Lösungsschlüssel', lk: true }
  ];
  var cur = LL.get('l.cur', 'intro');
  var navEl, mainEl, activeTimer = null;

  /* Belegzeilen für True/False aus den Textstellen berechnen */
  D.texts.forEach(function (t) {
    var nums = t.lines.filter(function (l) { return l !== ''; });
    t.numbered = nums;
    t.words = nums.join(' ').split(/\s+/).filter(function (w) { return /[A-Za-z0-9£]/.test(w); }).length;
    t.en.forEach(function (it) {
      if (it.type === 'tf') {
        it.lines = [];
        it.keys.forEach(function (k) { nums.forEach(function (l, i) { if (l.toLowerCase().indexOf(k.toLowerCase()) >= 0 && it.lines.indexOf(i + 1) < 0) it.lines.push(i + 1); }); });
      }
      if (it.type === 'open') it.source = nums.join(' ');
    });
    t.maxPts = t.de.reduce(function (s, q) { return s + q.points.reduce(function (a, p) { return a + p[1]; }, 0); }, 0);
  });

  function textById(id) { return D.texts.filter(function (x) { return x.id === id; })[0]; }
  function textDone(t) { return !!(LL.get('l.' + t.id + '.en') && LL.get('l.' + t.id + '.de')); }
  function isDone(id) {
    if (['intro', 'strategie', 'werkstatt', 'ki', 'faq'].indexOf(id) >= 0) return !!LL.get('l.' + id);
    if (id === 'cert') return !!LL.get('l.certSeen');
    if (id === 'lk') return false;
    var t = textById(id); return t ? textDone(t) : false;
  }
  function isLocked(id) {
    if (LL.lk) return false;
    if (id === 't1') return !(isDone('strategie') && isDone('werkstatt'));
    if (id === 't2') return !isDone('t1');
    if (id === 't3') return !isDone('t2');
    if (id === 't4') return !isDone('t3');
    if (id === 'ki' || id === 'cert') return !isDone('t4');
    return false;
  }
  function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
  function go(id) { stopTimer(); cur = id; LL.set('l.cur', id); renderNav(); renderMain(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function pageHead(title, sub) { return h('div', { class: 'card accent' }, h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null); }

  /* ------------------------------------------------------------ Text mit Zeilennummern */
  function lineNodes(line, gloss, used) {
    if (!gloss) return [line];
    var low = line.toLowerCase(), hits = [];
    gloss.forEach(function (g) {
      if (used[g[0]]) return;
      var k = g[0].toLowerCase(), from = 0, idx;
      while ((idx = low.indexOf(k, from)) >= 0) {
        var b = low.charAt(idx - 1), a = low.charAt(idx + k.length);
        if (!/[a-z]/.test(b) && !/[a-z]/.test(a)) { hits.push([idx, idx + k.length, g]); break; }
        from = idx + 1;
      }
    });
    hits.sort(function (x, y) { return x[0] - y[0]; });
    var out = [], pos = 0;
    hits.forEach(function (m) {
      if (m[0] < pos) return;
      used[m[2][0]] = true;
      out.push(line.slice(pos, m[0]));
      var sp = h('span', { class: 'gl', 'data-de': m[2][1], title: 'Antippen für die Übersetzung' }, line.slice(m[0], m[1]));
      sp.onclick = function () { sp.classList.toggle('open'); };
      out.push(sp); pos = m[1];
    });
    out.push(line.slice(pos));
    return out;
  }
  function textPane(t, opts) {
    opts = opts || {};
    var pane = h('div', { class: 'textpane' });
    pane.append(h('div', { class: 'small muted meta' }, 'Übungstext · Personen und Firmen sind erfunden'));
    pane.append(h('h3', {}, t.headline));
    var n = 0, used = {};
    t.lines.forEach(function (l) {
      if (l === '') { pane.append(h('div', { class: 'pbreak' })); return; }
      n++;
      pane.append(h('div', { class: 'ln' }, h('span', { class: 'no' + (n % 5 === 0 ? ' five' : '') }, String(n)), h('span', {}, lineNodes(l, opts.gloss ? t.gloss : null, used))));
    });
    pane.append(h('p', { class: 'small muted meta' }, '(' + t.words + ' words)'));
    if (opts.gloss) pane.append(h('p', { class: 'small muted meta' }, 'Gepunktet unterstrichene Wörter kannst du antippen – wie ein Mini-Wörterbuch.'));
    return pane;
  }
  function situation(t) {
    return h('div', { class: 'callout frame' }, h('strong', {}, 'Situation: '), t.situation);
  }

  /* ------------------------------------------------------------ Ansichten */
  function viewIntro() {
    var inp = h('input', { type: 'text', placeholder: 'Vor- und Nachname', value: LL.name(), style: 'min-width:260px', autocomplete: 'name' });
    inp.oninput = function () { LL.set('name', inp.value.trim()); };
    return h('div', {},
      pageHead('📖 Leseverstehen', 'Rezeption: 20 % deiner Abschlussprüfung. Hier trainierst du, englische Sachtexte gezielt auszuwerten und die Inhalte auf Deutsch wiederzugeben.'),
      h('div', { class: 'card' }, h('h3', {}, 'Dein Name'), h('p', { class: 'muted' }, 'Er erscheint auf deinem Finisher-Certificate.'), inp),
      h('div', { class: 'card' }, h('h2', {}, 'Was erwartet dich in der Prüfung?'),
        h('ul', {},
          h('li', {}, 'Ein englischer Sachtext mit 300–400 Wörtern und Zeilennummern, eingebettet in eine berufliche Situation.'),
          h('li', {}, 'Etwa sechs Fragen auf Deutsch, die du in ganzen Sätzen auf Deutsch beantwortest. Hinter jeder Frage steht die Punktzahl.'),
          h('li', {}, 'Die Fragen folgen dem Text und enthalten Operatoren wie nennen, beschreiben, erläutern, erklären.'),
          h('li', {}, 'Bearbeitungszeit: ca. 36 Minuten. Erlaubt ist ein Wörterbuch.'))),
      h('div', { class: 'card' }, h('h2', {}, 'So läuft dein Training'),
        h('div', { class: 'grid g3' },
          h('div', { class: 'callout' }, h('strong', {}, '1 · Vorbereiten'), h('p', { class: 'small' }, 'Lesestrategie und Antwort-Werkstatt: Was macht eine Antwort vollständig?')),
          h('div', { class: 'callout' }, h('strong', {}, '2 · Üben'), h('p', { class: 'small' }, 'Vier Texte mit englischen Aufgaben und Fragen im Prüfungsformat. Der letzte als echte Simulation.')),
          h('div', { class: 'callout' }, h('strong', {}, '3 · Weitermachen'), h('p', { class: 'small' }, 'Mit einem KI-Prompt beliebig viele neue Prüfungstexte erzeugen.'))),
        h('p', { class: 'muted small' }, 'Jede Aufgabe schaltet die nächste frei. Für richtige Antworten gibt es XP, für jeden Text eine Medaille.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { LL.set('l.intro', true); go('strategie'); } }, 'Los geht’s →')));
  }

  function viewStrategie() {
    var box = h('div', {}, pageHead('🧭 Strategie', 'Sechs Gewohnheiten, mit denen du Texte sicher auswertest.'));
    box.append(h('div', { class: 'grid g2' }, D.tips.map(function (t) { return h('div', { class: 'card' }, h('h3', {}, t.ico + ' ' + t.t), h('p', {}, t.d)); })));
    var done = 0, total = D.judge.length, info = h('div', { class: 'small muted' }, '0 von ' + total), fin = h('div', { class: 'row' });
    var card = h('div', { class: 'card accent' }, h('h2', {}, 'Check: Hilfreich oder Fehler?'), h('p', { class: 'muted' }, 'Beurteile jede Aussage. Wenn du daneben liegst, probierst du es nochmal.'), info);
    D.judge.forEach(function (j, k) {
      var fb = h('div', { class: 'fb' }), ok = false;
      var yes = h('button', { class: 'btn ghost small', type: 'button' }, '👍 Hilfreich');
      var no = h('button', { class: 'btn ghost small', type: 'button' }, '👎 Fehler');
      function ans(v) {
        if (ok) return;
        if (v === j.good) {
          ok = true; yes.disabled = no.disabled = true; fb.className = 'fb ok'; fb.textContent = '✔ ' + j.why; done++; LL.addXp(5);
          info.textContent = done + ' von ' + total;
          if (done === total) { LL.set('l.strategie', true); renderNav(); fin.append(h('button', { class: 'btn', type: 'button', onclick: function () { go('werkstatt'); } }, 'Weiter zur Antwort-Werkstatt →')); }
        } else { fb.className = 'fb bad'; fb.textContent = 'Überlege noch einmal. Was würde dir in der Prüfung helfen?'; }
      }
      yes.onclick = function () { ans(true); }; no.onclick = function () { ans(false); };
      card.append(h('div', { class: 'task' }, h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(k + 1)), j.s), h('div', { class: 'row' }, yes, no), fb));
    });
    card.append(fin);
    if (LL.get('l.strategie')) card.append(h('p', { class: 'pill ok' }, '✔ bereits abgeschlossen'));
    box.append(card);
    return box;
  }

  function viewWerkstatt() {
    var box = h('div', {}, pageHead('🛠️ Antwort-Werkstatt', 'Was die Frage verlangt – und wie eine Antwort aussieht, die alle Punkte bringt.'));
    var parts = 1 + D.workshop.length, doneParts = 0, fin = h('div', { class: 'row' });
    function partDone() {
      doneParts++;
      if (doneParts === parts) { LL.set('l.werkstatt', true); renderNav(); fin.append(h('button', { class: 'btn', type: 'button', onclick: function () { go('t1'); } }, 'Weiter zu Text 1 →')); }
    }
    /* A: Operatoren */
    var defs = LL.shuffle(D.operators.map(function (o) { return o[1]; }));
    var sels = [], fbA = h('div', { class: 'fb' }), triesA = 0;
    var rows = D.operators.map(function (o) {
      var s = h('select', { style: 'width:100%' }, h('option', { value: '' }, '– wählen –'), defs.map(function (d) { return h('option', { value: d }, d); }));
      sels.push(s); return h('tr', {}, h('td', {}, h('strong', {}, o[0])), h('td', {}, s));
    });
    var chkA = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    chkA.onclick = function () {
      var all = true;
      sels.forEach(function (s, k) { var ok = s.value === D.operators[k][1]; s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok && s.value !== ''); if (ok) s.disabled = true; else all = false; });
      if (all) { chkA.remove(); fbA.className = 'fb ok'; fbA.textContent = '✔ Genau. Merke: Je „höher“ der Operator, desto ausführlicher die Antwort.'; LL.addXp(triesA ? 8 : 15); partDone(); }
      else { triesA++; fbA.className = 'fb bad'; fbA.textContent = 'Noch nicht ganz. Grüne Felder stimmen.'; }
    };
    box.append(h('div', { class: 'card accent' }, h('h2', {}, 'A · Operatoren verstehen'), h('p', { class: 'muted' }, 'Ordne jedem Operator zu, was er von dir verlangt.'),
      h('table', { class: 't' }, rows), h('div', { class: 'row', style: 'margin-top:10px' }, chkA), fbA));
    /* B: Welche Antwort bringt alle Punkte? */
    box.append(h('div', { class: 'card' }, h('h2', {}, 'B · Welche Antwort bringt alle Punkte?'), h('p', { class: 'muted' }, 'Lies den kurzen Text und die Frage. Wähle die Antwort, die in der Prüfung die volle Punktzahl bekäme.')));
    D.workshop.forEach(function (w, k) {
      var fb = h('div', { class: 'fb' }), ok = false, tries = 0;
      var opts = w.answers.map(function (a, j) {
        var b = h('button', { class: 'opt', type: 'button' }, a[0]);
        b.onclick = function () {
          if (ok || b.disabled) return;
          if (j === w.correct) { ok = true; b.classList.add('ok'); opts.forEach(function (x) { x.disabled = true; }); fb.className = 'fb ok'; fb.textContent = '✔ ' + a[1]; LL.addXp(tries ? 5 : 10); partDone(); }
          else { tries++; b.classList.add('bad'); b.disabled = true; fb.className = 'fb bad'; fb.textContent = '✘ ' + a[1]; }
        };
        return b;
      });
      box.append(h('div', { class: 'task' }, h('div', { class: 'script' }, w.text), h('div', { class: 'q', style: 'margin-top:10px' }, h('span', { class: 'qnum' }, String(k + 1)), w.q), opts, fb));
    });
    box.append(h('div', { class: 'card' }, h('h3', {}, '✅ Checkliste für jede Antwort'),
      h('ul', {}, h('li', {}, 'Deutsch, ganze Sätze, eigene Worte'), h('li', {}, 'Operator erfüllt (aufzählen, beschreiben, erläutern, erklären)'),
        h('li', {}, 'So viele Inhaltspunkte wie Punkte hinter der Frage'), h('li', {}, 'Zahlen, Namen, Gründe genau übernommen'), h('li', {}, 'Verständlich ohne den Text'))));
    box.append(fin);
    if (LL.get('l.werkstatt')) box.append(h('p', { class: 'pill ok' }, '✔ bereits abgeschlossen'));
    return box;
  }

  /* ---- Text-Ansicht ---- */
  var PART_LABEL = {
    pre: function (t) { return t.flow[0] === 'pre' ? '🔤 Vorentlastung' : '🔤 Wortschatz-Check'; },
    en: function (t) { return t.flow[0] === 'en' || t.flow.indexOf('en') < t.flow.indexOf('de') ? '🇬🇧 English tasks' : '🇬🇧 Vertiefung · English tasks'; },
    de: function (t) { return t.simulation ? '⏱ Prüfungssimulation' : '🇩🇪 Prüfungsformat (Deutsch)'; },
    rv: function () { return '🔍 Rückblick'; }
  };
  var textPart = {};

  function viewText(t) {
    var box = h('div');
    box.append(h('div', { class: 'card accent' },
      h('div', { class: 'row' }, h('span', { class: 'pill' }, 'Text ' + t.num), h('span', { class: 'pill' }, t.level), h('span', { class: 'pill' }, t.words + ' Wörter'), textDone(t) ? h('span', { class: 'pill ok' }, '✔ geschafft') : null),
      h('h1', { style: 'margin-top:8px' }, t.title), h('p', { class: 'muted' }, t.topic),
      t.simulationNote ? h('div', { class: 'callout' }, t.simulationNote) : null));
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    box.append(tabs, panel);
    function unlocked(p) {
      if (LL.lk) return true;
      if (p === 'rv') return textDone(t);
      var i = t.flow.indexOf(p); return i === 0 || !!LL.get('l.' + t.id + '.' + t.flow[i - 1]);
    }
    function drawTabs() {
      tabs.innerHTML = '';
      t.flow.forEach(function (p) {
        tabs.append(h('button', { type: 'button', class: (textPart[t.id] === p ? 'cur ' : '') + (LL.get('l.' + t.id + '.' + p) ? 'done' : ''), disabled: !unlocked(p),
          onclick: function () { show(p); } }, (LL.get('l.' + t.id + '.' + p) ? '✔ ' : '') + PART_LABEL[p](t)));
      });
    }
    function next() { for (var i = 0; i < t.flow.length; i++) if (!LL.get('l.' + t.id + '.' + t.flow[i]) && unlocked(t.flow[i])) return t.flow[i]; return null; }
    function show(p) {
      stopTimer();
      textPart[t.id] = p; drawTabs(); panel.innerHTML = '';
      var practice = !!LL.get('l.' + t.id + '.' + p);
      if (practice && p !== 'rv') panel.append(h('div', { class: 'fb info' }, '✔ Diesen Teil hast du schon geschafft. Du übst jetzt noch einmal ohne XP.'));
      var onFinish = function (extra) {
        stopTimer();
        if (!practice) {
          LL.set('l.' + t.id + '.' + p, true);
          if (extra && extra.hasScore && p === 'de') { LL.set('l.' + t.id + '.deScore', extra.score); LL.set('l.' + t.id + '.deMax', extra.max); }
          LL.addXp(15);
        }
        renderNav(); drawTabs();
        var card = h('div', { class: 'card accent' });
        if (extra && extra.hasScore && p === 'de') card.append(h('h3', {}, 'Ergebnis: ' + extra.score + ' von ' + extra.max + ' Punkten'), h('p', {}, levelText(extra.score / extra.max)));
        else card.append(h('h3', {}, '✔ Teil geschafft'));
        var n = next();
        if (n) card.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { show(n); } }, 'Weiter: ' + PART_LABEL[n](t) + ' →')));
        if (textDone(t) && !n) {
          var nx = D.texts[t.num];
          card.append(h('p', {}, medal(t) + ' Text ' + t.num + ' ist abgeschlossen.'));
          card.append(h('div', { class: 'row' }, nx ? h('button', { class: 'btn', type: 'button', onclick: function () { go(nx.id); } }, 'Zu Text ' + nx.num + ' →') : h('button', { class: 'btn', type: 'button', onclick: function () { go('cert'); } }, 'Zum Zertifikat →')));
        }
        panel.append(card); card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      if (p === 'pre') panel.append(buildPre(t, practice, onFinish));
      if (p === 'en') panel.append(buildEn(t, practice, onFinish));
      if (p === 'de') panel.append(buildDe(t, practice, onFinish));
      if (p === 'rv') panel.append(buildRv(t, practice, onFinish));
    }
    show(textPart[t.id] || next() || t.flow[0]);
    return box;
  }
  function levelText(r) {
    if (r >= 0.85) return '🌟 Prüfungsreif. So darf es in der Prüfung aussehen.';
    if (r >= 0.65) return '👍 Fast da. Schau dir die fehlenden Inhaltspunkte an: Waren es Zahlen, Gründe oder ein zu knapper Operator?';
    return '🔁 Lies die Musterlösungen noch einmal und vergleiche, welche Informationen bei dir gefehlt haben. Wiederhole den Text in ein paar Tagen.';
  }
  function medal(t) {
    var s = LL.get('l.' + t.id + '.deScore'), m = LL.get('l.' + t.id + '.deMax');
    if (!m) return '🏅'; var r = s / m; return r >= 0.85 ? '🥇' : (r >= 0.65 ? '🥈' : '🥉');
  }

  function vocabCard(t, post, practice, fin) {
    var german = LL.shuffle(t.vocab.map(function (v) { return v[1]; }));
    var sels = [], fb = h('div', { class: 'fb' }), tries = 0;
    var rows = t.vocab.map(function (v) {
      var s = h('select', {}, h('option', { value: '' }, '– wählen –'), german.map(function (g) { return h('option', { value: g }, g); }));
      sels.push(s); return h('tr', {}, h('td', {}, h('strong', {}, v[0])), h('td', {}, s));
    });
    var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
    chk.onclick = function () {
      var all = true;
      sels.forEach(function (s, k) { var ok = s.value === t.vocab[k][1]; s.classList.toggle('ok', ok); s.classList.toggle('bad', !ok && s.value !== ''); if (ok) s.disabled = true; else all = false; });
      if (all) { chk.remove(); fb.className = 'fb ok'; fb.textContent = '✔ Alle richtig!'; if (!practice) LL.addXp(tries ? 8 : 15); fin(); }
      else { tries++; fb.className = 'fb bad'; fb.textContent = 'Grüne Felder stimmen. Die roten noch einmal überdenken.'; }
    };
    return h('div', { class: 'card' }, h('h2', {}, post ? 'Wortschatz-Check' : 'Wichtige Wörter'),
      h('p', { class: 'muted' }, post ? 'Sichere dir die wichtigsten Begriffe aus dem Text.' : 'Diese Begriffe kommen im Text vor. Ordne zu, bevor du liest.'),
      h('table', { class: 't' }, rows), h('div', { class: 'row', style: 'margin-top:10px' }, chk), fb);
  }

  function buildPre(t, practice, fin) {
    var post = t.flow[0] !== 'pre';
    var box = h('div');
    if (post || !t.predict) { box.append(vocabCard(t, true, practice, function () { fin({}); })); return box; }
    box.append(h('div', { class: 'card' }, h('h2', {}, 'Schritt 1 · Vorhersage'), h('p', { class: 'muted' }, 'Bevor du liest: Was verraten Überschrift und Textanfang?'),
      h('div', { class: 'script' }, h('div', { class: 'headline-only' }, t.headline), h('p', {}, t.numbered[0] + ' ' + t.numbered[1] + ' …'))));
    var holder = h('div');
    box.append(renderTasks([t.predict], { practice: practice, onAllDone: function () {
      holder.append(vocabCard(t, false, practice, function () { fin({}); }));
    } }), holder);
    return box;
  }

  function buildEn(t, practice, fin) {
    var box = h('div');
    box.append(situation(t));
    box.append(h('div', { class: 'split' }, textPane(t, { gloss: true }),
      h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'English tasks'), h('p', { class: 'small muted' }, 'Die Aufgaben folgen dem Text. Bei True/False gibst du zusätzlich die Zeile an, in der der Beleg steht.')),
        renderTasks(t.en, { practice: practice, onAllDone: function () { fin({}); } }))));
    return box;
  }

  function buildDe(t, practice, fin) {
    var box = h('div');
    var items = t.de.map(function (q) {
      var p = q.points.reduce(function (a, x) { return a + x[1]; }, 0);
      return { type: 'sap', q: q.q + ' (' + p + ' P.)', minWords: q.minWords, model: q.model, points: q.points };
    });
    var head = h('div', { class: 'card' }, h('h3', {}, 'Aufgabe'), h('p', {}, D.taskDe),
      h('p', { class: 'small muted' }, 'Leseverstehen · ' + t.maxPts + ' Punkte · Bearbeitungszeit ca. 36 Min.'));
    function body() {
      return h('div', { class: 'split' }, textPane(t, { gloss: !t.simulation }),
        h('div', {}, renderTasks(items, { practice: practice, onAllDone: function (r) { fin(r); } })));
    }
    box.append(situation(t), head);
    if (t.simulation && !LL.lk) {
      var tm = h('span', { class: 'timer' }, '36:00');
      var startCard = h('div', { class: 'card accent' }, h('h2', {}, 'Bereit für die Simulation?'),
        h('ul', {}, h('li', {}, 'Du hast 36 Minuten. Die Uhr läuft, sobald du startest.'), h('li', {}, 'Kein Klick-Wörterbuch. In der Prüfung hast du ein richtiges Wörterbuch – nimm gern deins dazu.'),
          h('li', {}, 'Lies zuerst die Fragen, dann den Text. Markiere Fundstellen.'), h('li', {}, 'Antworte auf Deutsch in ganzen Sätzen. Erst danach vergleichst du mit den Musterlösungen.')));
      var start = h('button', { class: 'btn', type: 'button' }, '⏱ Simulation starten');
      start.onclick = function () {
        startCard.replaceWith(h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, 'Restzeit:'), tm, h('span', { class: 'small muted' }, 'Wenn die Zeit um ist, darfst du hier trotzdem zu Ende schreiben.'))));
        box.append(body());
        var end = Date.now() + 36 * 60000;
        stopTimer();
        activeTimer = setInterval(function () {
          var s = Math.round((end - Date.now()) / 1000);
          if (s <= 0) { tm.textContent = '0:00 – Zeit abgelaufen'; tm.classList.add('over'); stopTimer(); LL.toast('⏰ Die 36 Minuten sind um'); return; }
          tm.textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
        }, 1000);
      };
      startCard.append(h('div', { class: 'row' }, start));
      box.append(startCard);
    } else box.append(body());
    return box;
  }

  function buildRv(t, practice, fin) {
    var box = h('div');
    var checks = [
      ['Ich habe Stellen im Text nicht gefunden', 'Notiere beim Lesen zu jeder Frage die Zeile. Die Fragen folgen dem Text, also such zwischen den Fundstellen der Nachbarfragen.'],
      ['Mir fehlten Inhaltspunkte', 'Zähl vor dem Schreiben: Wie viele Punkte gibt es? Sammle so viele Informationen aus der Fundstelle, bevor du formulierst.'],
      ['Ich habe zu wörtlich übersetzt', 'Lies den Satz, schau weg und sag dir auf Deutsch, was gemeint ist. Dann schreibst du es auf.'],
      ['Unbekannte Wörter haben mich aufgehalten', 'Schlag nur nach, was du für eine Frage brauchst. Oft erklärt der Rest des Satzes das Wort.'],
      ['Nichts davon – es lief gut', 'Prima! Probier als Nächstes einen neuen Text im KI-Training, gern auf schwierigerem Niveau.']
    ];
    var res = h('div', { class: 'fb info', style: 'display:none' });
    var r = h('div', { class: 'card' }, h('h2', {}, 'Rückblick'), h('p', { class: 'muted' }, 'Was ist dir bei diesem Text schwergefallen?'));
    checks.forEach(function (x) { r.append(h('button', { class: 'opt', type: 'button', onclick: function () { res.style.display = 'block'; res.textContent = '💡 ' + x[1]; } }, x[0])); });
    r.append(res);
    var s = LL.get('l.' + t.id + '.deScore'), m = LL.get('l.' + t.id + '.deMax');
    if (m) r.append(h('p', {}, 'Dein Ergebnis im Prüfungsformat: ' + medal(t) + ' ' + s + ' von ' + m + ' Punkten.'));
    var ok = h('button', { class: 'btn', type: 'button' }, 'Rückblick abschließen ✔');
    ok.onclick = function () { ok.remove(); fin({}); };
    if (!practice) r.append(h('div', { class: 'row', style: 'margin-top:10px' }, ok));
    box.append(r);
    return box;
  }

  /* ---- KI-Training ---- */
  function viewKi() {
    var box = h('div', {}, pageHead('🤖 KI-Training', 'Mit deiner eigenen KI beliebig viele neue Lesetexte im Prüfungsformat erzeugen. Wähle aus, kopiere den Prompt und füge ihn bei deiner KI ein.'));
    var topic = h('select', {}, D.aiThemes.map(function (t) { return h('option', { value: t }, t); }));
    var kind = h('select', {}, ['newspaper article', 'magazine article', 'company blog post', 'interview', 'report'].map(function (t) { return h('option', { value: t }, t); }));
    var lvl = h('select', {}, h('option', { value: 'B1' }, 'B1'), h('option', { value: 'B2', selected: true }, 'B2'));
    var fmt = h('select', {}, h('option', { value: 'de' }, 'Prüfungsformat: 6 Fragen auf Deutsch, Antworten auf Deutsch'), h('option', { value: 'en' }, 'English: True/False mit Zeile, Multiple Choice, offene Fragen'));
    var focus = h('select', {}, ['ausgewogen', 'viele Zahlen und Fakten', 'Gründe und Folgen (erklären, erläutern)', 'Meinungen verschiedener Personen'].map(function (t) { return h('option', { value: t }, t); }));
    var out = h('textarea', { readonly: true, rows: 18, style: 'font-size:.88rem' });
    function build() {
      var q = fmt.value === 'de'
        ? '6 Fragen auf Deutsch mit Operatoren (nennen, beschreiben, erläutern, erklären) und der Punktzahl in Klammern, insgesamt 20 Punkte. Ich beantworte sie auf Deutsch in ganzen Sätzen'
        : '8 Aufgaben auf Englisch: True/False mit Angabe der Belegzeile, Multiple Choice und zwei offene Fragen, die ich in eigenen Worten beantworte';
      out.value =
'Du bist mein Prüfungstrainer für das Leseverstehen im Fach Englisch (Abschlussprüfung Höhere Handelsschule, Niveau ' + lvl.value + '). Wir üben Schritt für Schritt.\n\n' +
'AUFGABE\n' +
'1. Schreibe eine kurze Situation auf Englisch (2–3 Sätze): Ich arbeite in einem Unternehmen und soll für meine Vorgesetzte oder meinen Vorgesetzten einen Text auswerten. Thema: "' + topic.value + '".\n' +
'2. Schreibe dazu einen englischen Text (Textsorte: ' + kind.value + ', 300–400 Wörter, Niveau ' + lvl.value + ', Schwerpunkt: ' + focus.value + '). Gib dem Text eine Überschrift. Nummeriere die Zeilen (ca. 12–15 Wörter pro Zeile, Nummer am Zeilenanfang) und nenne am Ende die Wortzahl.\n' +
'3. Schreibe ' + q + '. Die Fragen folgen genau der Reihenfolge des Textes.\n' +
'4. Gib Situation, Text und Fragen aus. Gib noch KEINE Lösungen.\n\n' +
'ABLAUF\n' +
'- Ich bearbeite die Aufgaben in maximal 36 Minuten und schicke dir meine Antworten.\n' +
'- Dann korrigierst du: zuerst kurz meine Stärken, danach höchstens 2–3 Verbesserungspunkte. Gib für jede Frage an, wie viele Punkte ich bekommen hätte und warum, und zeige eine Musterlösung mit den erwarteten Inhaltspunkten.\n' +
'- Achte besonders darauf, ob ich vollständig, in eigenen Worten und passend zum Operator geantwortet habe – oder nur abgeschrieben bzw. zu knapp geantwortet habe.\n' +
'- Biete mir am Ende an: einen neuen Text, einen schwierigeren Text oder eine gezielte Übung zu der Frageart, bei der ich die meisten Punkte verloren habe.\n\n' +
'WICHTIG: Bleib realistisch am Prüfungsformat, verrate keine Lösungen vor meinen Antworten und schreibe keine Antworten für mich.';
    }
    [topic, kind, lvl, fmt, focus].forEach(function (s) { s.onchange = build; }); build();
    var copy = h('button', { class: 'btn', type: 'button' }, '📋 Prompt kopieren');
    copy.onclick = function () {
      var ok = function () { LL.toast('Kopiert'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out.value).then(ok, function () { out.select(); document.execCommand('copy'); ok(); });
      else { out.select(); try { document.execCommand('copy'); ok(); } catch (e) { LL.toast('Markiere den Text und kopiere ihn von Hand'); } }
      LL.set('l.ki', true); renderNav();
    };
    function lab(t, el) { return h('label', { style: 'display:block;margin:8px 0' }, h('div', { class: 'small muted' }, t), el); }
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Prompt zusammenstellen'),
      h('div', { class: 'grid g2' }, lab('Thema', topic), lab('Textsorte', kind), lab('Niveau', lvl), lab('Aufgabenformat', fmt), lab('Schwerpunkt', focus))),
      h('div', { class: 'card accent' }, h('h3', {}, 'Dein Prompt'), out, h('div', { class: 'row', style: 'margin-top:10px' }, copy)),
      h('div', { class: 'card' }, h('h3', {}, 'So gehst du vor'),
        h('ol', {}, h('li', {}, 'Prompt bei deiner KI einfügen. Du bekommst Situation, Text und Fragen.'), h('li', {}, 'Stell dir einen Timer auf 36 Minuten und bearbeite alles wie in der Prüfung – mit Wörterbuch, ohne Übersetzer.'),
          h('li', {}, 'Schick deine Antworten an die KI und lass dich korrigieren.'), h('li', {}, 'Nimm das nächste Thema oder ein höheres Niveau.')),
        h('p', { class: 'small muted' }, 'Hinweis: KI kann Fehler machen. Wenn dir eine Musterlösung seltsam vorkommt, prüfe sie am Text oder frag deine Lehrkraft.')));
    return box;
  }

  function viewFaq() {
    LL.set('l.faq', true);
    var box = h('div', {}, pageHead('❓ FAQ', 'Häufige Fragen rund ums Leseverstehen.'));
    D.faq.forEach(function (f) { box.append(h('details', { class: 'faq' }, h('summary', {}, f[0]), h('p', {}, f[1]))); });
    return box;
  }

  function viewCert() {
    LL.set('l.certSeen', true);
    var nameIn = h('input', { type: 'text', placeholder: 'Dein Name', value: LL.name(), style: 'min-width:240px' });
    var nm = h('div', { class: 'nm' }, LL.name() || '…');
    nameIn.oninput = function () { LL.set('name', nameIn.value.trim()); nm.textContent = nameIn.value.trim() || '…'; };
    var date = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    var badges = h('div', { class: 'badges' }, D.texts.map(function (t) {
      var s = LL.get('l.' + t.id + '.deScore'), m = LL.get('l.' + t.id + '.deMax');
      return h('div', { class: 'badge' }, h('div', { style: 'font-size:1.6rem' }, medal(t)), h('strong', {}, 'Text ' + t.num), h('div', { class: 'small muted' }, t.title), m ? h('div', { class: 'small' }, s + ' / ' + m + ' Punkte') : null);
    }));
    var logo = h('img', { src: 'bks-logo.png', alt: 'BKS', style: 'height:84px' });
    logo.onerror = function () { logo.replaceWith(h('strong', { style: 'color:var(--bks);font-size:1.4rem' }, 'BKS')); };
    return h('div', {},
      h('div', { class: 'card noprint' }, h('h3', {}, 'Dein Name auf dem Zertifikat'), nameIn),
      h('div', { class: 'cert' },
        h('div', { class: 'row', style: 'justify-content:center;gap:8px' }, logo, h('span', { class: 'slg' }, 'SLG')),
        h('h1', {}, 'Finisher-Certificate'), h('p', {}, 'Leseverstehen · Abschlussprüfung Englisch'), nm,
        h('p', {}, 'hat alle vier Leseverstehen-Trainings erfolgreich abgeschlossen.'), badges,
        h('p', { class: 'muted' }, '⭐ ' + LL.xp() + ' XP · ' + date)),
      h('div', { class: 'row noprint', style: 'margin-top:14px' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, '🖨️ Drucken / als PDF speichern'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { go('ki'); } }, 'Weiter mit KI-Training')));
  }

  /* ---- Lehrkraft-Schlüssel ---- */
  function viewLk() {
    var box = h('div', { class: 'key' }, pageHead('🔑 Lösungsschlüssel (Lehrkraft)', 'Alle Lösungen, Belegzeilen, Musterantworten und Punkte. Texte, Personen und Firmen sind selbst verfasst bzw. erfunden.'));
    box.append(h('div', { class: 'card noprint' }, h('h3', {}, 'Werkzeuge'),
      h('div', { class: 'row' },
        h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, '🖨️ Schlüssel drucken / als PDF'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () {
          if (window.confirm('Den gespeicherten Schülerfortschritt in diesem Browser löschen? (Praktisch an Schul-PCs)')) { LL.resetStudent(); LL.toast('Schülerfortschritt gelöscht'); }
        } }, 'Schülerfortschritt in diesem Browser zurücksetzen')),
      h('p', { class: 'small muted' }, 'Hinweis: Die Lehrkraft-Ansicht ist nur ein Gelegenheitsschutz. Auf einer öffentlichen Seite sind Lösungen im Quelltext grundsätzlich auffindbar.')));
    box.append(h('div', { class: 'card' }, h('h2', {}, 'Strategie-Check'),
      h('table', { class: 't' }, D.judge.map(function (j) { return h('tr', {}, h('td', {}, j.s), h('td', {}, (j.good ? '👍 hilfreich' : '👎 Fehler') + ' – ' + j.why)); }))));
    box.append(h('div', { class: 'card' }, h('h2', {}, 'Antwort-Werkstatt'),
      h('table', { class: 't' }, D.operators.map(function (o) { return h('tr', {}, h('td', {}, o[0]), h('td', {}, o[1])); })),
      D.workshop.map(function (w, k) { return h('div', { style: 'margin-top:10px' }, h('strong', {}, (k + 1) + '. ' + w.q), h('div', { class: 'answer' }, w.answers[w.correct][0])); })));
    D.texts.forEach(function (t) {
      var c = h('div', { class: 'card accent' },
        h('h2', {}, 'Text ' + t.num + ' · ' + t.headline + ' (' + t.level + ', ' + t.words + ' Wörter)'),
        h('p', { class: 'small muted' }, 'Reihenfolge: ' + t.flow.join(' → ') + (t.simulation ? '  (Prüfungssimulation zuerst, 36 Min.)' : '')),
        situation(t),
        h('details', { class: 'faq' }, h('summary', {}, 'Text mit Zeilennummern'), textPane(t, {})),
        h('h3', { style: 'margin-top:14px' }, 'Wortschatz'),
        h('table', { class: 't' }, t.vocab.map(function (v) { return h('tr', {}, h('td', {}, v[0]), h('td', {}, v[1])); })));
      if (t.predict) c.append(h('h3', { style: 'margin-top:14px' }, 'Vorhersage'), h('div', {}, h('strong', {}, t.predict.q), solEl(t.predict)));
      c.append(h('h3', { style: 'margin-top:14px' }, 'English tasks'));
      t.en.forEach(function (it, i) { c.append(h('div', { style: 'margin:8px 0' }, h('strong', {}, (i + 1) + '. ' + it.q.replace(/\{\{\d+\}\}/g, '___')), solEl(it))); });
      c.append(h('h3', { style: 'margin-top:14px' }, 'Prüfungsformat · Fragen auf Deutsch (' + t.maxPts + ' P.)'));
      t.de.forEach(function (q, i) {
        var p = q.points.reduce(function (a, x) { return a + x[1]; }, 0);
        c.append(h('div', { style: 'margin:8px 0' }, h('strong', {}, (i + 1) + '. ' + q.q + ' (' + p + ' P.)'), solEl({ type: 'sap', model: q.model, points: q.points })));
      });
      box.append(c);
    });
    return box;
  }

  /* ------------------------------------------------------------ Navigation */
  function renderNav() {
    navEl.innerHTML = '';
    STEPS.forEach(function (s) {
      if (s.sep) { navEl.append(h('div', { class: 'sep' }, s.sep)); return; }
      if (s.lk && !LL.lk) return;
      var lock = isLocked(s.id), done = isDone(s.id);
      navEl.append(h('button', { type: 'button', title: s.t, class: (cur === s.id ? 'cur ' : '') + (done ? 'done' : ''), disabled: lock, onclick: function () { go(s.id); } },
        h('span', { class: 'ico' }, done ? '✓' : (lock ? '🔒' : s.ico)), h('span', {}, s.t)));
    });
  }
  function renderMain() {
    mainEl.innerHTML = '';
    if (isLocked(cur) || (cur === 'lk' && !LL.lk)) cur = 'intro';
    var t = textById(cur);
    layoutEl.classList.toggle('compact', !!t); document.body.classList.toggle('wide', !!t);
    var v = cur === 'intro' ? viewIntro() : cur === 'strategie' ? viewStrategie() : cur === 'werkstatt' ? viewWerkstatt() :
      t ? viewText(t) : cur === 'ki' ? viewKi() : cur === 'faq' ? viewFaq() : cur === 'lk' ? viewLk() : viewCert();
    mainEl.append(v);
  }

  document.body.classList.add('f-lesen');
  LL.header({ title: 'Leseverstehen' });
  navEl = h('nav', { class: 'nav' }); mainEl = h('main');
  var layoutEl = h('div', { class: 'layout' }, navEl, mainEl);
  app.append(layoutEl);
  renderNav(); renderMain();
})();
