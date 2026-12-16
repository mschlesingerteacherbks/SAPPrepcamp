/* Engine Geschäftskorrespondenz */
(function () {
  var h = LL.h, D = window.GK;
  var renderTasks = LL.tasks.renderTasks, solEl = LL.tasks.solEl, countWords = LL.tasks.words;
  var app = document.getElementById('app');
  var TYPE = { e: 'Enquiry · Anfrage', o: 'Offer · Angebot', c: 'Complaint · Beschwerde' };
  var STEPS = [
    { id: 'intro', ico: 'flag', t: 'Start' },
    { id: 'strategie', ico: 'compass', t: 'Strategie' },
    { id: 'layout', ico: 'layers', t: 'Layout' },
    { sep: 'Anfrage (Enquiry)' },
    { id: 'e-ph', ico: 'book', t: 'Phrases Anfrage' },
    { id: 'e-auf', ico: 'list', t: 'Aufbau Anfrage' },
    { id: 'e1', ico: '1', t: 'Solarleuchten' },
    { id: 'e2', ico: '2', t: 'Kaffeekapseln' },
    { sep: 'Angebot (Offer)' },
    { id: 'o-ph', ico: 'book', t: 'Phrases Angebot' },
    { id: 'o-auf', ico: 'list', t: 'Aufbau Angebot' },
    { id: 'inco', ico: 'swap', t: 'Incoterms' },
    { id: 'o1', ico: '1', t: 'Lastenräder' },
    { id: 'o2', ico: '2', t: 'Schreibtische' },
    { sep: 'Beschwerde (Complaint)' },
    { id: 'c-ph', ico: 'book', t: 'Phrases Beschwerde' },
    { id: 'c-auf', ico: 'list', t: 'Aufbau Beschwerde' },
    { id: 'c1', ico: '1', t: 'Yogamatten' },
    { id: 'c2', ico: '2', t: 'Kaffeemaschinen' },
    { sep: 'Mehr' },
    { id: 'mix', ico: 'scale', t: 'Briefarten unterscheiden' },
    { id: 'ki', ico: 'spark', t: 'KI-Training' },
    { id: 'faq', ico: 'help', t: 'FAQ' },
    { id: 'cert', ico: 'award', t: 'Zertifikat' },
    { id: 'lk', ico: 'key', t: 'Lösungsschlüssel', lk: true }
  ];
  var cur = LL.get('g.cur', 'intro');
  var navEl, mainEl, layoutEl, activeTimer = null;

  /* Phrases flach */
  var PH = {};
  ['e', 'o', 'c'].forEach(function (t) {
    PH[t] = [];
    D.phrases[t].forEach(function (g) { g[2].forEach(function (p) { PH[t].push({ en: p[0], de: p[1], g: g[0], gde: g[1], i: PH[t].length }); }); });
  });
  function clean(s) { return String(s).replace(/\([^)]*\)/g, ' ').replace(/…|\.\.\.?/g, ' ').replace(/’/g, "'").toLowerCase().replace(/[^a-z0-9%€$'\/ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  PH.keys = {};
  ['e', 'o', 'c'].forEach(function (t) {
    PH.keys[t] = PH[t].map(function (p) {
      var w = clean(p.en).split('/')[0].trim().split(' ').filter(Boolean);
      if (w.length < 3) w = clean(p.en).replace(/\//g, ' ').split(' ').filter(Boolean);
      var runs = [], run = [];
      w.forEach(function (x) { if (/\d/.test(x)) { if (run.length) runs.push(run); run = []; } else run.push(x); });
      if (run.length) runs.push(run);
      var best = runs.sort(function (a, b) { return b.length - a.length; })[0] || [];
      return best.length >= 3 ? best.slice(0, 5).join(' ') : '';
    });
  });

  function scen(id) { return D.scenarios.filter(function (s) { return s.id === id; })[0]; }
  function isDone(id) { if (scen(id)) return !!LL.get('g.done.' + id); return id === 'cert' ? !!LL.get('g.certSeen') : !!LL.get('g.' + id); }
  function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
  function go(id) { stopTimer(); cur = id; LL.set('g.cur', id); renderNav(); renderMain(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function pageHead(ic, title, sub) { return LL.hero(ic, title, sub); }
  function nextBtn(id, label) { return h('button', { class: 'btn', type: 'button', onclick: function () { go(id); } }, label + ' →'); }
  function medal(id, size) { var s = LL.get('g.' + id + '.score'), m = LL.get('g.' + id + '.max'); return LL.medal(m ? s / m : null, size); }
  function copyText(txt) {
    var ok = function () { LL.toast('Kopiert'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fb); else fb();
    function fb() { var ta = h('textarea', {}); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { LL.toast('Bitte von Hand kopieren'); } ta.remove(); }
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }

  /* ------------------------------------------------------------ Start, Strategie */
  function viewIntro() {
    var inp = h('input', { type: 'text', placeholder: 'Vor- und Nachname', value: LL.name(), style: 'min-width:260px', autocomplete: 'name' });
    inp.oninput = function () { LL.set('name', inp.value.trim()); };
    return h('div', {},
      pageHead('mail', 'Geschäftskorrespondenz', 'Interaktion: 20 % deiner Abschlussprüfung. Du schreibst nach deutschen Vorgaben einen englischen Geschäftsbrief – Anfrage, Angebot oder Beschwerde.'),
      h('div', { class: 'card' }, h('h3', {}, 'Dein Name'), h('p', { class: 'muted' }, 'Er erscheint auf deinem Finisher-Certificate.'), inp),
      h('div', { class: 'card' }, h('h2', {}, 'So sieht die Aufgabe aus'),
        h('ul', {},
          h('li', {}, 'Eine Situation auf Deutsch: deine Firma, die Partnerfirma mit Anschrift, Ansprechperson, Anlass.'),
          h('li', {}, 'Die Aufgabe: „Nutzen Sie die Useful phrases und schreiben Sie eine Anfrage / ein Angebot / eine Beschwerde in Form einer E-Mail oder eines Briefes …“'),
          h('li', {}, 'Eine Liste mit Vorgaben in Stichpunkten – meist in der Reihenfolge der Useful phrases.'),
          h('li', {}, 'Bewertet werden Layout, Vollständigkeit der Vorgaben und die richtige Verwendung der Phrases.'))),
      h('div', { class: 'card' }, h('h2', {}, 'Ablauf'),
        LL.steps([['Layout', 'Bauplan und Formate'], ['Phrases', 'Karteikarten, Lücken, Puzzle'], ['Aufbau', 'Vorgaben in Phrases umsetzen'], ['Briefe', 'Je Briefart geführt und im Prüfungsformat']]),
        h('p', { class: 'muted small' }, 'Du kannst frei zwischen allen Bereichen wechseln; Erledigtes, Lernstand und Briefe bleiben in diesem Browser gespeichert.')),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { LL.set('g.intro', true); go('strategie'); } }, 'Los geht’s →')));
  }
  function viewStrategie() {
    var box = h('div', {}, pageHead('compass', 'Strategie', 'Sechs Gewohnheiten für einen Geschäftsbrief ohne Punktverlust.'));
    box.append(h('div', { class: 'grid g2' }, D.tips.map(function (t) { return h('div', { class: 'card tipcard' }, h('div', { class: 'tip-ico' }, LL.icon(t.ico, 20)), h('div', {}, h('h3', {}, t.t), h('p', {}, t.d))); })));
    var done = 0, total = D.judge.length, info = h('div', { class: 'small muted' }, '0 von ' + total), fin = h('div', { class: 'row' });
    var card = h('div', { class: 'card accent' }, h('h2', {}, 'Check: Hilfreich oder Fehler?'), info);
    D.judge.forEach(function (j, k) {
      var fb = h('div', { class: 'fb' }), ok = false;
      var yes = h('button', { class: 'btn ghost small', type: 'button' }, 'Hilfreich'), no = h('button', { class: 'btn ghost small', type: 'button' }, 'Fehler');
      function ans(v) {
        if (ok) return;
        if (v === j.good) { ok = true; yes.disabled = no.disabled = true; fb.className = 'fb ok'; fb.textContent = '✓ ' + j.why; done++; LL.addXp(5); info.textContent = done + ' von ' + total;
          if (done === total) { LL.set('g.strategie', true); renderNav(); fin.append(nextBtn('layout', 'Weiter zum Layout')); } }
        else { fb.className = 'fb bad'; fb.textContent = 'Überlege noch einmal.'; }
      }
      yes.onclick = function () { ans(true); }; no.onclick = function () { ans(false); };
      card.append(h('div', { class: 'task' }, h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(k + 1)), j.s), h('div', { class: 'row' }, yes, no), fb));
    });
    card.append(fin); box.append(card);
    return box;
  }

  /* ------------------------------------------------------------ Briefvorschau */
  function letterPreview(f) {
    var L = function (cls, txt) { return txt ? h('div', { class: 'lp-' + cls }, txt) : null; };
    if (f.mode === 'email') {
      return h('div', { class: 'letter email' },
        h('div', { class: 'lp-mailhead' }, h('div', {}, h('strong', {}, 'To: '), f.to || ''), h('div', {}, h('strong', {}, 'Date: '), f.date || ''), h('div', {}, h('strong', {}, 'Subject: '), f.subj || ''), f.att ? h('div', {}, h('strong', {}, 'Attachment(s): '), f.att) : null),
        L('sal', f.sal), L('body', f.body), L('close', f.close), h('div', { class: 'lp-sigblock' }, [f.name, f.dept, f.company, f.contact].filter(Boolean).join('\n')));
    }
    return h('div', { class: 'letter' },
      L('head', f.head), L('ref', f.ref), L('date', f.date), L('special', f.special), L('addr', f.addr), L('attn', f.attn), L('sal', f.sal),
      f.subj ? h('div', { class: 'lp-subj' }, f.subj) : null, L('body', f.body), L('close', f.close), L('company', f.company),
      h('div', { class: 'lp-sig' }, (f.name || '').replace(/\s*\(.*\)\s*/, '')), L('name', [f.name, f.dept].filter(Boolean).join('\n')), L('enc', f.enc));
  }

  /* ------------------------------------------------------------ Layout-Check */
  var MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
  var EN_COUNTRY = /^(united kingdom|great britain|england|scotland|wales|ireland|united states|usa|south africa|netherlands|australia|china|nigeria|uk)$/i;
  function layoutCheck(f, sc) {
    var R = [], email = f.mode === 'email';
    function r(st, label, det) { R.push([st, label, det || '']); }
    var all = [f.head, f.addr, f.attn, f.sal, f.body, f.name, f.to, f.contact].join('\n');
    var sal = (f.sal || '').trim(), close = (f.close || '').trim();
    if (!email) {
      var hl = (f.head || '').split('\n').filter(function (x) { return x.trim(); });
      r(hl.length >= 4 && /@/.test(f.head) && /germany/i.test(f.head) ? 'ok' : hl.length >= 3 ? 'warn' : 'bad', 'Briefkopf', 'Firma, Straße, PLZ Ort, Germany, E-Mail');
      r(/^[A-ZÄÖÜ]{1,3}\s?\/\s?[A-ZÄÖÜ]{1,3}$/.test((f.ref || '').trim()) ? 'ok' : f.ref ? 'warn' : 'bad', 'Bezugszeichen', 'Initialen, z. B. JW/JW');
    } else {
      r(/@/.test(f.to || '') ? 'ok' : 'bad', 'Empfänger-Adresse (To)', 'E-Mail-Adresse aus der Situation');
    }
    var d = (f.date || '').trim();
    r(new RegExp('^\\d{1,2} (' + MONTHS + ') \\d{4}$').test(d) ? 'ok' : /^\d+[./-]\d+/.test(d) ? 'bad' : d ? 'warn' : 'bad', 'Datum', d && /^\d+[./-]/.test(d) ? 'Nur Zahlen sind missverständlich: 16 December 2026' : 'Tag – Monat ausgeschrieben – Jahr: 16 December 2026');
    if (!email) {
      if ((f.special || '').trim()) r(f.special === f.special.toUpperCase() ? 'ok' : 'warn', 'Special marking', 'in Großbuchstaben: URGENT');
      var al = (f.addr || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      var last = al[al.length - 1] || '';
      var stA = al.length < 3 ? 'bad' : EN_COUNTRY.test(last) ? 'bad' : last === last.toUpperCase() && /[A-ZÄÖÜ]{4}/.test(last) ? 'ok' : 'warn';
      r(stA, 'Empfängeranschrift', EN_COUNTRY.test(last) ? 'Land auf Deutsch: z. B. VEREINIGTES KÖNIGREICH, IRLAND' : 'mind. 3 Zeilen, letzte Zeile: Land auf Deutsch in Großbuchstaben');
      var pc = al.filter(function (x) { return /\b[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}\b/.test(x); })[0];
      if (pc) r(/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/.test(pc) ? 'ok' : 'warn', 'UK-Postleitzahl', 'eigene Zeile; Ort darüber in Großbuchstaben');
      if ((f.attn || '').trim() || needs(sc, 'attn')) r(/^attn\.?\s+\S+/i.test((f.attn || '').trim()) && /department|director|manager|,/i.test(f.attn) ? 'ok' : f.attn ? 'warn' : 'bad', 'Attn.-Zeile', 'Attn. Ms … , … Department');
    }
    var badTitle = /\b(Mrs|Miss)\b/.test(all);
    r(badTitle ? 'bad' : 'ok', badTitle ? 'Mrs/Miss gefunden' : 'Anrede für Frauen: Ms', badTitle ? 'Bei uns gilt immer Ms.' : '');
    var salOk = /^Dear (Sir or Madam|(Ms|Mr) [A-Z][\w'’-]+)$/.test(sal.replace(/[,:]$/, ''));
    r(!sal ? 'bad' : salOk ? (/[,:]$/.test(sal) ? 'warn' : 'ok') : 'warn', 'Anrede', /[,:]$/.test(sal) ? 'ohne Satzzeichen (wie im Buch-Layout)' : 'Dear Ms … / Dear Mr … / Dear Sir or Madam');
    var want = /Sir or Madam/.test(sal) ? 'Yours faithfully' : /^Dear (Ms|Mr|Mrs|Miss) /.test(sal) ? 'Yours sincerely' : '';
    var cl = close.replace(/[,]$/, '');
    r(!close ? 'bad' : want && cl !== want ? 'bad' : /,$/.test(close) ? 'warn' : 'ok', 'Grußformel', want && cl !== want ? 'Zu „' + sal + '“ passt „' + want + '“.' : /,$/.test(close) ? 'ohne Komma' : 'passend zur Anrede');
    var subj = (f.subj || '').trim(), words = subj.split(/\s+/).filter(function (w) { return w.length > 3; });
    var caps = words.slice(1).filter(function (w) { return /^[A-Z]/.test(w); }).length;
    r(!subj ? 'bad' : subj === subj.toUpperCase() && /[A-Z]{4}/.test(subj) ? 'warn' : words.length > 3 && caps > (words.length - 1) * 0.6 ? 'warn' : 'ok', 'Betreff', subj && subj === subj.toUpperCase() ? 'nicht in Großbuchstaben' : 'erstes Wort groß, sonst klein (außer Namen)');
    var body = (f.body || '').trim(), paras = body.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length;
    r(!body ? 'bad' : /^[a-z]/.test(body) ? 'warn' : paras >= 3 ? 'ok' : 'warn', 'Text', paras < 3 ? 'Absätze mit Leerzeile trennen' : 'erstes Wort groß, Absätze');
    var ph = /…|\.\.\.|\((product|goods|name|date|time|article|place|e\.g\.)/i.test(body);
    if (body) r(ph ? 'bad' : 'ok', ph ? 'Platzhalter im Text' : 'Keine Platzhalter mehr', ph ? '… und (product) durch konkrete Angaben ersetzen' : '');
    if (!email) r((f.company || '').trim() ? 'ok' : 'bad', 'Firmenname unter dem Gruß', '');
    var dept = (f.dept || '').trim();
    r(!(f.name || '').trim() ? 'bad' : /sachbearbeit|abteilung|einkauf|verkauf|leiter/i.test(dept) ? 'bad' : dept ? 'ok' : 'warn', 'Name und Abteilung', /sachbearbeit|abteilung|einkauf|verkauf/i.test(dept) ? 'Abteilung auf Englisch: Purchasing / Sales / Export Department' : 'z. B. Purchasing Department');
    var needEnc = /enclos|attached|photograph/i.test(body);
    if (email) { if (needEnc) r((f.att || '').trim() ? 'ok' : 'bad', 'Anhang', 'Du erwähnst etwas im Anhang – Attachment(s) angeben.'); }
    else if (needEnc || (f.enc || '').trim()) r(!(f.enc || '').trim() ? 'bad' : /^encs?\b/i.test(f.enc.trim()) ? 'ok' : 'warn', 'Anlagenvermerk', needEnc && !(f.enc || '').trim() ? 'Du erwähnst eine Anlage – unten Enc / Encs angeben.' : 'Enc (eine) / Encs (mehrere)');
    return R;
  }
  function needs(sc, field) { return sc && sc.points.some(function (p) { return p[1] === field; }); }
  function pointHits(f, sc) {
    return sc.points.map(function (p) {
      if (p[1] === 'date') return new RegExp('^\\d{1,2} (' + MONTHS + ') \\d{4}$').test((f.date || '').trim());
      var src = p[1] === 'attn' ? [f.attn, f.sal, f.to].join(' ') : f.body || '';
      return p[2] ? new RegExp(p[2], 'i').test(src) : false;
    });
  }
  function phraseHits(body, t) {
    var b = ' ' + clean(body) + ' ';
    return PH.keys[t].map(function (k, i) { return k && k.split(' ').length >= 3 && b.indexOf(' ' + k + ' ') >= 0 ? i : -1; }).filter(function (i) { return i >= 0; });
  }
  function checkPanel(f, sc) {
    var rows = layoutCheck(f, sc).map(function (x) { return h('div', { class: 'crow' }, h('span', { class: 'dot ' + x[0] }), h('div', {}, h('strong', {}, x[1]), x[2] ? h('div', { class: 'small muted' }, x[2]) : null)); });
    var hits = pointHits(f, sc), n = hits.filter(Boolean).length, ph = phraseHits(f.body || '', sc.type);
    rows.push(h('div', { class: 'crow' }, h('span', { class: 'dot ' + (n >= sc.points.length - 1 ? 'ok' : n >= sc.points.length - 3 ? 'warn' : 'bad') }), h('div', {}, h('strong', {}, 'Vorgaben-Radar: ' + n + ' von ' + sc.points.length), h('div', { class: 'small muted' }, 'Hinweis anhand von Schlüsselwörtern – genau prüfst du im Selbstcheck.'))));
    rows.push(h('div', { class: 'crow' }, h('span', { class: 'dot ' + (ph.length >= 5 ? 'ok' : ph.length >= 2 ? 'warn' : (f.body ? 'bad' : '')) }), h('div', {}, h('strong', {}, 'Useful phrases erkannt: ' + ph.length), h('div', { class: 'small muted' }, 'Erkennung über den Anfang der Phrase.'))));
    return rows;
  }

  /* ------------------------------------------------------------ Layout-Seite */
  function viewLayout() {
    var box = h('div', {}, pageHead('layers', 'Layout', 'Der Bauplan gilt für alle Briefarten. Er wird in der Prüfung mitbewertet.'));
    box.append(h('div', { class: 'split' },
      h('div', { class: 'card' }, h('h3', {}, 'Musterbrief'), letterPreview(D.sampleLetter)),
      h('div', { class: 'card' }, h('h3', {}, 'Die zwölf Bausteine'), h('ol', { class: 'lparts' }, D.layoutParts.map(function (p) { return h('li', {}, h('strong', {}, p[0]), h('div', { class: 'small' }, p[1])); })),
        h('p', { class: 'small muted' }, 'Zwischen den Bausteinen steht jeweils eine Leerzeile. Für Frauen gilt bei uns immer Ms – kein Mrs, kein Miss.'))));
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Anrede und Gruß'),
      h('table', { class: 't' }, h('tr', {}, h('th', {}, 'Anrede'), h('th', {}, 'Gruß'), h('th', {}, 'Wann?')),
        h('tr', {}, h('td', {}, 'Dear Sir or Madam'), h('td', {}, 'Yours faithfully'), h('td', {}, 'Name der Person unbekannt')),
        h('tr', {}, h('td', {}, 'Dear Ms Green / Dear Mr Green'), h('td', {}, 'Yours sincerely'), h('td', {}, 'Name bekannt – die häufigste Form'))),
      h('p', { class: 'small muted' }, 'Beide ohne Satzzeichen. Unter den Gruß kommt der Firmenname.')));
    box.append(h('details', { class: 'card' }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Und bei der E-Mail?'),
      h('table', { class: 't', style: 'margin-top:8px' }, D.emailParts.map(function (p) { return h('tr', {}, h('td', {}, h('strong', {}, p[0])), h('td', {}, p[1])); })),
      h('p', { class: 'small muted' }, 'Kein Briefkopf, keine Empfängeranschrift, keine Bezugszeichen – dafür ein vollständiger Signaturblock.')));
    var fin = h('div', { class: 'row', style: 'margin-top:10px' }), practice = !!LL.get('g.layout');
    box.append(h('h2', { style: 'margin-top:18px' }, 'Übungen'), renderTasks(D.layout, { practice: practice, onAllDone: function () {
      if (!practice) { LL.set('g.layout', true); LL.addXp(15); renderNav(); }
      fin.append(h('div', { class: 'fb ok', style: 'flex:1' }, '✓ Layout sitzt.'), nextBtn('e-ph', 'Weiter: Phrases Anfrage'));
    } }), fin);
    return box;
  }

  /* ------------------------------------------------------------ Phrasen-Trainer */
  var trainerTab = {};
  function boxes(t) { var b = LL.get('g.box.' + t, null); if (!b || b.length !== PH[t].length) b = PH[t].map(function () { return 0; }); return b; }
  function setBox(t, i, v) { var b = boxes(t); b[i] = v; LL.set('g.box.' + t, b); }
  function viewPhrases(t) {
    var box = h('div', {}, pageHead('book', 'Useful phrases · ' + TYPE[t], PH[t].length + ' Phrases in Buchreihenfolge. Ziel: Deutsch sehen – Englisch können.'));
    var stat = h('div', { class: 'card' });
    function drawStat() {
      var b = boxes(t), n0 = b.filter(function (x) { return x === 0; }).length, n3 = b.filter(function (x) { return x >= 3; }).length;
      stat.innerHTML = '';
      stat.append(h('div', { class: 'row' }, h('strong', {}, 'Dein Lernstand'), h('span', { class: 'pill' }, 'neu/unsicher: ' + n0), h('span', { class: 'pill' }, 'am Üben: ' + (b.length - n0 - n3)), h('span', { class: 'pill ok' }, 'sicher: ' + n3)),
        h('div', { class: 'progress', style: 'margin-top:8px' }, h('div', { style: 'width:' + Math.round(n3 / b.length * 100) + '%' })),
        h('p', { class: 'small muted' }, '„Sicher“ ist eine Phrase, die du in den Karteikarten dreimal gewusst hast. Wiederhole mehrmals pro Woche.'));
    }
    drawStat();
    box.append(stat);
    var tabs = h('div', { class: 'tabs' }), panel = h('div');
    var T = [['cards', 'Karteikarten'], ['gaps', 'Lückensätze'], ['puzzle', 'Satzpuzzle'], ['list', 'Liste']];
    function show(k) {
      trainerTab[t] = k; tabs.innerHTML = '';
      T.forEach(function (x) { tabs.append(h('button', { type: 'button', class: x[0] === k ? 'cur' : '', onclick: function () { show(x[0]); } }, x[1])); });
      panel.innerHTML = '';
      if (k === 'cards') panel.append(cards(t, drawStat));
      if (k === 'gaps') panel.append(gaps(t, drawStat));
      if (k === 'puzzle') panel.append(puzzle(t));
      if (k === 'list') panel.append(phraseList(t));
    }
    box.append(tabs, panel);
    show(trainerTab[t] || 'cards');
    return box;
  }
  function phraseList(t) {
    var c = h('div', { class: 'card' }, h('p', { class: 'small muted' }, 'Zum Nachschlagen und Ausdrucken. Lernen klappt besser mit Karteikarten und Lückensätzen.'),
      h('button', { class: 'btn ghost small noprint', type: 'button', onclick: function () { window.print(); } }, LL.icon('print', 16), ' Drucken'));
    D.phrases[t].forEach(function (g) {
      c.append(h('h3', { style: 'margin-top:14px' }, g[0] + ' · ' + g[1]),
        h('table', { class: 't phr' }, g[2].map(function (p) { return h('tr', {}, h('td', {}, p[1]), h('td', {}, p[0])); })));
    });
    return c;
  }
  function cards(t, onChange) {
    var wrap = h('div', { class: 'card accent' });
    var b = boxes(t);
    var queue = PH[t].filter(function (p) { return b[p.i] < 3; }).map(function (p) { return p.i; });
    if (!queue.length) queue = PH[t].map(function (p) { return p.i; });
    var total = queue.length, done = 0, known = 0;
    var info = h('div', { class: 'small muted' }), area = h('div');
    wrap.append(h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, 'Karteikarten'), h('span', { class: 'spacer', style: 'flex:1' }), info),
      h('p', { class: 'small muted' }, 'Lies die deutsche Seite, sag oder schreib dir die englische Phrase – dann aufdecken und ehrlich bewerten. Nicht gewusste Karten kommen gleich wieder.'), area);
    function next() {
      info.textContent = done + ' / ' + total + ' erledigt';
      area.innerHTML = '';
      if (!queue.length) {
        var ok = known >= Math.ceil(total * 0.7);
        if (!LL.get('g.' + t + '-ph') && ok) { LL.set('g.' + t + '-ph', true); LL.addXp(20); renderNav(); }
        area.append(h('div', { class: 'fb ok' }, '✓ Runde geschafft: ' + known + ' von ' + total + ' auf Anhieb gewusst.' + (ok ? '' : ' Wiederhole die Runde, bis du mindestens 70 % auf Anhieb weißt.')),
          h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: function () { wrap.replaceWith(cards(t, onChange)); } }, 'Neue Runde'),
            h('button', { class: 'btn ghost', type: 'button', onclick: function () { go(t + '-auf'); } }, 'Weiter: Aufbau')));
        onChange(); return;
      }
      var i = queue.shift(), p = PH[t][i], first = !p._seen;
      var flip = h('div', { class: 'flash' },
        h('div', { class: 'small muted' }, p.gde), h('div', { class: 'flash-de' }, p.de));
      var en = h('div', { class: 'flash-en', style: 'display:none' }, p.en);
      var btns = h('div', { class: 'row', style: 'display:none;margin-top:10px' });
      var show = h('button', { class: 'btn', type: 'button' }, LL.icon('eye', 16), ' Aufdecken');
      show.onclick = function () { en.style.display = 'block'; show.remove(); btns.style.display = 'flex'; };
      function rate(v) {
        var bx = boxes(t);
        if (v === 2) { setBox(t, i, Math.min(3, bx[i] + 1)); if (!p._again) known++; done++; LL.addXp(2); }
        if (v === 1) { p._again = true; queue.splice(Math.min(queue.length, 5), 0, i); }
        if (v === 0) { p._again = true; setBox(t, i, 0); queue.splice(Math.min(queue.length, 2), 0, i); }
        onChange(); next();
      }
      btns.append(h('button', { class: 'btn small', type: 'button', onclick: function () { rate(2); } }, 'Gewusst'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { rate(1); } }, 'Fast'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { rate(0); } }, 'Nicht gewusst'));
      area.append(flip, en, h('div', { class: 'row', style: 'margin-top:10px' }, show), btns);
    }
    PH[t].forEach(function (p) { p._again = false; });
    next();
    return wrap;
  }
  function pickRound(t, n) {
    var b = boxes(t);
    var arr = LL.shuffle(PH[t].map(function (p) { return p.i; })).sort(function (x, y) { return b[x] - b[y]; });
    return arr.slice(0, n).sort(function (x, y) { return x - y; });
  }
  function gaps(t, onChange) {
    var wrap = h('div', { class: 'card accent' }, h('h3', {}, 'Lückensätze'), h('p', { class: 'small muted' }, 'Ergänze die fehlenden Wörter der Phrase. Kleine Tippfehler werden toleriert, aber angezeigt.'));
    var list = pickRound(t, 8), ok = 0;
    list.forEach(function (i, k) {
      var p = PH[t][i];
      var parts = p.en.split(/(\s+)/), idxs = [];
      var inPar = false;
      parts.forEach(function (w, j) {
        if (/\(/.test(w)) inPar = true;
        var cand = !inPar && /^[A-Za-z’']{5,}[,.:]?$/.test(w) && j > 0;
        if (/\)/.test(w)) inPar = false;
        if (cand) idxs.push(j);
      });
      idxs = LL.shuffle(idxs).slice(0, p.en.length > 60 ? 2 : 1);
      var inputs = [];
      var line = h('div', { class: 'gaptext' }, h('span', { class: 'qnum' }, String(k + 1)));
      parts.forEach(function (w, j) {
        if (idxs.indexOf(j) >= 0) {
          var word = w.replace(/[,.:]$/, ''), tail = w.slice(word.length);
          var inp = h('input', { type: 'text', class: 'gap', style: 'width:' + Math.max(5, word.length * 0.75) + 'em', autocomplete: 'off', spellcheck: 'false' });
          inp._w = word; inputs.push(inp); line.append(inp, tail);
        } else line.append(w);
      });
      var fb = h('div', { class: 'fb' }), tries = 0, chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
      chk.onclick = function () {
        var all = true, typo = false;
        inputs.forEach(function (inp) {
          if (inp.disabled) return;
          var a = inp.value.trim().toLowerCase().replace(/’/g, "'"), w = inp._w.toLowerCase().replace(/’/g, "'");
          var good = a === w || (w.length >= 6 && lev(a, w) <= 1);
          if (good && a !== w) typo = true;
          inp.classList.toggle('ok', good); inp.classList.toggle('bad', !good);
          if (good) { inp.disabled = true; if (a !== w) inp.value = inp._w; } else all = false;
        });
        if (all) { chk.remove(); fb.className = 'fb ok'; fb.textContent = '✓ ' + (typo ? 'Fast richtig – achte auf die Schreibweise: ' : '') + p.en; if (!tries) { ok++; LL.addXp(4); setBox(t, i, Math.max(boxes(t)[i], 1)); onChange(); } }
        else { tries++; fb.className = 'fb bad'; fb.textContent = tries >= 2 ? 'Lösung: ' + inputs.map(function (x) { return x._w; }).join(' · ') + ' – tippe sie ab, um sie dir zu merken.' : 'Noch nicht. Deutsch: ' + p.de; }
      };
      inputs.forEach(function (inp) { inp.onkeydown = function (e) { if (e.key === 'Enter') chk.click(); }; });
      wrap.append(h('div', { class: 'task' }, h('div', { class: 'small muted' }, p.de), line, h('div', { class: 'row' }, chk), fb));
    });
    wrap.append(h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn ghost', type: 'button', onclick: function () { wrap.replaceWith(gaps(t, onChange)); } }, 'Neue Runde')));
    return wrap;
  }
  function chunksOf(en) {
    var toks = en.replace(/\s+/g, ' ').trim().split(' '), out = [], buf = [], par = 0;
    toks.forEach(function (w) { buf.push(w); par += (w.match(/\(/g) || []).length - (w.match(/\)/g) || []).length; if (par <= 0) { out.push(buf.join(' ')); buf = []; par = 0; } });
    if (buf.length) out.push(buf.join(' '));
    if (out.length > 12) { var m = []; for (var i = 0; i < out.length; i += 2) m.push(out.slice(i, i + 2).join(' ')); out = m; }
    return out;
  }
  function puzzle(t) {
    var wrap = h('div', { class: 'card accent' }, h('h3', {}, 'Satzpuzzle'), h('p', { class: 'small muted' }, 'Tippe die Bausteine in der richtigen Reihenfolge an. Ein Tipp auf einen gewählten Baustein nimmt ihn wieder heraus.'));
    pickRound(t, 6).forEach(function (i, k) {
      var p = PH[t][i], ch = chunksOf(p.en), order = [];
      var pool = h('div', { class: 'chips' }), ans = h('div', { class: 'puzzle-ans' }), fb = h('div', { class: 'fb' }), fin = false;
      var sh = LL.shuffle(ch.map(function (c, j) { return j; }));
      function draw() {
        pool.innerHTML = ''; ans.innerHTML = '';
        sh.forEach(function (j) { if (order.indexOf(j) < 0) pool.append(h('button', { class: 'chipbtn', type: 'button', onclick: function () { if (fin) return; order.push(j); draw(); } }, ch[j])); });
        order.forEach(function (j, pos) { ans.append(h('button', { class: 'chipbtn sel', type: 'button', onclick: function () { if (fin) return; order.splice(pos, 1); draw(); } }, ch[j])); });
        if (!order.length) ans.append(h('span', { class: 'small muted' }, 'Hier entsteht deine Phrase …'));
      }
      draw();
      var chk = h('button', { class: 'btn small', type: 'button' }, 'Prüfen');
      chk.onclick = function () {
        if (order.length < ch.length) { fb.className = 'fb info'; fb.textContent = 'Es fehlen noch Bausteine.'; return; }
        var built = order.map(function (j) { return ch[j]; }).join(' ');
        if (built === ch.join(' ')) { fin = true; chk.remove(); fb.className = 'fb ok'; fb.textContent = '✓ Richtig!'; LL.addXp(4); }
        else { fb.className = 'fb bad'; fb.textContent = 'Noch nicht ganz. Tipp: Der Satz beginnt mit „' + ch[0] + '“.'; }
      };
      wrap.append(h('div', { class: 'task' }, h('div', { class: 'q' }, h('span', { class: 'qnum' }, String(k + 1)), p.de), ans, pool, h('div', { class: 'row' }, chk), fb));
    });
    wrap.append(h('div', { class: 'row', style: 'margin-top:10px' }, h('button', { class: 'btn ghost', type: 'button', onclick: function () { wrap.replaceWith(puzzle(t)); } }, 'Neue Runde')));
    return wrap;
  }

  /* ------------------------------------------------------------ Aufbau, Incoterms, Mix */
  function section(id, ic, title, sub, items, extraTop, nextId, nextLabel) {
    var box = h('div', {}, pageHead(ic, title, sub));
    if (extraTop) box.append(extraTop);
    var fin = h('div', { class: 'row', style: 'margin-top:10px' }), practice = !!LL.get('g.' + id);
    if (practice) box.append(h('div', { class: 'fb info' }, '✓ Schon geschafft. Du übst jetzt ohne XP.'));
    box.append(renderTasks(items, { practice: practice, onAllDone: function () {
      if (!practice) { LL.set('g.' + id, true); LL.addXp(15); renderNav(); }
      fin.append(h('div', { class: 'fb ok', style: 'flex:1' }, '✓ Geschafft.'), nextBtn(nextId, nextLabel));
    } }), fin);
    return box;
  }
  function checklistCard(t) {
    return h('div', { class: 'card' }, h('h3', {}, 'Checkliste ' + TYPE[t]),
      LL.steps(D.phrases[t].map(function (g) { return [g[0], g[1]]; })),
      h('p', { class: 'small muted' }, 'Die Vorgaben in der Prüfung folgen meist genau dieser Reihenfolge. Hake beim Schreiben jeden Punkt ab.'));
  }
  function viewAufbau(t) {
    var nx = { e: ['e1', 'Weiter: Brief 1'], o: ['inco', 'Weiter: Incoterms'], c: ['c1', 'Weiter: Brief 1'] }[t];
    var extra = h('div', {}, checklistCard(t));
    if (t === 'c') extra.append(h('div', { class: 'card' }, h('h3', {}, 'Probleme beschreiben'),
      h('table', { class: 't' }, [['poor', 'nicht gut (höflicher als „bad“)'], ['substandard', 'schlechter als normal'], ['faulty', 'kleiner Fehler – reparierbar'], ['defective', 'großer Defekt – muss ersetzt werden'], ['damaged', 'beschädigt – reparierbar'], ['broken', 'kaputt, in Stücken – muss ersetzt werden'], ['unsatisfactory', 'nicht gut genug (Sache)'], ['dissatisfied', 'unzufrieden (Person, Gefühl)']]
        .map(function (r) { return h('tr', {}, h('td', {}, h('strong', {}, r[0])), h('td', {}, r[1])); }))));
    return section(t + '-auf', 'list', 'Aufbau · ' + TYPE[t], 'Von der deutschen Vorgabe zur passenden Phrase.', D.aufbau[t], extra, nx[0], nx[1]);
  }
  function viewInco() {
    var top = h('div', {},
      h('div', { class: 'card' }, h('h3', {}, 'Was sind Incoterms?'),
        h('p', {}, 'Incoterms® sind internationale Lieferklauseln der Internationalen Handelskammer (aktuelle Fassung: Incoterms® 2020). Ein Kürzel legt fest, wer den Transport und die Versicherung bezahlt und an welchem Punkt das Risiko vom Verkäufer auf den Käufer übergeht.'),
        h('p', {}, h('strong', {}, 'Immer: Kürzel + Ort. '), '„CIF Lagos“, „FCA our premises“, „CIP Frankfurt Airport“. Erklären musst du die Klauseln in der Prüfung nicht – du setzt sie aus den Vorgaben in die Phrase ein.')),
      h('div', { class: 'card' }, h('h3', {}, 'Die wichtigsten Klauseln'),
        h('table', { class: 't' }, h('tr', {}, h('th', {}, 'Kürzel'), h('th', {}, 'Englisch / Deutsch'), h('th', {}, 'Was heißt das?'), h('th', {}, 'Transport')),
          D.incoInfo.map(function (r) { return h('tr', {}, h('td', {}, h('strong', {}, r[0])), h('td', { class: 'small' }, r[1], h('br'), h('em', {}, r[2])), h('td', { class: 'small' }, r[3]), h('td', { class: 'small' }, r[4])); })),
        h('p', { class: 'small muted' }, 'Merksatz: E- und F-Klauseln – der Käufer zahlt den Haupttransport. C- und D-Klauseln – der Verkäufer zahlt ihn.')),
      h('div', { class: 'card' }, h('h3', {}, 'Zahlungsbegriffe aus den Phrases'),
        h('table', { class: 't' }, D.payInfo.map(function (r) { return h('tr', {}, h('td', {}, h('strong', {}, r[0]), r[1] ? h('div', { class: 'small muted' }, r[1]) : null), h('td', {}, r[2])); }))));
    return section('inco', 'swap', 'Incoterms', 'Was hinter CIF, CIP & Co. steckt – kurz und prüfungsnah.', D.incoterms, top, 'o1', 'Weiter: Brief 1');
  }
  function viewMix() { return section('mix', 'scale', 'Briefarten unterscheiden', 'Anfrage, Angebot oder Beschwerde – und welche Phrase gehört wohin?', D.mix, null, 'cert', 'Zum Zertifikat'); }

  /* ------------------------------------------------------------ Brief schreiben */
  var LFIELDS = [['head', 'Briefkopf', 'ta', 4, 'Firma\nStraße\nPLZ Ort\nGermany\nEmail: …'], ['ref', 'Bezugszeichen', 'in', 0, 'z. B. JW/JW'], ['date', 'Datum', 'in', 0, '16 December 2026'], ['special', 'Special marking (optional)', 'in', 0, 'z. B. URGENT'],
    ['addr', 'Empfängeranschrift', 'ta', 5, 'Firma\nStraße\nORT\nPostleitzahl\nLAND (Deutsch)'], ['attn', 'Attention line', 'in', 0, 'Attn. Ms …, … Department'], ['sal', 'Anrede', 'in', 0, 'Dear Ms …'], ['subj', 'Betreff', 'in', 0, ''],
    ['body', 'Text', 'ta', 14, 'Absätze mit Leerzeile trennen'], ['close', 'Grußformel', 'in', 0, 'Yours sincerely'], ['company', 'Firmenname', 'in', 0, ''], ['name', 'Name', 'in', 0, 'Vorname Nachname (optional: Ms)'], ['dept', 'Abteilung', 'in', 0, 'Purchasing Department'], ['enc', 'Anlagen (optional)', 'in', 0, 'Enc / Encs: …']];
  var EFIELDS = [['to', 'To', 'in', 0, 'empfaenger@firma.bxt'], ['date', 'Date', 'in', 0, '16 December 2026'], ['subj', 'Subject', 'in', 0, ''], ['sal', 'Anrede', 'in', 0, 'Dear Ms …'], ['body', 'Text', 'ta', 14, ''],
    ['close', 'Grußformel', 'in', 0, 'Yours sincerely'], ['name', 'Name', 'in', 0, ''], ['dept', 'Abteilung', 'in', 0, 'Purchasing Department'], ['company', 'Firma', 'in', 0, ''], ['contact', 'Kontaktdaten', 'ta', 3, 'Anschrift, Tel., E-Mail'], ['att', 'Attachment(s) (optional)', 'in', 0, '']];
  function getF(sc) {
    var f = LL.get('g.' + sc.id + '.f', {}) || {};
    f.mode = sc.forceMode || LL.get('g.' + sc.id + '.mode', 'letter');
    return f;
  }
  var lastBody = null;
  function insertAt(ta, txt) {
    if (!ta) { LL.toast('Klicke zuerst ins Textfeld'); return; }
    var s = ta.selectionStart, e = ta.selectionEnd, v = ta.value, pre = v.slice(0, s), add = txt;
    if (pre && !/[\s\n]$/.test(pre)) add = ' ' + add;
    ta.value = pre + add + v.slice(e); ta.focus(); ta.selectionStart = ta.selectionEnd = (pre + add).length; ta.dispatchEvent(new Event('input'));
  }
  function phraseBar(t) {
    var bar = h('div', { class: 'phrasebar' });
    D.phrases[t].forEach(function (g) {
      bar.append(h('div', { class: 'pgroup' }, g[0]));
      g[2].forEach(function (p) { bar.append(h('button', { type: 'button', title: p[1], onmousedown: function (e) { e.preventDefault(); }, onclick: function () { insertAt(lastBody, p[0]); } }, p[0])); });
    });
    return h('details', { class: 'card' }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Useful phrases – antippen zum Einfügen (Platzhalter … danach ersetzen)'), bar);
  }
  function letterForm(sc, onChange) {
    var f = getF(sc), store = 'g.' + sc.id + '.f';
    var form = h('div', { class: 'lform' });
    if (!sc.forceMode) {
      var mt = h('div', { class: 'tabs' });
      [['letter', 'Brief'], ['email', 'E-Mail']].forEach(function (m) {
        mt.append(h('button', { type: 'button', class: f.mode === m[0] ? 'cur' : '', onclick: function () { LL.set('g.' + sc.id + '.mode', m[0]); onChange(true); } }, m[1]));
      });
      form.append(h('div', { class: 'small muted' }, 'Form:'), mt);
    }
    (f.mode === 'email' ? EFIELDS : LFIELDS).forEach(function (d) {
      var el = d[2] === 'ta' ? h('textarea', { rows: d[3], placeholder: d[4], spellcheck: 'false' }) : h('input', { type: 'text', placeholder: d[4], spellcheck: 'false' });
      el.value = f[d[0]] || '';
      el.oninput = function () { var cur = LL.get(store, {}) || {}; cur[d[0]] = el.value; LL.set(store, cur); onChange(false); };
      if (d[0] === 'body') { el.addEventListener('focus', function () { lastBody = el; }); lastBody = el; }
      form.append(h('label', { class: 'lf lf-' + d[0] }, h('span', {}, d[1]), el));
    });
    return form;
  }
  function writeBlock(sc, opts) {
    var holder = h('div');
    function build() {
      holder.innerHTML = '';
      var prevBox = h('div'), chk = h('div', { class: 'card checkpanel' });
      function upd() {
        var f = getF(sc);
        prevBox.innerHTML = ''; prevBox.append(letterPreview(f));
        chk.innerHTML = ''; chk.append(h('h3', {}, opts.check ? 'Layout-Check' : 'Check folgt im Selbstcheck'));
        if (opts.check) chk.append(h('div', {}, checkPanel(f, sc)));
        else chk.append(h('p', { class: 'small muted' }, 'In der Simulation gibt es keine Hilfen. Wörter im Text: ' + countWords(f.body || '')));
      }
      var form = letterForm(sc, function (rebuild) { if (rebuild) build(); else upd(); });
      var goBtn = h('button', { class: 'btn', type: 'button', onclick: opts.onDone }, 'Fertig – zum Selbstcheck →');
      holder.append(h('div', { class: 'gkgrid' }, h('div', { class: 'card' }, h('h3', {}, 'Briefbogen ausfüllen'), form, h('div', { class: 'row', style: 'margin-top:10px' }, goBtn, h('span', { class: 'small muted' }, 'Wird automatisch gespeichert.'))),
        h('div', {}, h('div', { class: 'card' }, h('h3', {}, 'Vorschau'), prevBox), chk)));
      upd();
    }
    build();
    return holder;
  }
  function pointsCard(sc, withHints) {
    return h('div', { class: 'card' }, h('h3', {}, 'Aufgabe'), h('div', { class: 'callout frame' }, sc.situation), h('p', { style: 'font-weight:600' }, sc.task),
      h('ul', { class: 'vorgaben' }, sc.points.map(function (p) { return h('li', {}, p[0], withHints && p[3] ? h('div', { class: 'small muted' }, 'Phrase (DE): ' + p[3]) : null); })));
  }
  var MODE = { guided: 'geführt', exam: 'Prüfungsformat' };
  var scenPart = {};
  function viewScenario(sc) {
    var box = h('div');
    box.append(h('div', { class: 'card accent hero' }, h('div', { class: 'hero-ico' }, LL.icon('mail', 26)),
      h('div', {}, h('div', { class: 'row' }, h('span', { class: 'pill' }, TYPE[sc.type]), h('span', { class: 'pill' }, MODE[sc.mode]), LL.get('g.done.' + sc.id) ? h('span', { class: 'pill ok' }, '✓ geschafft') : null),
        h('h1', { style: 'margin-top:6px' }, sc.title), h('p', { class: 'muted' }, sc.topic))));
    var parts = sc.mode === 'guided' ? ['plan', 'write', 'check'] : ['write', 'check'];
    var LBL = { plan: '1 · Vorgaben umsetzen', write: (sc.mode === 'guided' ? '2' : '1') + ' · Briefbogen', check: (sc.mode === 'guided' ? '3' : '2') + ' · Selbstcheck & Musterbrief' };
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
    show(scenPart[sc.id] || (LL.get('g.done.' + sc.id) ? 'check' : parts[0]));
    return box;
  }
  function buildPlan(sc, toWrite) {
    var key = 'g.' + sc.id + '.plan.', areas = [];
    var form = h('div', { class: 'plan' });
    sc.points.forEach(function (p, i) {
      if (p[1] !== 'body') { form.append(h('div', { class: 'pslot' }, h('label', {}, p[0]), h('div', { class: 'small muted' }, p[1] === 'date' ? 'Gehört ins Datumsfeld des Briefbogens: Tag – Monat – Jahr.' : 'Gehört in die Attn.-Zeile und die Anrede.'))); return; }
      var ta = h('textarea', { rows: 2, placeholder: 'Englischer Satz mit der passenden Phrase', spellcheck: 'false' });
      ta.value = LL.get(key + i, ''); ta.oninput = function () { LL.set(key + i, ta.value); };
      ta.addEventListener('focus', function () { lastBody = ta; });
      areas.push(ta);
      form.append(h('div', { class: 'pslot' }, h('label', {}, p[0]), p[3] ? h('div', { class: 'small muted' }, 'Phrase (DE): ' + p[3]) : null, ta));
    });
    var build = h('button', { class: 'btn', type: 'button' }, 'In den Briefbogen übernehmen →');
    build.onclick = function () {
      var txt = areas.map(function (a) { return a.value.trim(); }).filter(Boolean).join('\n\n');
      if (countWords(txt) < 30) { LL.toast('Füll zuerst die Vorgaben aus'); return; }
      var f = LL.get('g.' + sc.id + '.f', {}) || {};
      if ((f.body || '').trim() && !window.confirm('Im Briefbogen steht schon ein Text. Durch diesen Entwurf ersetzen?')) { toWrite(); return; }
      f.body = txt; LL.set('g.' + sc.id + '.f', f); toWrite();
    };
    return h('div', {}, h('div', { class: 'callout' }, 'Setze jede Vorgabe einzeln in einen englischen Satz um. Unter jeder Vorgabe steht die passende Phrase auf Deutsch – die englische Fassung kennst du aus dem Trainer. Platzhalter füllst du mit den Angaben aus der Situation.'),
      h('div', { class: 'split' }, pointsCard(sc, false), h('div', {}, phraseBar(sc.type), h('div', { class: 'card' }, h('h3', {}, 'Vorgaben → Sätze'), form, h('div', { class: 'row' }, build)))));
  }
  function buildWrite(sc, toCheck) {
    var box = h('div');
    if (sc.mode === 'guided') {
      box.append(h('details', { class: 'card' }, h('summary', { style: 'cursor:pointer;font-weight:700' }, 'Aufgabe anzeigen'), pointsCard(sc, true)));
      box.append(phraseBar(sc.type), writeBlock(sc, { check: true, onDone: toCheck }));
      return box;
    }
    box.append(pointsCard(sc, false));
    var timed = h('div', { class: 'card accent' }, h('h3', {}, 'Wie möchtest du üben?'),
      h('p', { class: 'small muted' }, 'Im Prüfungsformat gibt es keine Phrasen-Leiste und keinen Layout-Check während des Schreibens. Mit Zeit: 40 Minuten als Richtwert.'));
    var tm = h('span', { class: 'timer' }, '40:00');
    function start(withTime) {
      timed.replaceWith(withTime ? h('div', { class: 'card' }, h('div', { class: 'row' }, h('strong', {}, 'Restzeit:'), tm, h('span', { class: 'small muted' }, 'Nach Ablauf darfst du zu Ende schreiben.'))) : h('div'));
      box.append(writeBlock(sc, { check: false, onDone: toCheck }));
      if (withTime) {
        var end = Date.now() + 40 * 60000; stopTimer();
        activeTimer = setInterval(function () { var s = Math.round((end - Date.now()) / 1000); if (s <= 0) { tm.textContent = '0:00 – Zeit abgelaufen'; tm.classList.add('over'); stopTimer(); LL.toast('Die Zeit ist um'); return; } tm.textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }, 1000);
      }
    }
    timed.append(h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { start(true); } }, LL.icon('clock'), ' Mit Zeit (40 Min.)'), h('button', { class: 'btn ghost', type: 'button', onclick: function () { start(false); } }, 'Ohne Zeit')));
    box.append(timed);
    return box;
  }
  function letterText(f) {
    if (f.mode === 'email') return ['To: ' + (f.to || ''), 'Date: ' + (f.date || ''), 'Subject: ' + (f.subj || ''), f.att ? 'Attachment(s): ' + f.att : '', '', f.sal, '', f.body, '', f.close, '', f.name, f.dept, f.company, f.contact].filter(function (x) { return x != null; }).join('\n');
    return [f.head, '', f.ref, f.date, f.special ? '\n' + f.special : '', '', f.addr, '', f.attn, '', f.sal, '', f.subj, '', f.body, '', f.close, f.company, '', '', f.name, f.dept, f.enc ? '\n' + f.enc : ''].filter(function (x) { return x != null; }).join('\n');
  }
  function feedbackPrompt(sc, f) {
    return 'Du bist meine Englischlehrkraft und bereitest mich auf die Abschlussprüfung der Höheren Handelsschule vor (Prüfungsteil: Geschäftskorrespondenz, Briefart: ' + TYPE[sc.type] + ').\n\n' +
      'SITUATION\n' + sc.situation + '\n\nAUFGABE\n' + sc.task + '\n' + sc.points.map(function (p) { return '- ' + p[0]; }).join('\n') + '\n\n' +
      'MEIN ' + (f.mode === 'email' ? 'E-MAIL' : 'BRIEF') + '\n' + letterText(f) + '\n\n' +
      'SO SOLLST DU FEEDBACK GEBEN\n' +
      '1. Nenne kurz zwei Stärken.\n' +
      '2. Prüfe das Layout nach diesen Regeln: Datum als „16 December 2026“; Empfängeranschrift mit Land auf Deutsch in Großbuchstaben, bei UK-Adressen Ort in Großbuchstaben und Postleitzahl in eigener Zeile; Attn.-Zeile; Anrede und Gruß ohne Satzzeichen und passend (Dear Sir or Madam – Yours faithfully, Dear Ms/Mr … – Yours sincerely); für Frauen immer „Ms“, nie „Mrs“ oder „Miss“; Betreff; Firmenname unter dem Gruß; Name und Abteilung unter der Unterschrift; Enc/Encs bei Anlagen.\n' +
      '3. Prüfe jede Vorgabe: umgesetzt, vollständig, korrekt? Liste fehlende oder falsche Punkte auf.\n' +
      '4. Prüfe, ob die Standardformulierungen (Useful phrases) korrekt geschrieben sind, und nenne höchstens drei sprachliche Verbesserungen mit Zitat und verbesserter Version.\n' +
      '5. Schreib meinen Brief NICHT komplett neu. Ich überarbeite ihn selbst.\n' +
      'Antworte auf Deutsch, kurz und konkret.';
  }
  function buildCheck(sc, toWrite) {
    var key = 'g.' + sc.id, f = getF(sc), box = h('div');
    if (countWords(f.body || '') < 40) {
      box.append(h('div', { class: 'card' }, h('h3', {}, 'Noch kein vollständiger Brief'), h('p', {}, 'Schreib zuerst deinen Brief im Briefbogen.'), h('button', { class: 'btn', type: 'button', onclick: toWrite }, '← Zum Briefbogen')));
      return box;
    }
    box.append(h('div', { class: 'gkgrid' },
      h('div', { class: 'card' }, h('h3', {}, 'Dein ' + (f.mode === 'email' ? 'E-Mail' : 'Brief')), letterPreview(f), h('div', { class: 'row', style: 'margin-top:10px' },
        h('button', { class: 'btn ghost small', type: 'button', onclick: toWrite }, LL.icon('pen', 16), ' Überarbeiten'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { copyText(letterText(f)); } }, LL.icon('copy', 16), ' Als Text kopieren'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: function () { window.print(); } }, LL.icon('print', 16), ' Drucken'))),
      h('div', { class: 'card checkpanel' }, h('h3', {}, 'Layout-Check'), h('div', {}, checkPanel(f, sc)))));
    var hits = pointHits(f, sc), savedPts = LL.get(key + '.pts', null), saved = LL.get(key + '.rub', null);
    var pboxes = sc.points.map(function (p, i) { var cb = h('input', { type: 'checkbox' }); if (savedPts) { cb.checked = savedPts.indexOf(i) >= 0; cb.disabled = true; } return [cb, p, hits[i]]; });
    var content = h('div', { class: 'card' }, h('h2', {}, 'Vorgaben'), h('p', { class: 'small muted' }, 'Hake an, was vollständig und korrekt im Brief steht. Das Radar zeigt, wo passende Schlüsselwörter gefunden wurden.'),
      h('div', { class: 'points' }, pboxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][0], h('span', { class: 'small ' + (b[2] ? 'radar-on' : 'muted') }, b[2] ? '  · Radar: gefunden' : '  · Radar: nichts gefunden'))); })));
    var boxes = D.rubric.map(function (r) { var cb = h('input', { type: 'checkbox' }); if (saved) { cb.checked = saved.indexOf(r[0]) >= 0; cb.disabled = true; } return [cb, r]; });
    var rub = h('div', { class: 'card accent' }, h('h2', {}, 'Selbstcheck'), h('div', { class: 'points' }, boxes.map(function (b) { return h('label', {}, b[0], h('span', {}, b[1][1])); })));
    var after = h('div');
    function reveal(score, pts) {
      after.innerHTML = '';
      after.append(h('div', { class: 'fb ok' }, 'Vorgaben: ' + pts + ' von ' + sc.points.length + ' · Selbstcheck: ' + score + ' von ' + D.rubric.length + '. ' + (pts >= sc.points.length - 1 && score >= 8 ? 'Prüfungsreif.' : 'Überarbeite zuerst fehlende Vorgaben – sie kosten die meisten Punkte.')));
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Musterbrief'), h('p', { class: 'small muted' }, 'So könnte der Brief aussehen. Namen, Daten und kleine Formulierungen dürfen abweichen – Layout, Vorgaben und Phrases sollten passen.'), letterPreview(sc.model)));
      var fp = feedbackPrompt(sc, f);
      after.append(h('div', { class: 'card' }, h('h3', {}, 'Feedback von deiner KI'), h('textarea', { readonly: true, rows: 8, style: 'font-size:.85rem' }, fp),
        h('div', { class: 'row', style: 'margin-top:8px' }, h('button', { class: 'btn', type: 'button', onclick: function () { copyText(fp); } }, LL.icon('copy'), ' Feedback-Prompt kopieren'))));
      var order = ['e1', 'e2', 'o1', 'o2', 'c1', 'c2'], ix = order.indexOf(sc.id), nx = order[ix + 1];
      var nxId = sc.id === 'e2' ? 'o-ph' : sc.id === 'o2' ? 'c-ph' : sc.id === 'c2' ? 'mix' : nx;
      after.append(h('div', { class: 'row' }, nextBtn(nxId, 'Weiter')));
    }
    if (saved) {
      rub.append(h('div', { class: 'row' }, h('button', { class: 'btn ghost small', type: 'button', onclick: function () { LL.set(key + '.rub', null); LL.set(key + '.pts', null); toWrite(); } }, 'Brief überarbeitet? Neu prüfen')));
      reveal(saved.length, (savedPts || []).length);
    } else {
      var sv = h('button', { class: 'btn', type: 'button' }, 'Selbstcheck abschließen');
      sv.onclick = function () {
        var on = boxes.filter(function (b) { return b[0].checked; }).map(function (b) { return b[1][0]; });
        var pts = []; pboxes.forEach(function (b, i) { if (b[0].checked) pts.push(i); });
        boxes.concat(pboxes).forEach(function (b) { b[0].disabled = true; }); sv.remove();
        LL.set(key + '.rub', on); LL.set(key + '.pts', pts);
        if (!LL.get('g.done.' + sc.id)) { LL.set('g.done.' + sc.id, true); LL.addXp(20 + on.length * 3 + pts.length * 3); }
        LL.set(key + '.score', Math.max(on.length + pts.length, LL.get(key + '.score', 0))); LL.set(key + '.max', D.rubric.length + sc.points.length);
        renderNav(); reveal(on.length, pts.length); after.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      rub.append(h('div', { class: 'row' }, sv));
    }
    box.append(content, rub, after);
    return box;
  }

  /* ------------------------------------------------------------ KI, FAQ, Zertifikat, Schlüssel */
  function viewKi() {
    var box = h('div', {}, pageHead('spark', 'KI-Training', 'Neue Aufgaben im Prüfungsformat erzeugen und Feedback zu deinem Brief bekommen.'));
    var typ = h('select', {}, [['e', 'Anfrage (enquiry)'], ['o', 'Angebot (offer)'], ['c', 'Beschwerde (complaint)']].map(function (x) { return h('option', { value: x[0] }, x[1]); }));
    var topic = h('select', {}, D.aiTopics.map(function (t) { return h('option', { value: t }, t); }));
    var form = h('select', {}, h('option', { value: 'Brief' }, 'Brief'), h('option', { value: 'E-Mail' }, 'E-Mail'));
    var out = h('textarea', { readonly: true, rows: 17, style: 'font-size:.88rem' });
    function build() {
      var art = { e: 'eine Anfrage (enquiry)', o: 'ein Angebot (offer)', c: 'eine Beschwerde (complaint)' }[typ.value];
      var phr = D.phrases[typ.value].map(function (g) { return g[0]; }).join(', ');
      out.value =
'Du bist meine Englischlehrkraft und trainierst mit mir die Geschäftskorrespondenz für die Abschlussprüfung der Höheren Handelsschule.\n\n' +
'1. Erstelle eine Prüfungsaufgabe auf Deutsch für ' + art + ' zum Produktbereich "' + topic.value + '": eine Situation (meine erfundene deutsche Firma mit Anschrift und E-Mail-Adresse, eine erfundene ausländische Partnerfirma mit vollständiger Anschrift, Ansprechperson mit Funktion), dann den Satz „Nutzen Sie die Useful phrases und schreiben Sie ' + art + ' in Form ' + (form.value === 'Brief' ? 'eines Briefes' : 'einer E-Mail') + ' unter Berücksichtigung folgender Punkte:“ und 8–10 Vorgaben in Stichpunkten. Beginne mit „heutiges Datum“. Die Vorgaben folgen dieser Reihenfolge: ' + phr + '.\n' +
'2. Gib nur die Aufgabe aus – keine Lösung. Warte auf meinen ' + form.value + '.\n' +
'3. Wenn ich ihn schicke: Nenne zwei Stärken. Prüfe das Layout (Datum „16 December 2026“; Land auf Deutsch in Großbuchstaben; Attn.-Zeile; Anrede/Gruß ohne Satzzeichen und passend; für Frauen immer „Ms“, nie „Mrs“ oder „Miss“; Firmenname unter dem Gruß; Name und Abteilung; Enc/Encs). Prüfe jede Vorgabe und liste fehlende oder falsche Punkte auf. Nenne höchstens drei sprachliche Verbesserungen mit Zitat und besserer Version.\n' +
'4. Schreib meinen Text nicht neu. Ich überarbeite ihn und schicke ihn noch einmal. Erst danach darf ich um einen Musterbrief bitten.\n\n' +
'Antworte auf Deutsch, kurz und konkret.';
    }
    [typ, topic, form].forEach(function (s) { s.onchange = build; }); build();
    var copy = h('button', { class: 'btn', type: 'button' }, LL.icon('copy'), ' Prompt kopieren');
    copy.onclick = function () { copyText(out.value); LL.set('g.ki', true); renderNav(); };
    function lab(t, el) { return h('label', { style: 'display:block;margin:8px 0' }, h('div', { class: 'small muted' }, t), el); }
    box.append(h('div', { class: 'card' }, h('h3', {}, 'Neue Aufgabe'), h('div', { class: 'grid g3' }, lab('Briefart', typ), lab('Produktbereich', topic), lab('Form', form))),
      h('div', { class: 'card accent' }, h('h3', {}, 'Dein Prompt'), out, h('div', { class: 'row', style: 'margin-top:10px' }, copy)),
      h('div', { class: 'card' }, h('p', {}, 'Für Feedback zu einem Brief von dieser Seite nimm den Feedback-Prompt im Selbstcheck – er enthält Situation, Vorgaben und deinen Brief.'), h('p', { class: 'small muted' }, 'KI kann Fehler machen. Bei den Phrases gilt immer das Buch.')));
    return box;
  }
  function viewFaq() { LL.set('g.faq', true); var box = h('div', {}, pageHead('help', 'FAQ', 'Häufige Fragen zur Geschäftskorrespondenz.')); D.faq.forEach(function (f) { box.append(h('details', { class: 'faq' }, h('summary', {}, f[0]), h('p', {}, f[1]))); }); return box; }
  function viewCert() {
    var open = D.scenarios.filter(function (s) { return !LL.get('g.done.' + s.id); });
    if (open.length && !LL.lk) return LL.certPending(open.map(function (s) { return TYPE[s.type] + ' · ' + s.title; }), 'sechs Briefe jeweils mit Selbstcheck');
    LL.set('g.certSeen', true);
    var nameIn = h('input', { type: 'text', placeholder: 'Dein Name', value: LL.name(), style: 'min-width:240px' }), nm = h('div', { class: 'nm' }, LL.name() || '…');
    nameIn.oninput = function () { LL.set('name', nameIn.value.trim()); nm.textContent = nameIn.value.trim() || '…'; };
    var date = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    var logo = h('img', { src: 'bks-logo.png', alt: 'BKS', style: 'height:84px' }); logo.onerror = function () { logo.replaceWith(h('strong', {}, 'BKS')); };
    var sure = ['e', 'o', 'c'].map(function (t) { var b = boxes(t); return Math.round(b.filter(function (x) { return x >= 3; }).length / b.length * 100); });
    return h('div', {}, h('div', { class: 'card noprint' }, h('h3', {}, 'Dein Name auf dem Zertifikat'), nameIn),
      h('div', { class: 'cert' }, h('div', { class: 'row', style: 'justify-content:center;gap:8px' }, logo, h('span', { class: 'slg' }, 'SLG')),
        h('h1', {}, 'Finisher-Certificate'), h('p', {}, 'Geschäftskorrespondenz · Abschlussprüfung Englisch'), nm,
        h('p', {}, 'hat sechs Geschäftsbriefe – Anfrage, Angebot und Beschwerde – geschrieben und überprüft.'),
        h('div', { class: 'badges' }, D.scenarios.map(function (s) { var sc = LL.get('g.' + s.id + '.score'), m = LL.get('g.' + s.id + '.max'); return h('div', { class: 'badge' }, h('div', { style: 'margin-bottom:6px' }, medal(s.id, 40)), h('strong', {}, TYPE[s.type].split(' · ')[0] + ' ' + s.num), h('div', { class: 'small muted' }, s.title), m ? h('div', { class: 'small' }, sc + ' / ' + m) : null); })),
        h('p', { class: 'small' }, 'Phrases sicher: Enquiry ' + sure[0] + ' % · Offer ' + sure[1] + ' % · Complaint ' + sure[2] + ' %'),
        h('p', { class: 'muted' }, LL.xp() + ' XP · ' + date)),
      h('div', { class: 'row noprint', style: 'margin-top:14px' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Drucken / als PDF speichern')));
  }
  function viewLk() {
    var box = h('div', { class: 'key' }, pageHead('key', 'Lösungsschlüssel (Lehrkraft)', 'Lösungen, Phrases und Musterbriefe. Situationen und Firmen sind erfunden; die Useful phrases stammen aus dem Lehrbuch (gestrichene Zeilen entfernt).'));
    box.append(h('div', { class: 'card noprint' }, h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { window.print(); } }, LL.icon('print'), ' Schlüssel drucken'),
      h('button', { class: 'btn ghost', type: 'button', onclick: function () { if (window.confirm('Den gespeicherten Schülerfortschritt in diesem Browser löschen?')) { LL.resetStudent(); LL.toast('Schülerfortschritt gelöscht'); } } }, 'Schülerfortschritt in diesem Browser zurücksetzen'))));
    function block(title, items) { var c = h('div', { class: 'card' }, h('h2', {}, title)); items.forEach(function (it, i) { c.append(h('div', { style: 'margin:8px 0' }, h('strong', {}, (i + 1) + '. ' + (it.q || it.title || '').replace(/\{\{\d+\}\}/g, '___')), solEl(it))); }); return c; }
    box.append(block('Layout', D.layout), block('Aufbau Anfrage', D.aufbau.e), block('Aufbau Angebot', D.aufbau.o), block('Incoterms', D.incoterms), block('Aufbau Beschwerde', D.aufbau.c), block('Briefarten', D.mix));
    D.scenarios.forEach(function (s) { box.append(h('div', { class: 'card accent' }, h('h2', {}, TYPE[s.type] + ' ' + s.num + ' · ' + s.title + ' (' + MODE[s.mode] + ')'), pointsCard(s, false), h('h3', {}, 'Musterbrief'), letterPreview(s.model))); });
    ['e', 'o', 'c'].forEach(function (t) { box.append(h('div', { class: 'card' }, h('h2', {}, 'Phrases ' + TYPE[t]), phraseList(t))); });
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
    var sc = scen(cur), wide = !!sc || cur === 'layout';
    layoutEl.classList.toggle('compact', wide); document.body.classList.toggle('wide', wide);
    var m = /^([eoc])-(ph|auf)$/.exec(cur);
    var V = { intro: viewIntro, strategie: viewStrategie, layout: viewLayout, inco: viewInco, mix: viewMix, ki: viewKi, faq: viewFaq, cert: viewCert, lk: viewLk };
    mainEl.append(sc ? viewScenario(sc) : m ? (m[2] === 'ph' ? viewPhrases(m[1]) : viewAufbau(m[1])) : (V[cur] || viewIntro)());
  }

  document.body.classList.add('f-briefe');
  LL.header({ title: 'Geschäftskorrespondenz' });
  navEl = h('nav', { class: 'nav' }); mainEl = h('main');
  layoutEl = h('div', { class: 'layout' }, navEl, mainEl);
  app.append(layoutEl);
  renderNav(); renderMain();
  window.__gk = { layoutCheck: layoutCheck, phraseHits: phraseHits, pointHits: pointHits, scen: scen, PH: PH };
})();
