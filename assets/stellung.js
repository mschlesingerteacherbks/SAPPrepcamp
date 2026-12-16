/* Engine Stellungnahme */
(function () {
  var h = LL.h, D = window.STELLUNG;
  var renderTasks = LL.tasks.renderTasks, solEl = LL.tasks.solEl, countWords = LL.tasks.words;
  var app = document.getElementById('app');
  var STEPS = [
    { id: 'intro', ico: 'flag', t: 'Start' },
    { id: 'strategie', ico: 'compass', t: 'Strategie' },
    { sep: 'Bausteine' },
    { id: 'aufgabe', ico: 'target', t: 'Aufgabe entschlüsseln' },
    { id: 'argumente', ico: 'scale', t: 'Argumente finden' },
    { id: 'leiter', ico: 'ladder', t: 'Argumente ausbauen' },
    { id: 'sprache', ico: 'link', t: 'Sprache & Struktur' },
    { id: 'bewerten', ico: 'eye', t: 'Bewerten lernen' },
    { sep: 'Schreiben' },
    { id: 's1', ico: '1', t: 'Vier-Tage-Woche' },
    { id: 's2', ico: '2', t: 'Influencer' },
    { id: 's3', ico: '3', t: 'KI-Chatbot' },
    { sep: 'Mehr' },
    { id: 'ki', ico: 'spark', t: 'KI-Training' },
    { id: 'faq', ico: 'help', t: 'FAQ' },
    { id: 'cert', ico: 'award', t: 'Zertifikat' },
    { id: 'lk', ico: 'key', t: 'Lösungsschlüssel', lk: true }
  ];
  var cur = LL.get('s.cur', 'intro');
  var navEl, mainEl, layoutEl, activeTimer = null;

  function scen(id) { return D.scenarios.filter(function (s) { return s.id === id; })[0]; }
  function isDone(id) { if (scen(id)) return !!LL.get('s.done.' + id); return id === 'cert' ? !!LL.get('s.certSeen') : !!LL.get('s.' + id); }
  function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
  function go(id) { stopTimer(); cur = id; LL.set('s.cur', id); renderNav(); renderMain(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function pageHead(ic, title, sub) { return LL.hero(ic, title, sub); }
  function nextBtn(id, label) { return h('button', { class: 'btn', type: 'button', onclick: function () { go(id); } }, label + ' →'); }
  function medal(id, size) { var s = LL.get('s.' + id + '.score'), m = LL.get('s.' + id + '.max'); return LL.medal(m ? s / m : null, size); }
  function copyText(txt) {
    var ok = function () { LL.toast('Kopiert'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
    function fallback() { var ta = h('textarea', {}); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { LL.toast('Bitte von Hand kopieren'); } ta.remove(); }
  }
  function download(name, txt) {
    var a = h('a', { href: URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })), download: name });
    document.body.append(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ------------------------------------------------------------ Text-Check */
  function analyze(text) {
    var t = String(text || '').replace(/[’‘]/g, "'");
    var low = t.toLowerCase();
    var paras = t.split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
    var conns = D.connectors.filter(function (c) { return new RegExp('(^|[^a-z])' + c.replace(/ /g, '\\s+') + '([^a-z]|$)').test(low); });
    var contr = (t.match(/\b[a-z]+(n't|'re|'ve|'ll|'m|'d)\b/gi) || []).concat(t.match(/\b(it|that|there|what|he|she|let|who|everybody|everyone|nobody)'s\b/gi) || []);
    var slang = t.match(/\b(gonna|wanna|gotta|kinda|stuff|guys|kids|okay|ok|cool|awesome|super|totally|yeah|honestly|loads of|lots of)\b/gi) || [];
    var reasons = (low.match(/\b(because|since|as a result|due to|this means|therefore|which means|so that|this is why|as|for example|for instance|if)\b|, so\b/g) || []).length;
    var opRe = /\b(in my opinion|in my view|i think|i believe|personally|i am convinced|i suggest)\b/i;
    var opIdx = []; paras.forEach(function (p, i) { if (opRe.test(p)) opIdx.push(i); });
    var uniq = function (a) { var o = {}; return a.map(function (x) { return x.toLowerCase(); }).filter(function (x) { return o[x] ? false : (o[x] = 1); }); };
    return { words: countWords(t), paras: paras.length, conns: conns, contr: uniq(contr), slang: uniq(slang), reasons: reasons,
      opLast: opIdx.indexOf(paras.length - 1) >= 0 && paras.length > 1, opEarly: opIdx.filter(function (i) { return i < paras.length - 1; }).length > 0,
      excl: (t.match(/!/g) || []).length };
  }
  function checkRows(a, full) {
    var rows = [];
    function r(status, label, detail) { rows.push(h('div', { class: 'crow' }, h('span', { class: 'dot ' + status }), h('div', {}, h('strong', {}, label), detail ? h('div', { class: 'small muted' }, detail) : null))); }
    r(a.words >= 200 ? 'ok' : a.words >= 150 ? 'warn' : (a.words ? 'bad' : ''), 'Wörter: ' + a.words, 'Richtwert: mindestens 200');
    if (!full) return rows;
    r(a.paras >= 6 ? 'ok' : a.paras >= 3 ? 'warn' : (a.words ? 'bad' : ''), 'Absätze: ' + a.paras, 'Einleitung + ein Absatz pro Argument + Schluss (bei 2 + 2 Argumenten also mindestens 6)');
    r(a.conns.length >= 6 ? 'ok' : a.conns.length >= 3 ? 'warn' : (a.words ? 'bad' : ''), 'Konnektoren: ' + a.conns.length + ' verschiedene', a.conns.length ? a.conns.join(' · ') : 'z. B. First of all, In addition, On the other hand, To sum up');
    r(a.reasons >= 5 ? 'ok' : a.reasons >= 3 ? 'warn' : (a.words ? 'bad' : ''), 'Begründungen & Beispiele: ' + a.reasons, 'because, since, due to, as a result, for example … – pro Argument mindestens eine');
    r(a.contr.length ? 'bad' : (a.words ? 'ok' : ''), a.contr.length ? 'Kurzformen gefunden' : 'Keine Kurzformen', a.contr.length ? a.contr.join(' · ') + ' → ausschreiben (do not, it is …)' : '');
    r(a.slang.length ? 'bad' : (a.words ? 'ok' : ''), a.slang.length ? 'Umgangssprache gefunden' : 'Keine typische Umgangssprache', a.slang.length ? a.slang.join(' · ') : '');
    r(!a.words ? '' : a.opEarly ? 'warn' : a.opLast ? 'ok' : (a.words > 80 ? 'bad' : ''), a.opEarly ? 'Meinung steht schon im Hauptteil' : a.opLast ? 'Meinung am Schluss' : 'Noch keine Meinung am Schluss', a.opEarly ? 'Formulierungen wie „In my opinion“ oder „I think“ gehören in den letzten Absatz.' : 'z. B. In my opinion, … because …');
    if (a.excl) r('warn', 'Ausrufezeichen: ' + a.excl, 'In einer Stellungnahme besser vermeiden.');
    return rows;
  }

  /* ------------------------------------------------------------ Editor-Bausteine */
  var lastField = null;
  function insertAt(ta, txt) {
    if (!ta || ta.disabled) { LL.toast('Klicke zuerst in ein Textfeld'); return; }
    var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value;
    var pre = v.slice(0, s), add = txt.replace(/ …$/, ' ').replace(/^… /, '');
    if (pre && !/[\s\n]$/.test(pre)) add = ' ' + add;
    ta.value = pre + add + v.slice(e); ta.focus(); ta.selectionStart = ta.selectionEnd = (pre + add).length;
    ta.dispatchEvent(new Event('input'));
  }
  function phraseBar(open) {
    var bar = h('div', { class: 'phrasebar' });
    D.phrases.forEach(function (g) {
      bar.append(h('div', { class: 'pgroup' }, g[0]));
      g[1].forEach(function (p) { bar.append(h('button', { type: 'button', title: 'Einfügen', onmousedown: function (e) { e.preventDefault(); }, onclick: function () { insertAt(lastField, p); } }, p)); });
    });
    return h('details', { class: 'card', open: !!open }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Redemittel – antippen zum Einfügen (Platzhalter … danach ersetzen)'), bar);
  }
  function track(ta) { ta.addEventListener('focus', function () { lastField = ta; }); return ta; }

  /* ------------------------------------------------------------ Ansichten: Start, Strategie */
  function viewIntro() {
    var inp = h('input', { type: 'text', placeholder: 'Vor- und Nachname', value: LL.name(), style: 'min-width:260px', autocomplete: 'name' });
    inp.oninput = function () { LL.set('name', inp.value.trim()); };
    return h('div', {},
      pageHead('chat', 'Stellungnahme', 'Produktion: 20 % deiner Abschlussprüfung. Du schreibst aus einer beruflichen Rolle heraus eine ausgewogene Stellungnahme auf Englisch.'),
      h('div', { class: 'card' }, h('h3', {}, 'Dein Name'), h('p', { class: 'muted' }, 'Er erscheint auf deinem Finisher-Certificate.'), inp),
      h('div', { class: 'card' }, h('h2', {}, 'Was wird in der Prüfung verlangt?'),
        h('ul', {},
          h('li', {}, 'Eine Situation aus dem Berufsalltag gibt dir Rolle, Adressaten und Thema vor.'),
          h('li', {}, 'Aufbau: Einleitung aus der Situation – Argumente dafür und dagegen (je zwei bis drei, jedes begründet, jedes in einem eigenen Absatz) – eigene Meinung am Schluss.'),
          h('li', {}, 'Richtwert: mindestens 200 Wörter, formeller Ton. Erlaubt ist ein Wörterbuch.'))),
      h('div', { class: 'card' }, h('h2', {}, 'Ablauf'),
        LL.steps([['Bausteine', 'Aufgabe, Argumente, Sprache, Bewerten'], ['Schreiben', 'Drei Szenarien mit abnehmender Hilfe'], ['Weitermachen', 'KI-Feedback und neue Aufgaben']]),
        h('p', { class: 'muted small' }, 'Du kannst frei zwischen allen Bereichen wechseln; Erledigtes und deine Texte bleiben in diesem Browser gespeichert.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { LL.set('s.intro', true); go('strategie'); } }, 'Los geht’s →')));
  }

  function structureCard() {
    var rows = [
      ['Einleitung', 'Situation aufgreifen: Unternehmen, Plan, Frage. Neutral, ohne Meinung.', 'As Rheinwerk Logistics is considering …, this comment discusses whether …'],
      ['Pro 1–3', 'Je ein Absatz: Konnektor + Behauptung + Begründung + Beispiel oder Folge.', 'First of all, … This is because … As a result, …'],
      ['Contra 1–3', 'Gleicher Aufbau, eingeleitet mit einem Gegensatz-Konnektor.', 'On the other hand, … Another argument against … is …'],
      ['Schluss', 'Kurz zusammenfassen, dann Stellung beziehen: Welche der genannten Argumente wiegen schwerer? Keine neuen Argumente.', 'To sum up, … In my opinion, the advantages outweigh …, because …']
    ];
    return h('div', { class: 'card' }, h('h3', {}, 'Bauplan einer Stellungnahme'),
      h('table', { class: 't' }, h('tr', {}, h('th', {}, 'Teil'), h('th', {}, 'Inhalt'), h('th', {}, 'So kann es klingen')),
        rows.map(function (r) { return h('tr', {}, h('td', {}, h('strong', {}, r[0])), h('td', {}, r[1]), h('td', { class: 'small' }, h('em', {}, r[2]))); })));
  }

  function viewStrategie() {
    var box = h('div', {}, pageHead('compass', 'Strategie', 'Sechs Gewohnheiten für eine Stellungnahme, die volle Punkte holt.'));
    box.append(h('div', { class: 'grid g2' }, D.tips.map(function (t) { return h('div', { class: 'card tipcard' }, h('div', { class: 'tip-ico' }, LL.icon(t.ico, 20)), h('div', {}, h('h3', {}, t.t), h('p', {}, t.d))); })));
    box.append(structureCard());
    var done = 0, total = D.judge.length, info = h('div', { class: 'small muted' }, '0 von ' + total), fin = h('div', { class: 'row' });
    var card = h('div', { class: 'card accent' }, h('h2', {}, 'Check: Hilfreich oder Fehler?'), h('p', { class: 'muted' }, 'Beurteile jede Aussage.'), info);
    D.judge.forEach(function (j, k) {
      var fb = h('div', { class: 'fb' }), ok = false;
      var yes = h('button', { class: 'btn ghost small', type: 'button' }, 'Hilfreich'), no = h('button', { class: 'btn ghost small', type: 'button' }, 'Fehler');
      function ans(v) {
        if (ok) return;
        if (v === j.good) {
          ok = true; yes.disabled = no.disabled = true; fb.className = 'fb ok'; fb.textContent = '✓ ' + j.why; done++; LL.addXp(5); info.textContent = done + ' von ' + total;
          if (done === total) { LL.set('s.strategie', true); renderNav(); fin.append(nextBtn('aufgabe', 'Weiter zu den Bausteinen')); }
        } else { fb.className = 'fb bad'; fb.textContent = 'Überlege noch einmal: Was würde dir in der Prüfung Punkte bringen?'; }
      }
      yes.onclick = function () { ans(true); }; no.onclick = function () { ans(false); };
      card.append(h('div', { class: 'task' }, h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(k + 1)), j.s), h('div', { class: 'row' }, yes, no), fb));
    });
    card.append(fin);
    box.append(card);
    return box;
  }

  /* ------------------------------------------------------------ Bausteine */
  function section(id, ic, title, sub, items, extraTop, nextId, nextLabel) {
    var box = h('div', {}, pageHead(ic, title, sub));
    if (extraTop) box.append(extraTop);
    var fin = h('div', { class: 'row', style: 'margin-top:10px' });
    var practice = !!LL.get('s.' + id);
    if (practice) box.append(h('div', { class: 'fb info' }, '✓ Diesen Baustein hast du schon geschafft. Du übst jetzt ohne XP.'));
    box.append(renderTasks(items, { practice: practice, onAllDone: function () {
      if (!practice) { LL.set('s.' + id, true); LL.addXp(15); renderNav(); }
      fin.append(h('div', { class: 'fb ok', style: 'flex:1' }, '✓ Baustein geschafft.'), nextBtn(nextId, nextLabel));
    } }), fin);
    return box;
  }
  function viewAufgabe() {
    return section('aufgabe', 'target', 'Aufgabe entschlüsseln', 'Wer schreibt, für wen, worüber – und wie beginnt der Text?', D.aufgabe,
      h('div', { class: 'callout' }, 'Die Einleitung entsteht direkt aus der Situation: Sie nennt das Unternehmen, den Plan und die Frage, um die es geht. Sie bewertet noch nichts.'),
      'argumente', 'Weiter: Argumente finden');
  }
  function viewArgumente() {
    var persp = [['Beschäftigte', 'Arbeitsbelastung, Gesundheit, Motivation, Fairness'], ['Unternehmen', 'Kosten, Organisation, Image, Fachkräfte'], ['Kundschaft', 'Service, Preise, Erreichbarkeit'], ['Umwelt / Gesellschaft', 'CO2, Ressourcen, Verantwortung']];
    var top = h('div', { class: 'card' }, h('h3', {}, 'Argumente finden mit vier Perspektiven'),
      h('p', { class: 'small muted' }, 'Frag für jede Gruppe: Was gewinnt sie, was verliert sie? So entstehen Pro- und Contra-Argumente.'),
      h('div', { class: 'grid g2' }, persp.map(function (p) { return h('div', { class: 'callout' }, h('strong', {}, p[0]), h('div', { class: 'small' }, p[1])); })));
    return section('argumente', 'scale', 'Argumente finden', 'Sortieren, vergleichen, die Perspektive wechseln.', D.argumente, top, 'leiter', 'Weiter: Argumente ausbauen');
  }
  function viewLeiter() {
    var top = h('div', { class: 'card' }, h('h3', {}, 'Vom Satz zum Argument'),
      h('table', { class: 't' },
        h('tr', {}, h('td', {}, h('strong', {}, 'Behauptung')), h('td', {}, 'Paying by smartphone can be risky.')),
        h('tr', {}, h('td', {}, h('strong', {}, 'Begründung')), h('td', {}, 'This is because a phone can be stolen or hacked.')),
        h('tr', {}, h('td', {}, h('strong', {}, 'Folge / Beispiel')), h('td', {}, 'As a result, criminals could use the payment data.'))),
      h('p', { class: 'small muted' }, 'Prüffrage für jedes Argument: Habe ich nach der Behauptung „Warum?“ beantwortet?'));
    return section('leiter', 'ladder', 'Argumente ausbauen', 'Aus Behauptungen werden begründete Argumente.', D.leiter, top, 'sprache', 'Weiter: Sprache & Struktur');
  }
  function viewSprache() {
    var top = h('div', { class: 'card' }, h('h3', {}, 'Redemittel im Überblick'),
      h('table', { class: 't' }, D.phrases.map(function (g) { return h('tr', {}, h('td', {}, h('strong', {}, g[0])), h('td', { class: 'small' }, g[1].join(' / '))); })),
      h('p', { class: 'small muted' }, 'Merke: because + Satz, because of / due to + Nomen. Although leitet einen Nebensatz ein, However steht am Satzanfang mit Komma.'));
    return section('sprache', 'link', 'Sprache & Struktur', 'Konnektoren, Absatzaufbau und formeller Ton.', D.sprache, top, 'bewerten', 'Weiter: Bewerten lernen');
  }

  function viewBewerten() {
    var box = h('div', {}, pageHead('eye', 'Bewerten lernen', 'Bewerte drei Stellungnahmen selbst und vergleiche mit der Lehrkraft-Bewertung. Wer sieht, wo Punkte verloren gehen, schreibt selbst besser.'));
    box.append(h('div', { class: 'callout frame' }, h('strong', {}, 'Situation: '), D.rateSituation));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Bewertungsraster'), h('p', { class: 'small muted' }, 'Pro Kriterium: 0 = nicht erfüllt, 1 = teilweise, 2 = erfüllt.'),
      h('table', { class: 't' }, D.criteria.map(function (c) { return h('tr', {}, h('td', {}, h('strong', {}, c[0])), h('td', { class: 'small' }, c[1])); }))));
    var practice = !!LL.get('s.bewerten'), done = 0, need = D.samples.length + 1, fin = h('div', { class: 'row', style: 'margin-top:10px' });
    function partDone() { done++; if (done === need) { if (!practice) { LL.set('s.bewerten', true); LL.addXp(15); renderNav(); } fin.append(h('div', { class: 'fb ok', style: 'flex:1' }, '✓ Baustein geschafft. Jetzt bist du bereit zum Schreiben.'), nextBtn('s1', 'Zu Szenario 1')); } }
    LL.shuffle(D.samples).forEach(function (smp, si) {
      var sels = D.criteria.map(function () { return h('select', {}, h('option', { value: '' }, '–'), [0, 1, 2].map(function (v) { return h('option', { value: String(v) }, String(v)); })); });
      var res = h('div');
      var cmp = h('button', { class: 'btn small', type: 'button' }, 'Mit Lehrkraft vergleichen');
      cmp.onclick = function () {
        if (sels.some(function (s) { return s.value === ''; })) { LL.toast('Bitte zuerst alle Kriterien bewerten'); return; }
        cmp.remove(); sels.forEach(function (s) { s.disabled = true; });
        var near = 0, mine = 0, ref = 0;
        var t = h('table', { class: 't cmp' }, h('tr', {}, h('th', {}, 'Kriterium'), h('th', {}, 'Du'), h('th', {}, 'Lehrkraft'), h('th', {}, 'Begründung')));
        D.criteria.forEach(function (c, k) {
          var m = +sels[k].value, r = smp.ref[k]; mine += m; ref += r; if (Math.abs(m - r) <= 0) near++;
          t.append(h('tr', {}, h('td', {}, c[0]), h('td', { class: m === r ? 'diff-ok' : 'diff-bad' }, String(m)), h('td', {}, String(r)), h('td', {}, smp.notes[k])));
        });
        if (!practice) LL.addXp(near * 3);
        res.append(h('div', { class: 'fb ' + (near >= 4 ? 'ok' : 'info') }, 'Du: ' + mine + ' / 10 · Lehrkraft: ' + ref + ' / 10. ' + (near >= 4 ? 'Sehr nah dran – du erkennst die Kriterien sicher.' : 'Schau dir die Kriterien mit Abweichung genau an: Dort liegt dein Lernpotenzial.')), t);
        partDone();
      };
      box.append(h('div', { class: 'task' },
        h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(si + 1)), 'Stellungnahme ' + (si + 1)),
        h('div', { class: 'script' }, smp.text),
        h('table', { class: 't rubric', style: 'margin-top:10px' }, D.criteria.map(function (c, k) { return h('tr', {}, h('td', {}, h('strong', {}, c[0])), h('td', {}, sels[k])); })),
        h('div', { class: 'row', style: 'margin-top:8px' }, cmp), res));
    });
    box.append(h('h3', { style: 'margin-top:18px' }, 'Fehlerjagd'));
    box.append(renderTasks([D.fehlerjagd], { practice: practice, onAllDone: partDone }), fin);
    return box;
  }

  /* ------------------------------------------------------------ Schreibszenarien */
  var MODE = { guided: 'geführt', outline: 'mit Gliederung', sim: 'Prüfungssimulation' };
  var scenPart = {};
  function viewScenario(sc) {
    var key = 's.' + sc.id;
    var box = h('div');
    box.append(h('div', { class: 'card accent hero' }, h('div', { class: 'hero-ico' }, h('strong', { style: 'font-size:1.4rem' }, String(sc.num))),
      h('div', {}, h('div', { class: 'row' }, h('span', { class: 'pill' }, 'Szenario ' + sc.num), h('span', { class: 'pill' }, MODE[sc.mode]), LL.get('s.done.' + sc.id) ? h('span', { class: 'pill ok' }, '✓ geschafft') : null),
        h('h1', { style: 'margin-top:6px' }, sc.title), h('p', { class: 'muted' }, sc.topic))));
    box.append(h('div', { class: 'callout frame' }, h('strong', {}, 'Situation: '), sc.situation));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Aufgabe'), h('p', {}, sc.task), h('p', { class: 'small muted' }, 'Richtwert: mindestens 200 Wörter.')));
    var parts = sc.mode === 'guided' ? ['plan', 'write', 'check'] : ['write', 'check'];
    var LBL = { plan: '1 · Planen', write: (sc.mode === 'guided' ? '2' : '1') + ' · Schreiben', check: (sc.mode === 'guided' ? '3' : '2') + ' · Selbstcheck & Musterlösung' };
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    box.append(tabs, panel);
    function show(p) {
      stopTimer(); scenPart[sc.id] = p; tabs.innerHTML = '';
      parts.forEach(function (q) { tabs.append(h('button', { type: 'button', class: q === p ? 'cur' : '', onclick: function () { show(q); } }, LBL[q])); });
      panel.innerHTML = '';
      if (p === 'plan') panel.append(buildPlan(sc, function () { show('write'); }));
      if (p === 'write') panel.append(buildWrite(sc, function () { show('check'); }));
      if (p === 'check') panel.append(buildCheck(sc, function () { show('write'); }));
    }
    show(scenPart[sc.id] || (LL.get('s.done.' + sc.id) ? 'check' : parts[0]));
    return box;
  }

  function buildPlan(sc, toWrite) {
    var key = 's.' + sc.id + '.plan.';
    var slots = [['intro', 'Einleitung', 'Situation aufgreifen: Unternehmen, Plan, Frage.'], ['p1', 'Pro 1', 'Konnektor + Behauptung + Begründung/Beispiel'], ['p2', 'Pro 2', ''], ['p3', 'Pro 3 (optional)', ''],
      ['c1', 'Contra 1', 'z. B. mit On the other hand, … beginnen'], ['c2', 'Contra 2', ''], ['c3', 'Contra 3 (optional)', ''], ['end', 'Schluss mit Meinung', 'To sum up, … In my opinion, … because … (genannte Argumente abwägen, nichts Neues)']];
    var areas = {};
    var form = h('div', { class: 'plan' });
    slots.forEach(function (s) {
      var ta = track(h('textarea', { rows: 3, placeholder: s[2] || 'Ganze Sätze, die du später übernimmst' }));
      ta.value = LL.get(key + s[0], ''); ta.oninput = function () { LL.set(key + s[0], ta.value); };
      areas[s[0]] = ta;
      form.append(h('div', { class: 'pslot' }, h('label', {}, s[1]), s[2] ? h('div', { class: 'small muted' }, s[2]) : null, ta));
    });
    var ideas = h('div', { class: 'card' }, h('h3', {}, 'Ideen-Notizen'), h('p', { class: 'small muted' }, 'Nur Stichpunkte als Starthilfe. Mach daraus vollständige, begründete Argumente – oder nimm eigene Ideen.'),
      h('div', { class: 'grid g2' }, h('div', {}, h('strong', {}, 'Pro'), h('ul', { class: 'ideas' }, sc.ideasPro.map(function (x) { return h('li', {}, x); }))),
        h('div', {}, h('strong', {}, 'Contra'), h('ul', { class: 'ideas' }, sc.ideasContra.map(function (x) { return h('li', {}, x); })))));
    var build = h('button', { class: 'btn', type: 'button' }, 'Text zusammensetzen →');
    build.onclick = function () {
      var txt = slots.map(function (s) { return areas[s[0]].value.trim(); }).filter(Boolean).join('\n\n');
      if (countWords(txt) < 40) { LL.toast('Füll zuerst die Felder aus'); return; }
      var cur = LL.get('s.' + sc.id + '.text', '');
      if (cur.trim() && !window.confirm('Im Schreibfeld steht schon ein Text. Durch den neuen Entwurf ersetzen?')) { toWrite(); return; }
      LL.set('s.' + sc.id + '.text', txt); toWrite();
    };
    return h('div', {}, ideas, phraseBar(), h('div', { class: 'card' }, h('h3', {}, 'Planungsbogen'), h('p', { class: 'small muted' }, 'Ein Feld pro Absatz. Alles wird gespeichert. Mit „Text zusammensetzen“ landet dein Entwurf im Schreibfeld, wo du ihn überarbeitest.'), form, h('div', { class: 'row' }, build)));
  }

  function editorBlock(sc, opts) {
    var key = 's.' + sc.id + '.text';
    var ta = track(h('textarea', { placeholder: 'Schreib hier deine Stellungnahme. Neuer Absatz = Enter.', spellcheck: 'false' }));
    ta.value = LL.get(key, '');
    var panel = h('div', { class: 'card checkpanel' });
    var go = h('button', { class: 'btn', type: 'button' }, 'Fertig – zum Selbstcheck →');
    function upd() {
      var a = analyze(ta.value);
      panel.innerHTML = '';
      panel.append(h('h3', {}, opts.full ? 'Text-Check' : 'Wortzahl'), h('div', {}, checkRows(a, opts.full)));
      if (!opts.full) panel.append(h('p', { class: 'small muted' }, 'Der ausführliche Text-Check kommt im Selbstcheck.'));
      go.disabled = a.words < 150;
      go.title = a.words < 150 ? 'Ab 150 Wörtern möglich' : '';
    }
    ta.oninput = function () { LL.set(key, ta.value); upd(); };
    upd();
    go.onclick = opts.onDone;
    return h('div', { class: 'writegrid' }, h('div', { class: 'card editor' }, ta, h('div', { class: 'row', style: 'margin-top:10px' }, go, h('span', { class: 'small muted' }, 'Wird automatisch gespeichert.'))), panel);
  }

  function buildWrite(sc, toCheck) {
    var box = h('div');
    if (sc.mode === 'guided') {
      box.append(h('div', { class: 'callout' }, 'Überarbeite deinen Entwurf: Hat jedes Argument eine Begründung? Beginnt jeder Absatz mit einem Konnektor? Der Text-Check rechts zeigt dir formale Lücken.'));
      box.append(phraseBar(true), editorBlock(sc, { full: true, onDone: toCheck }));
      return box;
    }
    if (sc.mode === 'outline') {
      box.append(h('div', { class: 'card' }, h('h3', {}, 'Gliederung'),
        LL.steps([['Einleitung', 'Situation aufgreifen'], ['Pro', '2–3 Absätze, je begründet'], ['Contra', '2–3 Absätze, je begründet'], ['Schluss', 'Fazit und Meinung']])));
      box.append(phraseBar(true), editorBlock(sc, { full: true, onDone: toCheck }));
      return box;
    }
    /* Simulation */
    var mins = sc.minutes || 40;
    var tm = h('span', { class: 'timer' }, mins + ':00');
    var startCard = h('div', { class: 'card accent' }, h('h2', {}, 'Bereit für die Simulation?'),
      h('ul', {}, h('li', {}, 'Zeit: ' + mins + ' Minuten (Richtwert – in der Prüfung gilt die Zeitangabe auf dem Aufgabenblatt).'), h('li', {}, 'Keine Redemittel-Leiste, kein Text-Check während des Schreibens. Ein Wörterbuch darfst du benutzen.'),
        h('li', {}, 'Plane zuerst ca. 8 Minuten in Stichpunkten auf Papier, dann schreib, dann 5 Minuten Kontrolle.')));
    var start = h('button', { class: 'btn', type: 'button' }, LL.icon('clock'), ' Simulation starten');
    start.onclick = function () {
      startCard.replaceWith(h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, 'Restzeit:'), tm, h('span', { class: 'small muted' }, 'Nach Ablauf darfst du hier zu Ende schreiben.'))));
      box.append(editorBlock(sc, { full: false, onDone: toCheck }));
      var end = Date.now() + mins * 60000; stopTimer();
      activeTimer = setInterval(function () {
        var s = Math.round((end - Date.now()) / 1000);
        if (s <= 0) { tm.textContent = '0:00 – Zeit abgelaufen'; tm.classList.add('over'); stopTimer(); LL.toast('Die Zeit ist um'); return; }
        tm.textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
      }, 1000);
    };
    startCard.append(h('div', { class: 'row' }, start));
    box.append(startCard);
    if (LL.get('s.' + sc.id + '.text', '').trim()) box.append(h('p', { class: 'small muted' }, 'Du hast hier schon einen Text begonnen. Er erscheint wieder, sobald du startest.'));
    return box;
  }

  function feedbackPrompt(sc, text) {
    return 'Du bist meine Englischlehrkraft und bereitest mich auf die Abschlussprüfung der Höheren Handelsschule vor (Prüfungsteil: rollenbasierte Stellungnahme).\n\n' +
      'SITUATION\n' + sc.situation + '\n\nAUFGABE\n' + sc.task + ' Richtwert: mindestens 200 Wörter.\n\n' +
      'MEIN TEXT\n' + text + '\n\n' +
      'SO SOLLST DU FEEDBACK GEBEN\n' +
      '1. Nenne kurz zwei Stärken meines Textes.\n' +
      '2. Nenne höchstens drei Verbesserungspunkte. Zitiere dafür jeweils einen Satz aus meinem Text und zeige eine verbesserte Version.\n' +
      '3. Bewerte nach diesen Kriterien mit je 0, 1 oder 2 Punkten: ' + D.criteria.map(function (c) { return c[0] + ' (' + c[1] + ')'; }).join('; ') + '.\n' +
      '4. Schreib meinen Text NICHT komplett neu. Ich überarbeite ihn selbst und schicke ihn dir danach noch einmal.\n' +
      'Antworte auf Deutsch, kurz und konkret.';
  }

  function buildCheck(sc, toWrite) {
    var key = 's.' + sc.id;
    var text = LL.get(key + '.text', '');
    var a = analyze(text);
    var box = h('div');
    if (a.words < 150) {
      box.append(h('div', { class: 'card' }, h('h3', {}, 'Noch zu kurz für den Selbstcheck'), h('p', {}, 'Dein Text hat ' + a.words + ' Wörter. Ab 150 Wörtern kannst du ihn hier prüfen – Richtwert sind mindestens 200.'),
        h('button', { class: 'btn', type: 'button', onclick: toWrite }, '← Zurück zum Schreiben')));
      return box;
    }
    var saved = LL.get(key + '.rub', null);
    var auto = { para: a.paras >= 6, opinion: a.opLast && !a.opEarly, tone: !a.contr.length && !a.slang.length, length: a.words >= 200 };
    var autoNote = { para: a.paras + ' Absätze', opinion: a.opEarly ? 'Meinung auch im Hauptteil' : a.opLast ? 'Meinung am Schluss erkannt' : 'keine Meinung am Schluss erkannt',
      tone: a.contr.length || a.slang.length ? 'Kurzformen/Umgangssprache gefunden' : 'nichts gefunden', length: a.words + ' Wörter' };
    box.append(h('div', { class: 'writegrid' },
      h('div', { class: 'card' }, h('h3', {}, 'Dein Text'), h('div', { class: 'script' }, text), h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn ghost small', type: 'button', onclick: toWrite }, LL.icon('pen', 16), ' Überarbeiten'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { copyText(text); } }, LL.icon('copy', 16), ' Text kopieren'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { download('Stellungnahme-' + sc.title.replace(/[^A-Za-z0-9äöüÄÖÜß]+/g, '-') + '.txt', text); } }, LL.icon('note', 16), ' Als Datei speichern'))),
      h('div', { class: 'card checkpanel' }, h('h3', {}, 'Text-Check'), checkRows(a, true))));
    var boxes = D.rubric.map(function (r) {
      var cb = h('input', { type: 'checkbox' }); if (saved) { cb.checked = saved.indexOf(r[0]) >= 0; cb.disabled = true; }
      return [cb, r];
    });
    var rub = h('div', { class: 'card accent' }, h('h2', {}, 'Selbstcheck'), h('p', { class: 'small muted' }, 'Hake nur an, was wirklich erfüllt ist. Bei einigen Punkten hilft dir der Text-Check (grau dahinter).'),
      h('div', { class: 'points' }, boxes.map(function (b) { var k = b[1][0]; return h('label', {}, b[0], h('span', {}, b[1][1], auto[k] != null ? h('span', { class: 'small muted' }, ' (Text-Check: ' + autoNote[k] + ')') : null)); })));
    var after = h('div');
    function reveal(score) {
      after.innerHTML = '';
      after.append(h('div', { class: 'fb ok' }, 'Selbstcheck: ' + score + ' von ' + D.rubric.length + ' Kriterien erfüllt. ' + (score >= 7 ? 'Prüfungsreif.' : score >= 5 ? 'Solide – nimm dir die offenen Punkte beim Überarbeiten vor.' : 'Überarbeite deinen Text mit Blick auf die offenen Punkte und prüfe erneut.')));
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Musterlösung'), h('p', { class: 'small muted' }, 'Eine mögliche Lösung – deine Argumente und deine Meinung dürfen anders ausfallen. Vergleiche Aufbau, Begründungen und wie der Schluss die Argumente abwägt.'), h('div', { class: 'sample', style: 'white-space:pre-wrap' }, sc.model),
        h('p', { class: 'small muted' }, countWords(sc.model) + ' Wörter')));
      var fp = feedbackPrompt(sc, text);
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Feedback von deiner KI'), h('p', { class: 'small muted' }, 'Der Prompt enthält Situation, Aufgabe, deinen Text und das Bewertungsraster. Kopieren und bei deiner KI einfügen.'),
        h('textarea', { readonly: true, rows: 8, style: 'font-size:.85rem' }, fp), h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: function () { copyText(fp); } }, LL.icon('copy'), ' Feedback-Prompt kopieren'))));
      var nx = D.scenarios[sc.num];
      after.append(h('div', { class: 'row' }, nx ? nextBtn(nx.id, 'Weiter zu Szenario ' + nx.num) : nextBtn('cert', 'Zum Zertifikat')));
    }
    if (saved) {
      rub.append(h('div', { class: 'row' }, h('button', { class: 'btn ghost small', type: 'button', onclick: function () { LL.set(key + '.rub', null); toWrite(); } }, 'Text überarbeitet? Neu prüfen')));
      reveal(saved.length);
    } else {
      var sv = h('button', { class: 'btn', type: 'button' }, 'Selbstcheck abschließen');
      sv.onclick = function () {
        var on = boxes.filter(function (b) { return b[0].checked; }).map(function (b) { return b[1][0]; });
        boxes.forEach(function (b) { b[0].disabled = true; }); sv.remove();
        LL.set(key + '.rub', on);
        if (!LL.get('s.done.' + sc.id)) { LL.set('s.done.' + sc.id, true); LL.addXp(20 + on.length * 5); }
        var best = Math.max(on.length, LL.get(key + '.score', 0)); LL.set(key + '.score', best); LL.set(key + '.max', D.rubric.length);
        renderNav(); reveal(on.length); after.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      rub.append(h('div', { class: 'row' }, sv));
    }
    box.append(rub, after);
    return box;
  }

  /* ------------------------------------------------------------ KI, FAQ, Zertifikat, Schlüssel */
  function viewKi() {
    var box = h('div', {}, pageHead('spark', 'KI-Training', 'Neue Situationen im Prüfungsformat erzeugen und Feedback zu deinem Text bekommen.'));
    var topic = h('select', {}, D.aiThemes.map(function (t) { return h('option', { value: t }, t); }));
    var lvl = h('select', {}, h('option', { value: 'B1' }, 'B1'), h('option', { value: 'B2', selected: true }, 'B2'));
    var role = h('select', {}, ['Auszubildende/r', 'Mitarbeiter/in im Büro', 'Praktikant/in', 'Teamleitung'].map(function (t) { return h('option', { value: t }, t); }));
    var out = h('textarea', { readonly: true, rows: 16, style: 'font-size:.88rem' });
    function build() {
      out.value =
'Du bist meine Englischlehrkraft und trainierst mit mir die rollenbasierte Stellungnahme für die Abschlussprüfung der Höheren Handelsschule (Niveau ' + lvl.value + ').\n\n' +
'1. Erstelle eine Situation auf Englisch (3–4 Sätze) zum Thema "' + topic.value + '". Ich bin ' + role.value + ' in einem erfundenen Unternehmen. Nenne Unternehmen, Plan, Adressat der Stellungnahme und den Anlass.\n' +
'2. Formuliere darunter die Aufgabe auf Deutsch: Stellungnahme auf Englisch, je zwei bis drei Argumente dafür und dagegen, eigene Meinung am Schluss, Richtwert mindestens 200 Wörter.\n' +
'3. Gib NUR Situation und Aufgabe aus – keine Argumente, keine Musterlösung. Warte dann auf meinen Text.\n' +
'4. Wenn ich meinen Text schicke: Nenne kurz zwei Stärken und höchstens drei Verbesserungspunkte (jeweils mit Zitat aus meinem Text und verbesserter Version). Bewerte mit je 0–2 Punkten: ' + D.criteria.map(function (c) { return c[0]; }).join(', ') + '.\n' +
'5. Schreib meinen Text nicht neu. Ich überarbeite ihn und schicke ihn noch einmal. Erst danach darf ich dich um eine Musterlösung bitten.\n\n' +
'Antworte auf Deutsch, kurz und konkret.';
    }
    [topic, lvl, role].forEach(function (s) { s.onchange = build; }); build();
    var copy = h('button', { class: 'btn', type: 'button' }, LL.icon('copy'), ' Prompt kopieren');
    copy.onclick = function () { copyText(out.value); LL.set('s.ki', true); renderNav(); };
    function lab(t, el) { return h('label', { style: 'display:block;margin:8px 0' }, h('div', { class: 'small muted' }, t), el); }
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Neue Übungsaufgabe'), h('div', { class: 'grid g3' }, lab('Thema', topic), lab('Deine Rolle', role), lab('Niveau', lvl))),
      h('div', { class: 'card accent' }, h('h3', {}, 'Dein Prompt'), out, h('div', { class: 'row', style: 'margin-top:10px' }, copy)),
      h('div', { class: 'card' }, h('h3', {}, 'Tipp'), h('p', {}, 'Für Feedback zu einem Text aus den Szenarien nimm den Feedback-Prompt im Selbstcheck des Szenarios – er enthält deinen Text schon.'),
        h('p', { class: 'small muted' }, 'KI kann Fehler machen. Wenn dir eine Korrektur seltsam vorkommt, schlag im Wörterbuch nach oder frag deine Lehrkraft.')));
    return box;
  }

  function viewFaq() {
    LL.set('s.faq', true);
    var box = h('div', {}, pageHead('help', 'FAQ', 'Häufige Fragen zur Stellungnahme.'));
    D.faq.forEach(function (f) { box.append(h('details', { class: 'faq' }, h('summary', {}, f[0]), h('p', {}, f[1]))); });
    return box;
  }

  function viewCert() {
    var open = D.scenarios.filter(function (s) { return !LL.get('s.done.' + s.id); });
    if (open.length && !LL.lk) return LL.certPending(open.map(function (s) { return 'Szenario ' + s.num + ' · ' + s.title; }), 'drei Schreibszenarien jeweils mit Selbstcheck');
    LL.set('s.certSeen', true);
    var nameIn = h('input', { type: 'text', placeholder: 'Dein Name', value: LL.name(), style: 'min-width:240px' });
    var nm = h('div', { class: 'nm' }, LL.name() || '…');
    nameIn.oninput = function () { LL.set('name', nameIn.value.trim()); nm.textContent = nameIn.value.trim() || '…'; };
    var date = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    var logo = h('img', { src: 'bks-logo.png', alt: 'BKS', style: 'height:84px' });
    logo.onerror = function () { logo.replaceWith(h('strong', { style: 'color:var(--bks);font-size:1.4rem' }, 'BKS')); };
    return h('div', {},
      h('div', { class: 'card noprint' }, h('h3', {}, 'Dein Name auf dem Zertifikat'), nameIn),
      h('div', { class: 'cert' }, h('div', { class: 'row', style: 'justify-content:center;gap:8px' }, logo, h('span', { class: 'slg' }, 'SLG')),
        h('h1', {}, 'Finisher-Certificate'), h('p', {}, 'Stellungnahme · Abschlussprüfung Englisch'), nm,
        h('p', {}, 'hat drei Stellungnahmen geschrieben und selbstkritisch überprüft.'),
        h('div', { class: 'badges' }, D.scenarios.map(function (s) {
          var sc = LL.get('s.' + s.id + '.score'), m = LL.get('s.' + s.id + '.max');
          return h('div', { class: 'badge' }, h('div', { style: 'margin-bottom:6px' }, medal(s.id, 44)), h('strong', {}, 'Szenario ' + s.num), h('div', { class: 'small muted' }, s.title), m ? h('div', { class: 'small' }, sc + ' / ' + m + ' Kriterien') : null);
        })),
        h('p', { class: 'muted' }, LL.xp() + ' XP · ' + date)),
      h('div', { class: 'row noprint', style: 'margin-top:14px' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Drucken / als PDF speichern'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { go('ki'); } }, 'Weiter mit KI-Training')));
  }

  function viewLk() {
    var box = h('div', { class: 'key' }, pageHead('key', 'Lösungsschlüssel (Lehrkraft)', 'Lösungen der Bausteine, Referenzbewertungen und Musterlösungen. Alle Situationen und Firmen sind erfunden.'));
    box.append(h('div', { class: 'card noprint' }, h('div', { class: 'row' },
      h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Schlüssel drucken / als PDF'),
      h('button', { class: 'btn ghost', type: 'button', onclick: function () { if (window.confirm('Den gespeicherten Schülerfortschritt in diesem Browser löschen?')) { LL.resetStudent(); LL.toast('Schülerfortschritt gelöscht'); } } }, 'Schülerfortschritt in diesem Browser zurücksetzen'))));
    function block(title, items) { var c = h('div', { class: 'card' }, h('h2', {}, title)); items.forEach(function (it, i) { c.append(h('div', { style: 'margin:8px 0' }, h('strong', {}, (i + 1) + '. ' + (it.q || it.title || it.claim || '').replace(/\{\{\d+\}\}/g, '___')), solEl(it))); }); return c; }
    box.append(h('div', { class: 'card' }, h('h2', {}, 'Strategie-Check'), h('table', { class: 't' }, D.judge.map(function (j) { return h('tr', {}, h('td', {}, j.s), h('td', {}, (j.good ? 'hilfreich' : 'Fehler') + ' – ' + j.why)); }))));
    box.append(block('Aufgabe entschlüsseln', D.aufgabe), block('Argumente finden', D.argumente), block('Argumente ausbauen', D.leiter), block('Sprache & Struktur', D.sprache));
    var bw = h('div', { class: 'card' }, h('h2', {}, 'Bewerten lernen – Referenz'), h('p', { class: 'small muted' }, D.rateSituation));
    D.samples.forEach(function (s) {
      bw.append(h('h3', {}, 'Text ' + s.id + ' (' + s.ref.reduce(function (a, b) { return a + b; }, 0) + ' / 10, ' + countWords(s.text) + ' Wörter)'), h('div', { class: 'script small' }, s.text),
        h('table', { class: 't' }, D.criteria.map(function (c, k) { return h('tr', {}, h('td', {}, c[0]), h('td', {}, String(s.ref[k])), h('td', { class: 'small' }, s.notes[k])); })));
    });
    bw.append(h('h3', {}, 'Fehlerjagd'), solEl(D.fehlerjagd));
    box.append(bw);
    D.scenarios.forEach(function (s) {
      box.append(h('div', { class: 'card accent' }, h('h2', {}, 'Szenario ' + s.num + ' · ' + s.title + ' (' + MODE[s.mode] + ')'), h('div', { class: 'callout frame' }, s.situation), h('p', {}, s.task),
        h('h3', {}, 'Musterlösung (' + countWords(s.model) + ' Wörter)'), h('div', { class: 'sample', style: 'white-space:pre-wrap' }, s.model)));
    });
    return box;
  }

  /* ------------------------------------------------------------ Navigation */
  function renderNav() {
    navEl.innerHTML = '';
    STEPS.forEach(function (s) {
      if (s.sep) { navEl.append(h('div', { class: 'sep' }, s.sep)); return; }
      if (s.lk && !LL.lk) return;
      var done = isDone(s.id);
      navEl.append(h('button', { type: 'button', title: s.t, class: (cur === s.id ? 'cur ' : '') + (done ? 'done' : ''), onclick: function () { go(s.id); } },
        h('span', { class: 'ico' }, done ? LL.icon('check', 14) : (/^\d$/.test(s.ico) ? s.ico : LL.icon(s.ico, 15))), h('span', {}, s.t)));
    });
  }
  function renderMain() {
    mainEl.innerHTML = '';
    if (cur === 'lk' && !LL.lk) cur = 'intro';
    var sc = scen(cur);
    layoutEl.classList.toggle('compact', !!sc); document.body.classList.toggle('wide', !!sc);
    var V = { intro: viewIntro, strategie: viewStrategie, aufgabe: viewAufgabe, argumente: viewArgumente, leiter: viewLeiter, sprache: viewSprache, bewerten: viewBewerten, ki: viewKi, faq: viewFaq, cert: viewCert, lk: viewLk };
    mainEl.append(sc ? viewScenario(sc) : (V[cur] || viewIntro)());
  }

  document.body.classList.add('f-stellung');
  LL.header({ title: 'Stellungnahme' });
  navEl = h('nav', { class: 'nav' }); mainEl = h('main');
  layoutEl = h('div', { class: 'layout' }, navEl, mainEl);
  app.append(layoutEl);
  renderNav(); renderMain();
  window.__st = { analyze: analyze };
})();
