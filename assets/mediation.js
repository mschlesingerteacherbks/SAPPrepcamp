/* Engine Mediation */
(function () {
  var h = LL.h, D = window.MEDIATION;
  var renderTasks = LL.tasks.renderTasks, solEl = LL.tasks.solEl, countWords = LL.tasks.words;
  var app = document.getElementById('app');
  var STEPS = [
    { id: 'intro', ico: 'flag', t: 'Start' },
    { id: 'strategie', ico: 'compass', t: 'Strategie' },
    { sep: 'Bausteine' },
    { id: 'auftrag', ico: 'target', t: 'Auftrag entschlüsseln' },
    { id: 'auswahl', ico: 'search', t: 'Wesentliches filtern' },
    { id: 'umschreiben', ico: 'swap', t: 'Umschreiben' },
    { id: 'textsorte', ico: 'mail', t: 'Textsorte E-Mail' },
    { id: 'bewerten', ico: 'eye', t: 'Bewerten lernen' },
    { sep: 'Mediationen' },
    { id: 'm1', ico: '1', t: 'Mehrweg für To-go' },
    { id: 'm2', ico: '2', t: 'Mobiles Arbeiten' },
    { id: 'm3', ico: '3', t: 'Mehrweg-Versandbox' },
    { sep: 'Mehr' },
    { id: 'ki', ico: 'spark', t: 'KI-Training' },
    { id: 'faq', ico: 'help', t: 'FAQ' },
    { id: 'cert', ico: 'award', t: 'Zertifikat' },
    { id: 'lk', ico: 'key', t: 'Lösungsschlüssel', lk: true }
  ];
  var cur = LL.get('m.cur', 'intro');
  var navEl, mainEl, layoutEl, activeTimer = null;

  D.scenarios.forEach(function (s) { s.rx = s.points.map(function (p) { return new RegExp('(^|[^a-z0-9])(' + p[1] + ')', 'i'); }); });
  function scen(id) { return D.scenarios.filter(function (s) { return s.id === id; })[0]; }
  function isDone(id) { if (scen(id)) return !!LL.get('m.done.' + id); return id === 'cert' ? !!LL.get('m.certSeen') : !!LL.get('m.' + id); }
  function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
  function go(id) { stopTimer(); cur = id; LL.set('m.cur', id); renderNav(); renderMain(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function pageHead(ic, title, sub) { return LL.hero(ic, title, sub); }
  function nextBtn(id, label) { return h('button', { class: 'btn', type: 'button', onclick: function () { go(id); } }, label + ' →'); }
  function medal(id, size) { var s = LL.get('m.' + id + '.score'), m = LL.get('m.' + id + '.max'); return LL.medal(m ? s / m : null, size); }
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
  var GERMAN = /\b(und|oder|der|das|nicht|mit|für|ist|sind|wird|auch|bei|einen|einer|zum|zur|vom|sowie|dass|werden|können|müssen|ab dem|pro woche)\b/gi;
  function analyze(text, sc) {
    var t = String(text || '').replace(/[’‘]/g, "'");
    var words = countWords(t);
    var sents = t.replace(/\b(Ms|Mr|Mrs|Dr|e\.g|i\.e|approx|etc)\./gi, '$1').split(/[.!?]+\s|\n+/).map(function (x) { return x.trim(); }).filter(function (x) { return countWords(x) > 2; });
    var avg = sents.length ? Math.round(words / sents.length) : 0;
    var umlaut = t.match(/\b\S*[äöüÄÖÜß]\S*\b/g) || [];
    var compounds = t.match(/\b[A-Za-z]*(pflicht|keit|heit|schaft|zeit|stelle|platz|gebühr|verpackung|angebot|leitung|ausweis|abteilung|beschäftigte)[a-z]*\b/gi) || [];
    var german = (t.match(GERMAN) || []).concat(compounds).concat(umlaut.filter(function (w) { return !/^(café|cafés|düsseldorf|köln|medizintechnik)$/i.test(w.replace(/[^\wäöüÄÖÜßé]/g, '')); }));
    var uniq = function (a) { var o = {}; return a.map(function (x) { return x.toLowerCase(); }).filter(function (x) { return o[x] ? false : (o[x] = 1); }); };
    var lines = t.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
    return {
      words: words, avg: avg, german: uniq(german),
      greet: /^dear\s+\S+/im.test(t), greetAny: /^(dear|hello|hi)\b/im.test(t),
      reason: /(i am writing|i'm writing|i would like to (inform|let you know|tell)|here is|thank you for|as you asked|i want to inform)/i.test(lines.slice(0, 3).join(' ')),
      close: /(kind regards|best regards|yours sincerely|yours faithfully|best wishes|regards,)/i.test(t),
      contr: uniq((t.match(/\b[a-z]+(n't|'re|'ve|'ll|'m|'d)\b/gi) || []).concat(t.match(/\b(it|that|there|what|let)'s\b/gi) || [])),
      hits: sc ? sc.rx.map(function (r) { return r.test(t); }) : []
    };
  }
  function checkRows(a, sc, full) {
    var rows = [];
    function r(status, label, detail) { rows.push(h('div', { class: 'crow' }, h('span', { class: 'dot ' + status }), h('div', {}, h('strong', {}, label), detail ? h('div', { class: 'small muted' }, detail) : null))); }
    var lo = sc.range[0], hi = sc.range[1];
    r(!a.words ? '' : (a.words >= lo && a.words <= hi) ? 'ok' : (a.words >= lo - 30 && a.words <= hi + 40) ? 'warn' : 'bad', 'Wörter: ' + a.words, 'Richtwert: ca. ' + lo + '–' + hi);
    if (!full) return rows;
    r(!a.words ? '' : a.greet ? 'ok' : a.greetAny ? 'warn' : 'bad', a.greet ? 'Anrede vorhanden' : 'Anrede fehlt oder ist zu locker', 'Dear Ms … / Dear Mr …,');
    r(!a.words ? '' : a.reason ? 'ok' : 'warn', a.reason ? 'Anlass am Anfang genannt' : 'Anlass am Anfang nicht erkannt', 'I am writing to inform you about … / Thank you for …');
    r(!a.words ? '' : a.close ? 'ok' : 'bad', a.close ? 'Grußformel vorhanden' : 'Grußformel fehlt', 'Kind regards, / Best regards,');
    r(!a.words ? '' : a.avg <= 20 ? 'ok' : a.avg <= 26 ? 'warn' : 'bad', 'Satzlänge: Ø ' + a.avg + ' Wörter', 'Lange Sätze in zwei kürzere teilen.');
    r(a.german.length ? 'bad' : (a.words ? 'ok' : ''), a.german.length ? 'Deutsche Wörter gefunden' : 'Keine deutschen Wörter', a.german.length ? a.german.join(' · ') + ' → auf Englisch umschreiben' : '');
    if (a.contr.length) r('warn', 'Kurzformen', a.contr.join(' · ') + ' – in einer geschäftlichen E-Mail besser ausschreiben');
    var n = a.hits.filter(Boolean).length;
    r(!a.words ? '' : n >= sc.points.length - 1 ? 'ok' : n >= sc.points.length - 3 ? 'warn' : 'bad', 'Inhalts-Radar: ' + n + ' von ' + sc.points.length, 'Schlüsselwörter zu den Inhaltspunkten gefunden. Nur ein Hinweis – im Selbstcheck prüfst du genau.');
    return rows;
  }

  /* ------------------------------------------------------------ Editor-Bausteine */
  var lastField = null;
  function track(ta) { ta.addEventListener('focus', function () { lastField = ta; }); return ta; }
  function insertAt(ta, txt) {
    if (!ta || ta.disabled) { LL.toast('Klicke zuerst in ein Textfeld'); return; }
    var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value, pre = v.slice(0, s), add = txt.replace(/ …$/, ' ');
    if (pre && !/[\s\n]$/.test(pre)) add = ' ' + add;
    ta.value = pre + add + v.slice(e); ta.focus(); ta.selectionStart = ta.selectionEnd = (pre + add).length; ta.dispatchEvent(new Event('input'));
  }
  function phraseBar(open) {
    var bar = h('div', { class: 'phrasebar' });
    D.phrases.forEach(function (g) {
      bar.append(h('div', { class: 'pgroup' }, g[0]));
      g[1].forEach(function (p) { bar.append(h('button', { type: 'button', onmousedown: function (e) { e.preventDefault(); }, onclick: function () { insertAt(lastField, p); } }, p)); });
    });
    return h('details', { class: 'card', open: !!open }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Redemittel – antippen zum Einfügen (Platzhalter … danach ersetzen)'), bar);
  }
  function sourcePane(sc) {
    return h('div', { class: 'textpane src' }, h('div', { class: 'small muted meta' }, 'Ausgangstext (Deutsch) · ' + countWords(sc.source) + ' Wörter'), h('h3', {}, sc.sourceTitle),
      sc.source.split('\n\n').map(function (p) { return h('p', { style: 'margin:0 0 10px 0;white-space:pre-wrap' }, p); }));
  }

  /* ------------------------------------------------------------ Start, Strategie */
  function viewIntro() {
    var inp = h('input', { type: 'text', placeholder: 'Vor- und Nachname', value: LL.name(), style: 'min-width:260px', autocomplete: 'name' });
    inp.oninput = function () { LL.set('name', inp.value.trim()); };
    return h('div', {},
      pageHead('swap', 'Mediation', '20 % deiner Abschlussprüfung. Du vermittelst die wichtigsten Inhalte eines deutschen Textes auf Englisch – für eine bestimmte Person und einen bestimmten Zweck.'),
      h('div', { class: 'card' }, h('h3', {}, 'Dein Name'), h('p', { class: 'muted' }, 'Er erscheint auf deinem Finisher-Certificate.'), inp),
      h('div', { class: 'card' }, h('h2', {}, 'Was wird in der Prüfung verlangt?'),
        h('ul', {},
          h('li', {}, 'Ein deutscher Ausgangstext mit ca. 250 Wörtern, eingebettet in eine berufliche Situation.'),
          h('li', {}, 'Du gibst die Inhalte auf Englisch wieder, die für Empfänger und Zweck wichtig sind – meist als E-Mail.'),
          h('li', {}, 'Keine Übersetzung: Du darfst kürzen, vereinfachen und umformulieren. Der Ausgangstext muss aber erkennbar bleiben.'),
          h('li', {}, 'Erlaubt ist ein Wörterbuch.'))),
      h('div', { class: 'card' }, h('h2', {}, 'Ablauf'),
        LL.steps([['Bausteine', 'Auftrag, Auswahl, Umschreiben, E-Mail, Bewerten'], ['Mediationen', 'Drei Texte mit abnehmender Hilfe'], ['Weitermachen', 'KI-Feedback und neue Ausgangstexte']]),
        h('p', { class: 'muted small' }, 'Du kannst frei zwischen allen Bereichen wechseln; Erledigtes und deine Texte bleiben in diesem Browser gespeichert.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { LL.set('m.intro', true); go('strategie'); } }, 'Los geht’s →')));
  }

  function viewStrategie() {
    var box = h('div', {}, pageHead('compass', 'Strategie', 'Sechs Gewohnheiten für eine gelungene Mediation.'));
    box.append(h('div', { class: 'grid g2' }, D.tips.map(function (t) { return h('div', { class: 'card tipcard' }, h('div', { class: 'tip-ico' }, LL.icon(t.ico, 20)), h('div', {}, h('h3', {}, t.t), h('p', {}, t.d))); })));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'In vier Schritten zur Mediation'),
      LL.steps([['Auftrag', 'Warum? Für wen? Welches Medium?'], ['Markieren', 'Nur, was der Empfänger braucht'], ['Stichpunkte', 'Englisch, mit Zahlen und Namen'], ['Schreiben', 'Eigene, kurze Sätze in der passenden Form']])));
    var done = 0, total = D.judge.length, info = h('div', { class: 'small muted' }, '0 von ' + total), fin = h('div', { class: 'row' });
    var card = h('div', { class: 'card accent' }, h('h2', {}, 'Check: Hilfreich oder Fehler?'), h('p', { class: 'muted' }, 'Beurteile jede Aussage.'), info);
    D.judge.forEach(function (j, k) {
      var fb = h('div', { class: 'fb' }), ok = false;
      var yes = h('button', { class: 'btn ghost small', type: 'button' }, 'Hilfreich'), no = h('button', { class: 'btn ghost small', type: 'button' }, 'Fehler');
      function ans(v) {
        if (ok) return;
        if (v === j.good) {
          ok = true; yes.disabled = no.disabled = true; fb.className = 'fb ok'; fb.textContent = '✓ ' + j.why; done++; LL.addXp(5); info.textContent = done + ' von ' + total;
          if (done === total) { LL.set('m.strategie', true); renderNav(); fin.append(nextBtn('auftrag', 'Weiter zu den Bausteinen')); }
        } else { fb.className = 'fb bad'; fb.textContent = 'Überlege noch einmal: Was braucht die Person, die kein Deutsch versteht?'; }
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
    var fin = h('div', { class: 'row', style: 'margin-top:10px' }), practice = !!LL.get('m.' + id);
    if (practice) box.append(h('div', { class: 'fb info' }, '✓ Diesen Baustein hast du schon geschafft. Du übst jetzt ohne XP.'));
    box.append(renderTasks(items, { practice: practice, onAllDone: function () {
      if (!practice) { LL.set('m.' + id, true); LL.addXp(15); renderNav(); }
      fin.append(h('div', { class: 'fb ok', style: 'flex:1' }, '✓ Baustein geschafft.'), nextBtn(nextId, nextLabel));
    } }), fin);
    return box;
  }
  function viewAuftrag() {
    return section('auftrag', 'target', 'Auftrag entschlüsseln', 'Warum, für wen, in welcher Form?', D.auftrag,
      h('div', { class: 'callout' }, 'Die drei Fragen aus der Aufgabe – warum, für wen, welches Medium – sind dein Filter für alles Weitere. Was nicht zum Zweck passt, kommt nicht hinein.'), 'auswahl', 'Weiter: Wesentliches filtern');
  }
  function viewAuswahl() {
    return section('auswahl', 'search', 'Wesentliches filtern', 'Weglassen ist bei der Mediation keine Schwäche, sondern Teil der Aufgabe.', D.auswahl,
      h('div', { class: 'callout' }, 'Fallen meist weg: Wiederholungen, Füllwendungen („wie bereits erwähnt“, „es ist also so, dass“), Hintergrund, der für den Zweck keine Rolle spielt, und Informationen für andere Zielgruppen.'), 'umschreiben', 'Weiter: Umschreiben');
  }
  function viewUmschreiben() {
    var top = h('div', { class: 'card' }, h('h3', {}, 'Drei Wege, wenn ein Wort fehlt'),
      h('table', { class: 't' },
        h('tr', {}, h('td', {}, h('strong', {}, 'Umschreiben')), h('td', {}, 'a person who … / a place where … / something that …')),
        h('tr', {}, h('td', {}, h('strong', {}, 'Begriff + Erklärung')), h('td', {}, 'works council (the employees’ representatives)')),
        h('tr', {}, h('td', {}, h('strong', {}, 'Allgemeiner sagen')), h('td', {}, '„Kartonage“ → cardboard; „Verkaufsfläche“ → shop area'))),
      h('p', { class: 'small muted' }, 'Wörterbuch: Hat ein Wort mehrere Bedeutungen, wähle die, die in den Satz passt – Pfand ist bei Bechern deposit, nicht pledge.'));
    return section('umschreiben', 'swap', 'Umschreiben statt übersetzen', 'Sinn vermitteln, wo die wörtliche Übersetzung scheitert.', D.umschreiben, top, 'textsorte', 'Weiter: Textsorte E-Mail');
  }
  function viewTextsorte() {
    var top = h('div', { class: 'card' }, h('h3', {}, 'Bauplan einer Info-E-Mail'),
      LL.steps([['Anrede', 'Dear Ms Dawson,'], ['Anlass', 'I am writing to inform you about …'], ['Informationen', 'kurze Absätze, wichtigstes zuerst'], ['Schluss & Gruß', 'If you have any questions … / Kind regards,']]));
    return section('textsorte', 'mail', 'Textsorte E-Mail', 'Die Form gehört zur Bewertung.', D.textsorte, top, 'bewerten', 'Weiter: Bewerten lernen');
  }
  function viewBewerten() {
    var top = h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Ausgangstext (Aushang)'), h('div', { class: 'script', style: 'white-space:pre-wrap' }, D.rateSource)),
      h('div', { class: 'callout frame' }, h('strong', {}, 'Aufgabe: '), D.rateTask));
    return section('bewerten', 'eye', 'Bewerten lernen', 'Drei Fassungen desselben Aushangs – welche erfüllt den Auftrag?', D.rate, top, 'm1', 'Zu Mediation 1');
  }

  /* ------------------------------------------------------------ Mediationen */
  var MODE = { guided: 'geführt', outline: 'mit Inhaltsliste', sim: 'Prüfungssimulation' };
  var scenPart = {};
  function viewScenario(sc) {
    var box = h('div');
    box.append(h('div', { class: 'card accent hero' }, h('div', { class: 'hero-ico' }, h('strong', { style: 'font-size:1.4rem' }, String(sc.num))),
      h('div', {}, h('div', { class: 'row' }, h('span', { class: 'pill' }, 'Mediation ' + sc.num), h('span', { class: 'pill' }, MODE[sc.mode]), LL.get('m.done.' + sc.id) ? h('span', { class: 'pill ok' }, '✓ geschafft') : null),
        h('h1', { style: 'margin-top:6px' }, sc.title), h('p', { class: 'muted' }, sc.topic))));
    box.append(h('div', { class: 'callout frame' }, h('strong', {}, 'Situation: '), sc.situation));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Aufgabe'), h('p', {}, sc.task), h('p', { class: 'small muted' }, 'Richtwert: ca. ' + sc.range[0] + '–' + sc.range[1] + ' Wörter.')));
    var parts = sc.mode === 'guided' ? ['plan', 'write', 'check'] : ['write', 'check'];
    var LBL = { plan: '1 · Stichpunkte', write: (sc.mode === 'guided' ? '2' : '1') + ' · Schreiben', check: (sc.mode === 'guided' ? '3' : '2') + ' · Selbstcheck & Musterlösung' };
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
    show(scenPart[sc.id] || (LL.get('m.done.' + sc.id) ? 'check' : parts[0]));
    return box;
  }

  function buildPlan(sc, toWrite) {
    var key = 'm.' + sc.id + '.plan.', areas = {};
    var form = h('div', { class: 'plan' });
    sc.plan.forEach(function (s) {
      var ta = track(h('textarea', { rows: 2, placeholder: s[2] || 'Ein bis zwei englische Sätze' }));
      ta.value = LL.get(key + s[0], ''); ta.oninput = function () { LL.set(key + s[0], ta.value); };
      areas[s[0]] = ta;
      form.append(h('div', { class: 'pslot' }, h('label', {}, s[1]), ta));
    });
    var build = h('button', { class: 'btn', type: 'button' }, 'E-Mail zusammensetzen →');
    build.onclick = function () {
      var txt = sc.plan.map(function (s) { return areas[s[0]].value.trim(); }).filter(Boolean).join('\n\n');
      if (countWords(txt) < 40) { LL.toast('Füll zuerst die Felder aus'); return; }
      var cur = LL.get('m.' + sc.id + '.text', '');
      if (cur.trim() && !window.confirm('Im Schreibfeld steht schon ein Text. Durch den neuen Entwurf ersetzen?')) { toWrite(); return; }
      LL.set('m.' + sc.id + '.text', txt); toWrite();
    };
    return h('div', {}, h('div', { class: 'callout' }, 'Die Leitfragen führen dich durch die wichtigen Inhalte. Lies die passende Stelle im deutschen Text, schau dann weg und schreib auf Englisch, was gemeint ist – nicht Wort für Wort.'),
      phraseBar(false),
      h('div', { class: 'split' }, sourcePane(sc), h('div', { class: 'card' }, h('h3', {}, 'Stichpunkte und Sätze'), form, h('div', { class: 'row' }, build))));
  }

  function editorBlock(sc, opts) {
    var key = 'm.' + sc.id + '.text';
    var ta = track(h('textarea', { placeholder: 'Schreib hier deine E-Mail. Neuer Absatz = Enter.', spellcheck: 'false' }));
    ta.value = LL.get(key, '');
    var panel = h('div', { class: 'card checkpanel' });
    var go = h('button', { class: 'btn', type: 'button' }, 'Fertig – zum Selbstcheck →');
    function upd() {
      var a = analyze(ta.value, sc);
      panel.innerHTML = '';
      panel.append(h('h3', {}, opts.full ? 'Text-Check' : 'Wortzahl'), h('div', {}, checkRows(a, sc, opts.full)));
      if (!opts.full) panel.append(h('p', { class: 'small muted' }, 'Der ausführliche Check kommt im Selbstcheck.'));
      go.disabled = a.words < 80; go.title = a.words < 80 ? 'Ab 80 Wörtern möglich' : '';
    }
    ta.oninput = function () { LL.set(key, ta.value); upd(); };
    upd();
    go.onclick = opts.onDone;
    return h('div', { class: 'medgrid' }, sourcePane(sc), h('div', { class: 'card editor' }, ta, h('div', { class: 'row', style: 'margin-top:10px' }, go, h('span', { class: 'small muted' }, 'Wird automatisch gespeichert.'))), panel);
  }

  function buildWrite(sc, toCheck) {
    var box = h('div');
    if (sc.mode === 'guided') {
      box.append(h('div', { class: 'callout' }, 'Überarbeite deinen Entwurf: Stimmen alle Zahlen? Steht noch ein deutsches Wort drin? Sind die Sätze kurz genug? Der Text-Check rechts hilft dir.'));
      box.append(phraseBar(false), editorBlock(sc, { full: true, onDone: toCheck }));
      return box;
    }
    if (sc.mode === 'outline') {
      box.append(h('details', { class: 'card' }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Hilfe: Diese Inhaltspunkte sollten drin sein'),
        h('ol', {}, sc.points.map(function (p) { return h('li', {}, p[0]); })),
        h('p', { class: 'small muted' }, 'Versuche es erst ohne diese Liste: Markiere selbst, was Mr Ortega braucht. Achtung – nicht alles im Rundschreiben betrifft ihn.')));
      box.append(phraseBar(false), editorBlock(sc, { full: true, onDone: toCheck }));
      return box;
    }
    var mins = sc.minutes || 30, tm = h('span', { class: 'timer' }, mins + ':00');
    var startCard = h('div', { class: 'card accent' }, h('h2', {}, 'Bereit für die Simulation?'),
      h('ul', {}, h('li', {}, 'Zeit: ' + mins + ' Minuten.'), h('li', {}, 'Kein Text-Check, keine Redemittel während des Schreibens. Ein Wörterbuch darfst du benutzen.'),
        h('li', {}, 'Lies zuerst die Situation genau: Was will Mr Reed wissen? Markiere dann im Text, schreib Stichpunkte, dann die E-Mail.')));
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
    if (LL.get('m.' + sc.id + '.text', '').trim()) box.append(h('p', { class: 'small muted' }, 'Du hast hier schon einen Text begonnen. Er erscheint wieder, sobald du startest.'));
    return box;
  }

  function feedbackPrompt(sc, text) {
    return 'Du bist meine Englischlehrkraft und bereitest mich auf die Abschlussprüfung der Höheren Handelsschule vor (Prüfungsteil: Mediation Deutsch → Englisch).\n\n' +
      'SITUATION\n' + sc.situation + '\n\nAUFGABE\n' + sc.task + '\n\nDEUTSCHER AUSGANGSTEXT\n' + sc.source + '\n\nMEINE MEDIATION\n' + text + '\n\n' +
      'SO SOLLST DU FEEDBACK GEBEN\n' +
      '1. Nenne kurz zwei Stärken.\n' +
      '2. Prüfe, ob alle für Empfänger und Zweck wichtigen Inhalte enthalten und korrekt sind (Zahlen, Daten, Namen). Liste fehlende oder falsche Punkte auf.\n' +
      '3. Nenne höchstens drei sprachliche Verbesserungen. Zitiere dafür einen Satz aus meinem Text und zeige eine bessere Version. Achte besonders auf Wort-für-Wort-Übersetzungen.\n' +
      '4. Schreib meinen Text NICHT komplett neu. Ich überarbeite ihn selbst und schicke ihn dir noch einmal.\n' +
      'Antworte auf Deutsch, kurz und konkret.';
  }

  function buildCheck(sc, toWrite) {
    var key = 'm.' + sc.id, text = LL.get(key + '.text', ''), a = analyze(text, sc), box = h('div');
    if (a.words < 80) {
      box.append(h('div', { class: 'card' }, h('h3', {}, 'Noch zu kurz für den Selbstcheck'), h('p', {}, 'Dein Text hat ' + a.words + ' Wörter. Ab 80 Wörtern kannst du ihn hier prüfen.'),
        h('button', { class: 'btn', type: 'button', onclick: toWrite }, '← Zurück zum Schreiben')));
      return box;
    }
    box.append(h('div', { class: 'writegrid' },
      h('div', { class: 'card' }, h('h3', {}, 'Deine Mediation'), h('div', { class: 'script' }, text), h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn ghost small', type: 'button', onclick: toWrite }, LL.icon('pen', 16), ' Überarbeiten'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { copyText(text); } }, LL.icon('copy', 16), ' Text kopieren'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { download('Mediation-' + sc.title.replace(/[^A-Za-z0-9äöüÄÖÜß]+/g, '-') + '.txt', text); } }, LL.icon('note', 16), ' Als Datei speichern'))),
      h('div', { class: 'card checkpanel' }, h('h3', {}, 'Text-Check'), checkRows(a, sc, true))));
    var saved = LL.get(key + '.rub', null), savedPts = LL.get(key + '.pts', null);
    var pboxes = sc.points.map(function (p, i) {
      var cb = h('input', { type: 'checkbox' }); if (savedPts) { cb.checked = savedPts.indexOf(i) >= 0; cb.disabled = true; }
      return [cb, p, a.hits[i]];
    });
    var content = h('div', { class: 'card' }, h('h2', {}, 'Inhaltsliste'), h('p', { class: 'small muted' }, 'Hake an, was in deiner Mediation steht – vollständig und korrekt. Das Radar markiert, wo es passende Schlüsselwörter gefunden hat.'),
      h('div', { class: 'points' }, pboxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][0], h('span', { class: 'small ' + (b[2] ? 'radar-on' : 'muted') }, b[2] ? '  · Radar: gefunden' : '  · Radar: nichts gefunden'))); })));
    var boxes = D.rubric.map(function (r) { var cb = h('input', { type: 'checkbox' }); if (saved) { cb.checked = saved.indexOf(r[0]) >= 0; cb.disabled = true; } return [cb, r]; });
    var rub = h('div', { class: 'card accent' }, h('h2', {}, 'Selbstcheck'), h('p', { class: 'small muted' }, 'Hake nur an, was wirklich erfüllt ist.'),
      h('div', { class: 'points' }, boxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][1])); })));
    var after = h('div');
    function reveal(score, pts) {
      after.innerHTML = '';
      after.append(h('div', { class: 'fb ok' }, 'Inhalt: ' + pts + ' von ' + sc.points.length + ' Punkten · Selbstcheck: ' + score + ' von ' + D.rubric.length + ' Kriterien. ' +
        (score >= 7 && pts >= sc.points.length - 1 ? 'Prüfungsreif.' : 'Nimm dir beim Überarbeiten zuerst die fehlenden Inhaltspunkte vor – sie bringen die meisten Punkte.')));
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Musterlösung'), h('p', { class: 'small muted' }, 'Eine mögliche Lösung. Deine Formulierungen dürfen ganz anders sein – vergleiche vor allem: Welche Inhalte sind drin, welche wurden weggelassen?'),
        h('div', { class: 'sample', style: 'white-space:pre-wrap' }, sc.model), h('p', { class: 'small muted' }, countWords(sc.model) + ' Wörter')));
      var fp = feedbackPrompt(sc, text);
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Feedback von deiner KI'), h('p', { class: 'small muted' }, 'Der Prompt enthält Situation, Ausgangstext und deine Mediation.'),
        h('textarea', { readonly: true, rows: 8, style: 'font-size:.85rem' }, fp), h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: function () { copyText(fp); } }, LL.icon('copy'), ' Feedback-Prompt kopieren'))));
      var nx = D.scenarios[sc.num];
      after.append(h('div', { class: 'row' }, nx ? nextBtn(nx.id, 'Weiter zu Mediation ' + nx.num) : nextBtn('cert', 'Zum Zertifikat')));
    }
    if (saved) {
      rub.append(h('div', { class: 'row' }, h('button', { class: 'btn ghost small', type: 'button', onclick: function () { LL.set(key + '.rub', null); LL.set(key + '.pts', null); toWrite(); } }, 'Text überarbeitet? Neu prüfen')));
      reveal(saved.length, (savedPts || []).length);
    } else {
      var sv = h('button', { class: 'btn', type: 'button' }, 'Selbstcheck abschließen');
      sv.onclick = function () {
        var on = boxes.filter(function (b) { return b[0].checked; }).map(function (b) { return b[1][0]; });
        var pts = []; pboxes.forEach(function (b, i) { if (b[0].checked) pts.push(i); });
        boxes.concat(pboxes).forEach(function (b) { b[0].disabled = true; }); sv.remove();
        LL.set(key + '.rub', on); LL.set(key + '.pts', pts);
        if (!LL.get('m.done.' + sc.id)) { LL.set('m.done.' + sc.id, true); LL.addXp(20 + on.length * 3 + pts.length * 3); }
        var total = on.length + pts.length, max = D.rubric.length + sc.points.length;
        LL.set(key + '.score', Math.max(total, LL.get(key + '.score', 0))); LL.set(key + '.max', max);
        renderNav(); reveal(on.length, pts.length); after.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      rub.append(h('div', { class: 'row' }, sv));
    }
    box.append(content, rub, after);
    return box;
  }

  /* ------------------------------------------------------------ KI, FAQ, Zertifikat, Schlüssel */
  function viewKi() {
    var box = h('div', {}, pageHead('spark', 'KI-Training', 'Neue deutsche Ausgangstexte im Prüfungsformat erzeugen und Feedback zu deiner Mediation bekommen.'));
    var topic = h('select', {}, D.aiThemes.map(function (t) { return h('option', { value: t }, t); }));
    var medium = h('select', {}, ['E-Mail an eine Kollegin / einen Kollegen', 'E-Mail an einen Geschäftspartner', 'Kurzes Infoblatt', 'Notiz für die Vorgesetzte'].map(function (t) { return h('option', { value: t }, t); }));
    var lvl = h('select', {}, h('option', { value: 'B1' }, 'B1'), h('option', { value: 'B2', selected: true }, 'B2'));
    var out = h('textarea', { readonly: true, rows: 16, style: 'font-size:.88rem' });
    function build() {
      out.value =
'Du bist meine Englischlehrkraft und trainierst mit mir die Mediation Deutsch → Englisch für die Abschlussprüfung der Höheren Handelsschule (Niveau ' + lvl.value + ').\n\n' +
'1. Erstelle eine kurze Situation auf Englisch: Ich arbeite in einem erfundenen deutschen Unternehmen und soll für eine Person, die kein Deutsch spricht, Informationen weitergeben. Thema: "' + topic.value + '". Textsorte meiner Mediation: ' + medium.value + '. Nenne in der Situation, was die Person besonders wissen möchte.\n' +
'2. Schreibe dazu einen deutschen Ausgangstext (ca. 250 Wörter, z. B. Rundschreiben, Pressemitteilung, Infotext). Er soll auch Informationen enthalten, die für die Person NICHT wichtig sind.\n' +
'3. Formuliere die Aufgabe auf Deutsch. Gib Situation, Ausgangstext und Aufgabe aus – keine Lösung, keine Inhaltsliste. Warte dann auf meine Mediation.\n' +
'4. Wenn ich meine Mediation schicke: Nenne zwei Stärken, dann eine Liste der Inhaltspunkte, die gefehlt haben oder falsch sind, und höchstens drei sprachliche Verbesserungen mit Zitat und besserer Version.\n' +
'5. Schreib meinen Text nicht neu. Ich überarbeite ihn und schicke ihn noch einmal. Erst danach darf ich dich um eine Musterlösung bitten.\n\n' +
'Antworte auf Deutsch, kurz und konkret.';
    }
    [topic, medium, lvl].forEach(function (s) { s.onchange = build; }); build();
    var copy = h('button', { class: 'btn', type: 'button' }, LL.icon('copy'), ' Prompt kopieren');
    copy.onclick = function () { copyText(out.value); LL.set('m.ki', true); renderNav(); };
    function lab(t, el) { return h('label', { style: 'display:block;margin:8px 0' }, h('div', { class: 'small muted' }, t), el); }
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Neue Übungsaufgabe'), h('div', { class: 'grid g3' }, lab('Thema', topic), lab('Textsorte', medium), lab('Niveau', lvl))),
      h('div', { class: 'card accent' }, h('h3', {}, 'Dein Prompt'), out, h('div', { class: 'row', style: 'margin-top:10px' }, copy)),
      h('div', { class: 'card' }, h('h3', {}, 'Tipp'), h('p', {}, 'Für Feedback zu einer Mediation von dieser Seite nimm den Feedback-Prompt im Selbstcheck – er enthält Ausgangstext und deinen Text schon.'),
        h('p', { class: 'small muted' }, 'KI kann Fehler machen. Wenn dir eine Korrektur seltsam vorkommt, schlag im Wörterbuch nach oder frag deine Lehrkraft.')));
    return box;
  }

  function viewFaq() {
    LL.set('m.faq', true);
    var box = h('div', {}, pageHead('help', 'FAQ', 'Häufige Fragen zur Mediation.'));
    D.faq.forEach(function (f) { box.append(h('details', { class: 'faq' }, h('summary', {}, f[0]), h('p', {}, f[1]))); });
    return box;
  }

  function viewCert() {
    var open = D.scenarios.filter(function (s) { return !LL.get('m.done.' + s.id); });
    if (open.length && !LL.lk) return LL.certPending(open.map(function (s) { return 'Mediation ' + s.num + ' · ' + s.title; }), 'drei Mediationen jeweils mit Selbstcheck');
    LL.set('m.certSeen', true);
    var nameIn = h('input', { type: 'text', placeholder: 'Dein Name', value: LL.name(), style: 'min-width:240px' });
    var nm = h('div', { class: 'nm' }, LL.name() || '…');
    nameIn.oninput = function () { LL.set('name', nameIn.value.trim()); nm.textContent = nameIn.value.trim() || '…'; };
    var date = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    var logo = h('img', { src: 'bks-logo.png', alt: 'BKS', style: 'height:84px' });
    logo.onerror = function () { logo.replaceWith(h('strong', { style: 'color:var(--bks);font-size:1.4rem' }, 'BKS')); };
    return h('div', {},
      h('div', { class: 'card noprint' }, h('h3', {}, 'Dein Name auf dem Zertifikat'), nameIn),
      h('div', { class: 'cert' }, h('div', { class: 'row', style: 'justify-content:center;gap:8px' }, logo, h('span', { class: 'slg' }, 'SLG')),
        h('h1', {}, 'Finisher-Certificate'), h('p', {}, 'Mediation · Abschlussprüfung Englisch'), nm,
        h('p', {}, 'hat drei Mediationen geschrieben und selbstkritisch überprüft.'),
        h('div', { class: 'badges' }, D.scenarios.map(function (s) {
          var sc = LL.get('m.' + s.id + '.score'), m = LL.get('m.' + s.id + '.max');
          return h('div', { class: 'badge' }, h('div', { style: 'margin-bottom:6px' }, medal(s.id, 44)), h('strong', {}, 'Mediation ' + s.num), h('div', { class: 'small muted' }, s.title), m ? h('div', { class: 'small' }, sc + ' / ' + m + ' Punkte') : null);
        })),
        h('p', { class: 'muted' }, LL.xp() + ' XP · ' + date)),
      h('div', { class: 'row noprint', style: 'margin-top:14px' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Drucken / als PDF speichern'),
        h('button', { class: 'btn ghost', type: 'button', onclick: function () { go('ki'); } }, 'Weiter mit KI-Training')));
  }

  function viewLk() {
    var box = h('div', { class: 'key' }, pageHead('key', 'Lösungsschlüssel (Lehrkraft)', 'Lösungen der Bausteine, Inhaltslisten und Musterlösungen. Ausgangstexte selbst verfasst; Firmen und Personen erfunden.'));
    box.append(h('div', { class: 'card noprint' }, h('div', { class: 'row' },
      h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Schlüssel drucken / als PDF'),
      h('button', { class: 'btn ghost', type: 'button', onclick: function () { if (window.confirm('Den gespeicherten Schülerfortschritt in diesem Browser löschen?')) { LL.resetStudent(); LL.toast('Schülerfortschritt gelöscht'); } } }, 'Schülerfortschritt in diesem Browser zurücksetzen'))));
    function block(title, items) { var c = h('div', { class: 'card' }, h('h2', {}, title)); items.forEach(function (it, i) { c.append(h('div', { style: 'margin:8px 0' }, h('strong', {}, (i + 1) + '. ' + (it.q || it.title || '').replace(/\{\{\d+\}\}/g, '___')), solEl(it))); }); return c; }
    box.append(h('div', { class: 'card' }, h('h2', {}, 'Strategie-Check'), h('table', { class: 't' }, D.judge.map(function (j) { return h('tr', {}, h('td', {}, j.s), h('td', {}, (j.good ? 'hilfreich' : 'Fehler') + ' – ' + j.why)); }))));
    box.append(block('Auftrag entschlüsseln', D.auftrag), block('Wesentliches filtern', D.auswahl), block('Umschreiben', D.umschreiben), block('Textsorte E-Mail', D.textsorte), block('Bewerten lernen', D.rate));
    D.scenarios.forEach(function (s) {
      box.append(h('div', { class: 'card accent' }, h('h2', {}, 'Mediation ' + s.num + ' · ' + s.title + ' (' + MODE[s.mode] + ')'), h('div', { class: 'callout frame' }, s.situation), h('p', {}, s.task),
        h('details', { class: 'faq' }, h('summary', {}, 'Ausgangstext (' + countWords(s.source) + ' Wörter)'), h('div', { style: 'white-space:pre-wrap' }, s.source)),
        h('h3', {}, 'Inhaltspunkte'), h('ol', {}, s.points.map(function (p) { return h('li', {}, p[0]); })),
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
    var V = { intro: viewIntro, strategie: viewStrategie, auftrag: viewAuftrag, auswahl: viewAuswahl, umschreiben: viewUmschreiben, textsorte: viewTextsorte, bewerten: viewBewerten, ki: viewKi, faq: viewFaq, cert: viewCert, lk: viewLk };
    mainEl.append(sc ? viewScenario(sc) : (V[cur] || viewIntro)());
  }

  document.body.classList.add('f-mediation');
  LL.header({ title: 'Mediation' });
  navEl = h('nav', { class: 'nav' }); mainEl = h('main');
  layoutEl = h('div', { class: 'layout' }, navEl, mainEl);
  app.append(layoutEl);
  renderNav(); renderMain();
  window.__md = { analyze: function (t, id) { return analyze(t, scen(id)); } };
})();
