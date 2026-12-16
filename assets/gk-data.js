/* Inhalte Geschäftskorrespondenz.
   Useful phrases: aus dem Lehrbuch (Unit 4), ohne die im Unterricht gestrichenen Zeilen, in Buchreihenfolge.
   Situationen, Firmen und Musterbriefe sind selbst verfasst. Im Unterricht gilt: für Frauen nur „Ms“ (kein Mrs, kein Miss). */
window.GK = {

  tips: [
    { ico: 'list', t: 'Vorgaben abhaken', d: 'Jeder Spiegelstrich der Aufgabe ist ein Inhaltspunkt. Arbeite sie in der vorgegebenen Reihenfolge ab und hake jeden ab, sobald er im Brief steht.' },
    { ico: 'book', t: 'Phrases in Buchreihenfolge', d: 'Die Vorgaben folgen fast immer der Reihenfolge der Useful phrases – so ist ein Brief aufgebaut. Lerne sie Deutsch → Englisch und schreib sie zwischendurch auch auf.' },
    { ico: 'layers', t: 'Layout zuerst', d: 'Briefkopf, Bezugszeichen, Datum, Anschrift mit Land, Attn.-Zeile, Anrede und Betreff stehen, bevor du den ersten Satz schreibst. So vergisst du nichts.' },
    { ico: 'target', t: 'Bedeutung kennen', d: 'Wer nur auswendig lernt, verliert in der Aufregung Satzteile. Du musst wissen, was jede Phrase bedeutet – dann merkst du sofort, wenn ein Satz keinen Sinn ergibt.' },
    { ico: 'pen', t: 'Platzhalter füllen', d: '„… (product)“ oder „within … (time)“ ersetzt du durch die Angaben aus der Situation: Produktname, Menge, Preis, Datum, Auftragsnummer – genau übernehmen.' },
    { ico: 'eye', t: 'Schlusskontrolle', d: 'Passen Anrede und Gruß zusammen? Ms statt Mrs? Datum mit ausgeschriebenem Monat? Enc(s) bei Anlagen? Rechtschreibung der Phrases?' }
  ],

  judge: [
    { s: 'Ich schreibe die Vorgaben in der Reihenfolge der Aufgabe ab.', good: true, why: 'Genau. Die Reihenfolge entspricht meist dem Briefaufbau.' },
    { s: 'Das Datum schreibe ich als 16.12.2026.', good: false, why: 'Reine Zahlen-Daten sind im Englischen missverständlich. Richtig: 16 December 2026.' },
    { s: 'Wenn ich den Namen nicht kenne, schreibe ich „Dear Sir or Madam“ und „Yours faithfully“.', good: true, why: 'Richtig – das ist die feste Kombination.' },
    { s: 'Bei verheirateten Frauen schreibe ich „Mrs“.', good: false, why: 'Bei uns gilt für Frauen immer „Ms“.' },
    { s: 'Das Land in der Empfängeranschrift schreibe ich auf Deutsch in Großbuchstaben.', good: true, why: 'Ja, der Brief geht ja von Deutschland aus: VEREINIGTES KÖNIGREICH, IRLAND …' },
    { s: 'Platzhalter wie „… (product)“ lasse ich stehen, die Lehrkraft weiß ja, was gemeint ist.', good: false, why: 'Platzhalter müssen mit den Angaben aus der Situation gefüllt werden.' },
    { s: 'Unter die Grußformel schreibe ich den Firmennamen und unter die Unterschrift Name und Abteilung.', good: true, why: 'Genau so steht es im Layout.' },
    { s: 'Wenn etwas beiliegt, reicht es, das im Text zu erwähnen.', good: false, why: 'Unten links gehört zusätzlich der Vermerk Enc bzw. Encs (beim Brief) oder der Anhang (bei der E-Mail).' }
  ],

  /* ---------- Layout */
  layoutParts: [
    ['Letterhead', 'Briefkopf: Firmenname, Postanschrift mit Land, Telefon, E-Mail, Website'],
    ['Reference initials', 'Bezugszeichen: Initialen der unterschreibenden / schreibenden Person, z. B. JK/LS'],
    ['Date', 'Tag als Zahl – Monat als Wort – Jahr vierstellig: 16 December 2026'],
    ['Special marking', 'nur bei Bedarf, in Großbuchstaben: URGENT, CONFIDENTIAL, PERSONAL, REGISTERED …'],
    ['Inside address', 'Empfängeranschrift; bei UK-Adressen Ort in Großbuchstaben, Postleitzahl in eigener Zeile; Land auf Deutsch in Großbuchstaben'],
    ['Attention line', 'Attn. + Name, Abteilung – unter der Anschrift (im Fensterumschlag sichtbar)'],
    ['Salutation', 'Anrede ohne Satzzeichen: Dear Ms Hart / Dear Mr Reid / Dear Sir or Madam'],
    ['Subject line', 'fett oder unterstrichen; erstes Wort groß, sonst klein (außer Namen, Orte, Nationalitäten, Sprachen)'],
    ['Body of the letter', 'erstes Wort groß, Absätze durch eine Leerzeile getrennt'],
    ['Complimentary close', 'ohne Satzzeichen, passend zur Anrede; darunter der Firmenname'],
    ['Signature', 'Unterschrift, darunter Name (Frauen optional mit „(Ms)“) und Abteilung, z. B. Sales Department'],
    ['Enclosure(s)', 'Enc (eine Anlage) oder Encs (mehrere), ggf. mit Angabe: Encs: Catalogue, Price list']
  ],
  sampleLetter: {
    head: 'Kessler Bürobedarf GmbH\nAachener Straße 210\n50931 Köln\nGermany\nTel. +49 221 4567890\nEmail: info@kessler-buero.ger\nwww.kessler-buero.ger',
    ref: 'JK/LS', date: '16 December 2026', special: 'URGENT',
    addr: 'Brightway Paper Ltd\n14 Canal Street\nMANCHESTER\nM1 3HE\nVEREINIGTES KÖNIGREICH',
    attn: 'Attn. Mr Daniel Hughes, Sales Department', sal: 'Dear Mr Hughes', subj: 'Our order no. KB/2201',
    body: 'On 2 December 2026 we placed an order with you for 500 boxes of copy paper. The goods we ordered have still not arrived.\n\nPlease let us know immediately when we will be able to take delivery of the goods.\n\nWe expect to hear from you in the very near future.',
    close: 'Yours sincerely', company: 'Kessler Bürobedarf GmbH', name: 'Julia Kessler (Ms)', dept: 'Purchasing Department', enc: 'Enc: Copy of our order'
  },
  emailParts: [
    ['To / Cc', 'E-Mail-Adresse der Empfängerin bzw. des Empfängers'],
    ['Date', 'erscheint automatisch – wenn die Aufgabe „heutiges Datum“ verlangt, trotzdem angeben: 16 December 2026'],
    ['Subject', 'kurz und konkret, erstes Wort groß'],
    ['Salutation', 'wie im Brief: Dear Ms Tan / Dear Sir or Madam'],
    ['Body', 'Absätze durch Leerzeilen getrennt'],
    ['Complimentary close', 'wie im Brief, passend zur Anrede'],
    ['Signature block', 'Name, Abteilung, Firma, Anschrift, Telefon, E-Mail'],
    ['Attachment(s)', 'E-Mails haben attachments, Briefe haben enclosures']
  ],
  layout: [
    { type: 'order', q: 'Bring die Bestandteile eines Geschäftsbriefs in die richtige Reihenfolge (von oben nach unten).',
      items: ['Letterhead', 'Reference initials', 'Date', 'Special marking', 'Inside address', 'Attention line', 'Salutation', 'Subject line', 'Body of the letter', 'Complimentary close', 'Signature', 'Enclosure(s)'],
      hint: 'Datum steht über der Anschrift, die Attn.-Zeile direkt darunter, der Betreff unter der Anrede.' },
    { type: 'pick', q: 'Welches Datum ist im Geschäftsbrief richtig?',
      options: [['16/12/2026', 'Reine Zahlen sind missverständlich (US: Monat zuerst).'], ['16 December 2026', 'Tag als Zahl, Monat als Wort, Jahr vierstellig.'], ['December 16th, 26', 'Jahr zweistellig, unübliche Form.']], answer: 1 },
    { type: 'pick', q: 'Du schreibst an Gemma Taylor. Du weißt nicht, ob sie verheiratet ist. Welche Anrede ist richtig?',
      options: [['Dear Mrs Taylor', 'Bei uns verboten: Für Frauen immer Ms.'], ['Dear Miss Taylor', 'Wird bei uns nicht verwendet: Für Frauen immer Ms.'], ['Dear Ms Taylor', 'Richtig – Ms ist die übliche Form im Geschäftsleben.']], answer: 2 },
    { type: 'select', q: 'Welche Grußformel passt zur Anrede?',
      rows: [['Dear Sir or Madam', ['Yours faithfully', 'Yours sincerely'], 0], ['Dear Ms Green', ['Yours faithfully', 'Yours sincerely'], 1], ['Dear Mr Patel', ['Yours faithfully', 'Yours sincerely'], 1]],
      hint: 'Unbekannte Person → faithfully. Bekannter Name → sincerely.' },
    { type: 'pick', q: 'Welche Empfängeranschrift ist korrekt (Brief von Köln nach England)?',
      options: [
        ['Brightway Paper Ltd\n14 Canal Street\nManchester M1 3HE\nUNITED KINGDOM', 'Ort nicht in Großbuchstaben, Postleitzahl nicht in eigener Zeile, Land auf Englisch.'],
        ['Brightway Paper Ltd\n14 Canal Street\nMANCHESTER\nM1 3HE\nVEREINIGTES KÖNIGREICH', 'Ort groß, Postleitzahl eigene Zeile, Land auf Deutsch in Großbuchstaben.'],
        ['Brightway Paper Ltd\n14 Canal Street\nMANCHESTER\nM1 3HE', 'Das Land fehlt – bei Auslandsbriefen Pflicht.']
      ], answer: 1 },
    { type: 'pick', q: 'Welche Betreffzeile entspricht den Regeln?',
      options: [['YOUR ENQUIRY ABOUT SUNGLOW SOLAR LIGHTS', 'Nicht in Großbuchstaben – fett oder unterstrichen reicht.'], ['Your Enquiry About Sunglow Solar Lights', 'Nicht jedes Wort groß.'], ['Your enquiry about SunGlow solar lights', 'Erstes Wort groß, Produktname bleibt groß, Rest klein.']], answer: 2 },
    { type: 'pick', q: 'Du legst einen Katalog und eine Preisliste bei. Was steht unten links?',
      options: [['Enc', 'Enc steht für eine einzige Anlage.'], ['Encs: Catalogue, Price list', 'Mehrere Anlagen, mit Angabe.'], ['Attachments', 'Das ist der Begriff für E-Mails.']], answer: 1 },
    { type: 'pick', q: 'Was steht unter der Unterschrift?',
      options: [['Julia Kessler\nSachbearbeiterin Einkauf', 'Deutsche Bezeichnung – stattdessen die Abteilung nennen.'], ['Mrs Julia Kessler', 'Mrs wird bei uns nicht verwendet, und die Abteilung fehlt.'], ['Julia Kessler (Ms)\nPurchasing Department', 'Name, optional Titel in Klammern, Abteilung.']], answer: 2 },
    { type: 'pick', q: 'Wozu dient die Attention line (Attn.)?',
      options: [['Sie zeigt, dass der Brief dringend ist.', 'Das macht die Special marking (URGENT).'], ['Der Brief geht an die Firma, wird aber an die genannte Person weitergeleitet.', 'Genau – die Poststelle darf ihn öffnen und gibt ihn weiter.'], ['Sie ersetzt die Anrede.', 'Die Anrede steht trotzdem darunter.']], answer: 1 },
    { type: 'multi', q: 'Layout-Fehlerjagd: Welche Fehler enthält dieser Brief? Tippe alle an.',
      context: 'Kessler Bürobedarf GmbH · Aachener Straße 210 · 50931 Köln · Germany\n\nJK/LS\n12/16/2026\n\nBrightway Paper Ltd\n14 Canal Street\nMANCHESTER\nM1 3HE\nUNITED KINGDOM\n\nDear Mrs Brown\n\nOUR ORDER NO. KB/2201\n\nWe enclose a copy of our order …\n\nYours faithfully\nKessler Bürobedarf GmbH\n\nJulia Kessler\nPurchasing Department',
      options: [['Datum nur in Zahlen', true], ['Land auf Englisch statt auf Deutsch', true], ['„Mrs“ statt „Ms“', true], ['Betreff komplett in Großbuchstaben', true], ['„Yours faithfully“ passt nicht zu einem Namen', true], ['Enc fehlt, obwohl etwas beiliegt', true], ['Bezugszeichen fehlt', false], ['Firmenname unter dem Gruß fehlt', false]],
      hint: 'Geh die zwölf Bausteine von oben nach unten durch.', explain: 'Sechs Fehler. Bezugszeichen und Firmenname sind vorhanden.' }
  ],

  /* ---------- Useful phrases (Buchreihenfolge, gestrichene Zeilen entfernt) */
  phrases: {
    e: [
      ['Source of address', 'Herkunft der Anschrift', [
        ['I was most impressed by the … (products) you showed me on your stand / at your booth at the … (name of trade fair / exhibition).', 'Ich war von den … (Produkte), die Sie mir an Ihrem Stand auf der … (Name der Handelsmesse/Ausstellung) zeigten, höchst beeindruckt.'],
        ['We recently visited your company’s booth at the … (name) trade fair.', 'Wir haben kürzlich Ihren Stand auf der … (Name) Messe besucht.'],
        ['We have seen your company’s advertisement in the current edition of … (name of publication) and are most interested in your products.', 'Wir haben Ihre Anzeige in der aktuellen Ausgabe von … (Name der Veröffentlichung) gesehen und interessieren uns sehr für Ihre Produkte.'],
        ['We note from your company’s website that you sell a wide range of … (product).', 'Wir entnehmen der Homepage Ihres Unternehmens, dass Sie ein breites Sortiment an … (Produkt) anbieten.'],
        ['… and are particularly interested in importing … (product).', '… und sind zurzeit besonders daran interessiert, … (Produkt) zu importieren.']]],
      ['Description of your company', 'Beschreibung Ihres Unternehmens', [
        ['My company is / We are a rapidly growing / leading importer / manufacturer / wholesaler of … (goods) with excellent business contacts all over … (place) and beyond.', 'Meine Firma ist / Wir sind ein schnell wachsender / führender Importeur / Hersteller von … / Großhändler für … (Waren) mit hervorragenden Geschäftskontakten in ganz … (Ort) und darüber hinaus.'],
        ['We are a service company in the field of … (e.g. logistics/electronics).', 'Wir sind ein Dienstleistungsunternehmen auf dem Gebiet … (z. B. der Logistik/Elektronik).'],
        ['We have many long-standing customers all over Europe.', 'Wir haben viele langjährige Kunden in ganz Europa.']]],
      ['Reason for your enquiry', 'Grund Ihrer Anfrage', [
        ['At present, we are particularly interested in … (goods/services) at reasonable prices, as goods of this nature are in great demand at present.', 'Gegenwärtig gilt unser besonderes Interesse … (Waren/Dienstleistungen) zu angemessenen Preisen, da eine große Nachfrage nach Waren dieser Art zurzeit besteht.'],
        ['As we are extending our range at present, we are particularly interested in … (product).', 'Da wir gegenwärtig unser Sortiment erweitern, sind wir besonders an … (Produkt) interessiert.']]],
      ['Your requirements', 'Ihr Bedarf', [
        ['Please send us a favourable quotation for the following / for these items / for … (product).', 'Bitte schicken Sie uns ein günstiges (Preis-)Angebot wie folgt / für diese Artikel / für … (Produkt).'],
        ['We would therefore/also be grateful if you could let us have a comprehensive catalogue of your entire range.', 'Wir wären Ihnen deshalb/auch dankbar, wenn Sie uns einen umfassenden Katalog über Ihre gesamte Produktpalette zukommen lassen könnten.'],
        ['Please let us have your latest catalogue.', 'Bitte lassen Sie uns Ihren aktuellen Katalog zukommen.'],
        ['… and (your) export price list', '… und (Ihre) Exportpreisliste'],
        ['… including all discounts granted', '… einschließlich aller gewährten Rabatte'],
        ['Please also let us know if you are able to provide samples.', 'Bitte teilen Sie uns auch mit, ob Sie Muster/Proben zur Verfügung stellen können.'],
        ['Details of your terms of delivery and payment would also be appreciated.', 'Einzelheiten über Ihre Liefer- und Zahlungsbedingungen würden wir ebenfalls begrüßen.'],
        ['We would require delivery … (e.g. within 6 weeks / by the end of the month).', 'Die Lieferung bräuchten wir … (z. B. innerhalb von 6 Wochen / bis Ende des Monats).'],
        ['We would be grateful if a representative could call on us.', 'Wir wären dankbar, wenn uns ein/e Außendienstmitarbeiter/in besuchen könnte.']]],
      ['References', 'Referenzen', [
        ['References are available on request.', 'Referenzen sind auf Wunsch erhältlich.']]],
      ['Polite ending', 'Höflicher Schluss', [
        ['If your products meet our requirements, we will be in a position to place a substantial order.', 'Wenn Ihre Produkte unseren Anforderungen entsprechen, werden wir uns imstande sehen, Ihnen einen größeren Auftrag zu erteilen.'],
        ['We hope to hear from you soon.', 'Wir hoffen, bald von Ihnen zu hören.'],
        ['We look forward to hearing from you soon / in the near future.', 'Wir freuen uns, bald / in Kürze von Ihnen zu hören.']]]
    ],
    o: [
      ['Reference to enquiry', 'Bezug auf Anfrage', [
        ['We were delighted to receive your enquiry dated … about our … (products).', 'Wir waren sehr erfreut, Ihre Anfrage vom … zu unseren … (Produkten) zu erhalten.'],
        ['Many thanks for the above-mentioned enquiry / your enquiry dated …', 'Wir danken für die oben genannte Anfrage / Ihre Anfrage vom …'],
        ['I am pleased to let you have details of our offer in writing.', 'Es freut mich, Ihnen ein schriftliches Angebot zukommen zu lassen.']]],
      ['Description of your company/goods/services', 'Beschreibung Ihres Unternehmens / Ihrer Waren / Dienstleistungen', [
        ['We are a major distributor of … (e.g. recycling equipment) …', 'Wir sind ein bedeutender Großhändler für … (z. B. Recyclinganlagen) …'],
        ['… with an excellent reputation throughout the European Union and beyond.', '… mit einem hervorragenden Ruf in der EU und darüber hinaus.']]],
      ['Sales material', 'Verkaufsmaterial', [
        ['Please refer to the attached brochure on the … (article) for further information.', 'Weitere Informationen können dem beigefügten Prospekt über … (Artikel) entnommen werden.'],
        ['We enclose our current catalogue and price list for your information.', 'Zu Ihrer Information legen wir unseren aktuellen Katalog und die Preisliste bei.'],
        ['To download our latest comprehensive catalogue and export price list, please visit our website at … (website).', 'Um unseren neuesten Gesamtkatalog und die Exportpreisliste herunterzuladen, besuchen Sie bitte unsere Homepage unter … (Website).'],
        ['Samples are available on request.', 'Muster sind auf Wunsch erhältlich.']]],
      ['Price', 'Preis', [
        ['As regards the goods requested, we are pleased to submit the following quotation:', 'Was die gewünschten Waren betrifft, freuen wir uns, Ihnen folgendes Angebot zu unterbreiten:'],
        ['… and will be pleased to supply you with 50 e-bikes at €350.00 each.', '… und liefern Ihnen gerne 50 E-Bikes zu je 350,00 €.'],
        ['… at US$100.00 per unit.', '… zu 100,00 US$ pro Stück.']]],
      ['Terms and discounts', 'Geschäftsbedingungen und Preisnachlässe', [
        ['Our price is quoted CIF Lagos / FCA our premises.', 'Unser Preis versteht sich CIF Lagos / FCA unsere Geschäftsräume.'],
        ['Delivery will be made CIP Frankfurt Airport.', 'Die Lieferung erfolgt CIP Flughafen Frankfurt.'],
        ['A quantity discount of …% is granted on orders for 10 or more … (e.g. machines, items).', 'Bei Abnahme von 10 oder mehr … (z. B. Geräten, Artikeln) gewähren wir einen Mengenrabatt von … %.'],
        ['Our terms of payment for an initial order are CWO.', 'Unsere Zahlungsbedingungen für einen Erstauftrag sind Kasse bei Auftragserteilung.'],
        ['Our (usual) terms of payment are CWO by bank transfer or letter of credit.', 'Unsere (üblichen) Zahlungsbedingungen sind Kasse bei Auftragserteilung per Überweisung oder per Akkreditiv.'],
        ['Regular customers may be granted preferential terms.', 'Stammkunden können Vorzugskonditionen eingeräumt werden.']]],
      ['Delivery', 'Lieferung', [
        ['Delivery will be made within … (e.g. 14/30) days after receipt of order.', 'Die Lieferung erfolgt innerhalb … (z. B. 14/30 Tagen) nach Auftragseingang.'],
        ['Delivery can be made immediately from stock.', 'Die Lieferung kann sofort ab Lager erfolgen.'],
        ['… while stocks last', '… solange der Vorrat reicht']]],
      ['Polite ending', 'Höflicher Schluss', [
        ['We hope our offer is to your liking.', 'Wir hoffen, dass unser Angebot Ihnen zusagt.'],
        ['Please do not hesitate to contact us if you require further details.', 'Bitte zögern Sie nicht, mit uns Kontakt aufzunehmen, wenn Sie weitere Einzelheiten benötigen.'],
        ['We look forward to receiving your order.', 'Über einen Auftrag würden wir uns sehr freuen.'],
        ['… and look forward to doing business with you.', '… und freuen uns, mit Ihnen in Geschäftsbeziehungen zu treten.']]]
    ],
    c: [
      ['Reference to order', 'Bezug auf Auftrag', [
        ['We have just taken delivery of the above-mentioned consignment/goods/articles.', 'Wir haben soeben die oben erwähnte(n) Sendung/Waren/Artikel erhalten.'],
        ['The above-mentioned goods were ordered/delivered on 24 March 20.. .', 'Die oben genannten Waren wurden am 24. März 20.. bestellt/geliefert.'],
        ['On 4 July 20.. we placed an order with you for … (article[s]) / the above-mentioned goods.', 'Am 4. Juli 20.. erteilten wir Ihnen einen Auftrag über … (Artikel) / die oben erwähnten Waren.'],
        ['… we regret to inform you that we are dissatisfied with them.', '… müssen wir Ihnen leider mitteilen, dass wir damit unzufrieden sind.']]],
      ['Reason for complaint: delay in delivery', 'Grund für Beschwerde: Lieferverzug', [
        ['The above-mentioned goods were delivered to us today, 7 days later than expected.', 'Die oben erwähnten Waren wurden uns heute 7 Tage nach dem vereinbarten Termin geliefert.'],
        ['It was agreed that delivery was to be made within 3 weeks.', 'Es wurde vereinbart, dass die Lieferung innerhalb von 3 Wochen erfolgen sollte.'],
        ['The goods are now 3 weeks overdue.', 'Die Waren sind nun 3 Wochen überfällig.'],
        ['The goods we ordered on 1 June 20.. have still not arrived.', 'Die von uns am 1. Juni 20.. bestellten Waren sind noch nicht angekommen.'],
        ['The consignment arrived 10 days late.', 'Die Sendung ist mit 10 Tagen Verspätung angekommen.']]],
      ['Reason for complaint: unsatisfactory goods/services', 'Grund für Beschwerde: unzufriedenstellende Waren/Dienstleistungen', [
        ['On examining the goods, we found that they / some of them …', 'Bei Prüfung der Waren stellten wir fest, dass sie / einige von ihnen …'],
        ['… were imperfect / of inferior quality / sub-standard / (badly) damaged.', '… fehlerhaft / von minderer Qualität / minderwertig / (stark) beschädigt waren.'],
        ['This is probably/obviously due to the fact that the goods were …', 'Dies ist höchstwahrscheinlich/offensichtlich darauf zurückzuführen, dass die Waren … wurden.'],
        ['… poorly packed.', '… schlecht verpackt …'],
        ['… roughly handled in transit.', '… auf dem Transport unsachgemäß behandelt …'],
        ['See enclosed/attached photograph(s).', 'Siehe beigefügte Fotografie(n).']]],
      ['Request for explanation', 'Bitte um Erklärung', [
        ['We would welcome an explanation of the delay/damage.', 'Wir würden eine Erklärung der Verzögerung / des Schadens begrüßen.']]],
      ['Request for suitable action', 'Bitte um Ergreifung geeigneter Maßnahmen', [
        ['Whatever the case may be …', 'Wie dem auch sei …'],
        ['… we need … (article[s]) urgently.', '… benötigen wir … (Artikel) dringend.'],
        ['Please let us know immediately when we will be able to take delivery of the goods.', 'Bitte teilen Sie uns sofort mit, wann wir mit der Lieferung der Waren rechnen können.'],
        ['We must (also/therefore) ask you to send us replacements (for the damaged goods) by return / by … (date) / within … (time) as these goods are needed urgently.', 'Wir müssen Sie (auch/deshalb) bitten, umgehend / bis … (Datum) / innerhalb … (Zeitspanne) Ersatz (für die beschädigten Waren) zu schicken, da die Waren dringend benötigt werden.'],
        ['… we can only keep … (e.g. the substandard items) if the price is reduced by …%.', '… wir … (z. B. die minderwertige Ware) nur behalten können, wenn der Preis um … % reduziert wird.'],
        ['… we cannot sell these articles at the normal price.', '… wir diese Artikel nicht zum normalen Preis verkaufen können.'],
        ['… we have no alternative but to request a complete refund.', '… wir keine andere Wahl haben, als um vollständige Rückerstattung zu bitten.']]],
      ['Consequences for buyer and seller', 'Folgen für Käufer und Verkäufer', [
        ['If this deadline is not kept, we will be obliged to cancel this and all future orders as …', 'Wenn dieser Termin nicht eingehalten wird, sehen wir uns genötigt, diesen und alle weiteren Aufträge zu stornieren, da …'],
        ['… several customers are threatening to cancel their orders and go elsewhere.', '… einige unserer Kunden drohen, ihre Bestellungen zu stornieren und sich anderweitig einzudecken.'],
        ['… some of our customers have now cancelled their orders.', '… da einige unserer Kunden ihre Aufträge jetzt storniert haben.']]],
      ['Polite ending', 'Höflicher Schluss', [
        ['We look forward to receiving your comments on this matter without delay.', 'Wir erwarten Ihre unverzügliche Stellungnahme zu dieser Angelegenheit.'],
        ['We feel sure you will appreciate that …', 'Sie werden sicherlich dafür Verständnis haben, dass …'],
        ['… our future business relationship will depend on how this matter is dealt with.', '… die Fortsetzung unserer Geschäftsbeziehung von der Regelung dieser Angelegenheit abhängig ist.'],
        ['We expect to hear from you in the very near future.', 'Wir erwarten, von Ihnen recht bald zu hören.']]]
    ]
  },

  /* ---------- Aufbau je Briefart */
  aufbau: {
    e: [
      { type: 'order', q: 'Bring die Bausteine einer Anfrage (enquiry) in die Reihenfolge der Useful phrases.',
        items: ['Source of address', 'Description of your company', 'Reason for your enquiry', 'Your requirements (quotation, catalogue, samples, terms, delivery …)', 'References', 'Polite ending'], hint: 'Woher kennen Sie die Firma? Wer sind Sie? Warum fragen Sie? Was wollen Sie? Dann Referenzen und Schluss.' },
      { type: 'pick', q: 'Vorgabe: „Bezug auf Anzeige in der Fachzeitschrift Office World“. Welche Phrase passt?',
        options: [['We note from your company’s website that you sell a wide range of office chairs.', 'Das ist der Bezug auf die Website, nicht auf eine Anzeige.'], ['We have seen your company’s advertisement in the current edition of Office World and are most interested in your products.', 'Genau: Anzeige + Name der Zeitschrift.'], ['We recently visited your company’s booth at the Orgatec trade fair.', 'Das ist der Bezug auf einen Messebesuch.']], answer: 1 },
      { type: 'pick', q: 'Vorgabe: „Bitte um Angebot einschließlich aller gewährten Rabatte“.',
        options: [['Please send us a favourable quotation for your office chairs, including all discounts granted.', 'Zwei Phrases sinnvoll verbunden.'], ['Please let us have your latest catalogue.', 'Das ist die Bitte um einen Katalog.'], ['References are available on request.', 'Das sind Referenzen.']], answer: 0 },
      { type: 'pick', q: 'Vorgabe: „Aussicht auf größeren Auftrag, wenn die Produkte den Anforderungen entsprechen“.',
        options: [['We hope to hear from you soon.', 'Das ist ein allgemeiner Schluss.'], ['We would require delivery within 6 weeks.', 'Das ist die Lieferzeit.'], ['If your products meet our requirements, we will be in a position to place a substantial order.', 'Genau.']], answer: 2 },
      { type: 'dgap', title: 'Fülle die Lücken mit den passenden Wörtern aus den Phrases.',
        q: 'We are a {{0}} wholesaler of office furniture with excellent business {{1}} all over Germany and beyond. As we are {{2}} our range at present, we are particularly interested in standing desks. Details of your terms of delivery and payment would also be {{3}}.',
        options: ['leading', 'leader', 'contacts', 'contracts', 'extending', 'expanding', 'appreciated', 'appreciate'],
        answers: [['leading'], ['contacts'], ['extending'], ['appreciated']], hint: 'Genau die Wörter aus dem Buch: leading, contacts, extending, appreciated.' }
    ],
    o: [
      { type: 'order', q: 'Bring die Punkte der Offers checklist in die richtige Reihenfolge.',
        items: ['Reference to enquiry', 'Description of your company/goods/services', 'Sales material', 'Price', 'Terms and discounts', 'Delivery', 'Polite ending', 'Enclosure(s)/attachment(s)'], hint: 'Erst Bezug und Vorstellung, dann Material, Preis, Bedingungen, Lieferung, Schluss, Anlagen.' },
      { type: 'pick', q: 'Vorgabe: „Dank für Anfrage vom 3. Dezember zu unseren Kopierern“.',
        options: [['We were delighted to receive your enquiry dated 3 December about our copiers.', 'Genau – Datum und Produkt eingesetzt.'], ['Thank you very much for your call.', 'Keine Buch-Phrase und der falsche Anlass.'], ['I am pleased to let you have details of our offer in writing.', 'Passt als Ergänzung, aber nicht als Dank für die Anfrage.']], answer: 0 },
      { type: 'pick', q: 'Vorgabe: „Unsere Zahlungsbedingungen für einen Erstauftrag: Kasse bei Auftragserteilung“.',
        options: [['Regular customers may be granted preferential terms.', 'Das betrifft Stammkunden.'], ['Our terms of payment for an initial order are CWO.', 'Genau: CWO = cash with order.'], ['Delivery can be made immediately from stock.', 'Das ist die Lieferung.']], answer: 1 },
      { type: 'pick', q: 'Vorgabe: „Angebot über 30 Drucker zu je 240,00 €“.',
        options: [['As regards the goods requested, we will be pleased to supply you with 30 printers at €240.00 each.', 'Phrase mit allen Angaben aus der Vorgabe.'], ['Please send us a favourable quotation for 30 printers.', 'Das ist eine Bitte um ein Angebot – gehört in eine Anfrage.'], ['Our price is quoted €240.00.', 'Unvollständig und keine Buch-Phrase.']], answer: 0 },
      { type: 'dgap', title: 'Fülle die Lücken.',
        q: 'We {{0}} our current catalogue and price list for your information. A quantity {{1}} of 5% is granted on orders for 10 or more machines. Delivery will be made within 14 days after {{2}} of order. We hope our offer is to your {{3}}.',
        options: ['enclose', 'include', 'discount', 'reduction', 'receipt', 'receiving', 'liking', 'like'],
        answers: [['enclose'], ['discount'], ['receipt'], ['liking']], hint: 'enclose, discount, receipt, liking.' }
    ],
    c: [
      { type: 'order', q: 'Bring die Punkte der Complaints checklist in die richtige Reihenfolge.',
        items: ['Reference to order', 'Reason for complaint', 'Request for explanation', 'Request for suitable action', 'Consequences for buyer and seller', 'Polite ending', 'Enclosure(s)/attachment(s)'], hint: 'Erst der Bezug und das Problem, dann Erklärung, Maßnahmen, Folgen, Schluss.' },
      { type: 'mc', q: 'The light switch on two lamps is ___ but can probably be repaired.', options: ['faulty', 'defective', 'broken'], answer: 0, hint: 'Ein kleines Problem, reparierbar.', explain: 'faulty = kleiner Fehler, meist reparierbar.' },
      { type: 'mc', q: 'The alarm system is ___ and has to be replaced.', options: ['poor', 'defective', 'faulty'], answer: 1, hint: 'Ein großes Problem, nicht reparierbar.', explain: 'defective = schwerer Defekt, muss meist ersetzt werden.' },
      { type: 'mc', q: 'Three mirrors arrived ___ – they are in pieces.', options: ['damaged', 'broken', 'unsatisfactory'], answer: 1, hint: 'Nicht mehr in einem Stück.', explain: 'broken = kaputt, in Stücken; muss ersetzt werden.' },
      { type: 'mc', q: 'One table was ___ in transit and needs to be repaired.', options: ['damaged', 'broken', 'dissatisfied'], answer: 0, hint: 'Teilweise kaputt, reparierbar.', explain: 'damaged = beschädigt, kann meist repariert werden.' },
      { type: 'mc', q: 'We are ___ with the quality of your service.', options: ['unsatisfactory', 'dissatisfied', 'substandard'], answer: 1, hint: 'Es geht um ein Gefühl.', explain: 'dissatisfied beschreibt ein Gefühl (Person), unsatisfactory eine Qualität (Sache).' },
      { type: 'mc', q: 'Your explanation of the delay is ___.', options: ['dissatisfied', 'unsatisfactory', 'faulty'], answer: 1, hint: 'Es geht um die Qualität einer Sache.', explain: 'unsatisfactory = nicht gut genug (Sache).' },
      { type: 'pick', q: 'Vorgabe: „5 Schränke stark beschädigt, offenbar wegen schlechter Verpackung“.',
        options: [['On examining the goods, we found that 5 of them were badly damaged. This is obviously due to the fact that the goods were poorly packed.', 'Zwei Phrases mit den Angaben aus der Vorgabe.'], ['The consignment arrived 5 days late.', 'Das ist ein Lieferverzug.'], ['We would welcome an explanation of the damage.', 'Das ist die Bitte um Erklärung – kommt danach.']], answer: 0 },
      { type: 'pick', q: 'Vorgabe: „Bitte um Verständnis, dass Ihre Firma die minderwertige Ware nur mit 20 % Nachlass behalten kann“.',
        options: [['We have no alternative but to request a complete refund.', 'Das wäre eine volle Rückerstattung.'], ['We feel sure you will appreciate that we can only keep the substandard items if the price is reduced by 20%.', 'Genau: Einleitung aus dem höflichen Schluss + Phrase aus „suitable action“.'], ['We cannot sell these articles.', 'Unvollständig.']], answer: 1 }
    ]
  },

  /* ---------- Incoterms */
  incoInfo: [
    ['EXW', 'Ex Works', 'ab Werk', 'Käufer holt die Ware beim Verkäufer ab und trägt ab dort alle Kosten und Risiken.', 'alle'],
    ['FCA', 'Free Carrier', 'frei Frachtführer', 'Verkäufer übergibt die Ware am benannten Ort (z. B. FCA our premises) an den Frachtführer des Käufers. Den Haupttransport zahlt der Käufer.', 'alle'],
    ['FOB', 'Free On Board', 'frei an Bord', 'Verkäufer liefert die Ware an Bord des Schiffs im Verschiffungshafen. Ab dort zahlt der Käufer und trägt das Risiko.', 'nur See'],
    ['CIF', 'Cost, Insurance and Freight', 'Kosten, Versicherung, Fracht', 'Verkäufer zahlt Fracht und Versicherung bis zum Bestimmungshafen (z. B. CIF Lagos). Das Risiko geht aber schon bei der Verladung im Verschiffungshafen auf den Käufer über.', 'nur See'],
    ['CIP', 'Carriage and Insurance Paid to', 'frachtfrei versichert', 'Verkäufer zahlt Transport und Versicherung bis zum Bestimmungsort (z. B. CIP Frankfurt Airport). Das Risiko geht bei Übergabe an den ersten Frachtführer über.', 'alle'],
    ['DDP', 'Delivered Duty Paid', 'geliefert verzollt', 'Verkäufer liefert bis zum Bestimmungsort und zahlt alles, auch die Einfuhrabgaben.', 'alle']
  ],
  incoterms: [
    { type: 'select', q: 'Was bedeuten die Kürzel?',
      rows: [['EXW', ['Ex Works', 'Export Worldwide', 'Extra Weight'], 0], ['FCA', ['Free Carrier', 'Freight Cost Air', 'Full Container Agreement'], 0], ['CIF', ['Cost, Insurance and Freight', 'Cash in Full', 'Customs Inspection Fee'], 0], ['CIP', ['Carriage and Insurance Paid to', 'Cost Including Packing', 'Cash in Payment'], 0]],
      hint: 'Die Langformen stehen in der Tabelle oben.' },
    { type: 'pick', q: 'Was ist an der Angabe „Our price is quoted CIF Lagos“ immer gleich aufgebaut?',
      options: [['Incoterm + benannter Ort', 'Genau: Ohne den Ort (hier: Bestimmungshafen Lagos) ist die Klausel unvollständig.'], ['Incoterm + Preis', 'Der Preis steht woanders im Angebot.'], ['Incoterm + Zahlungsart', 'Zahlungsbedingungen sind etwas anderes (z. B. CWO).']], answer: 0 },
    { type: 'sort', q: 'Wer zahlt den Haupttransport (z. B. die Seefracht nach Übersee)?', cats: ['Verkäufer', 'Käufer'],
      items: [['EXW', 1], ['FCA', 1], ['FOB', 1], ['CIF', 0], ['CIP', 0], ['DDP', 0]], hint: 'E- und F-Klauseln: Käufer zahlt den Haupttransport. C- und D-Klauseln: Verkäufer.', explain: 'Merksatz: E und F – Käufer zahlt die Reise. C und D – Verkäufer zahlt die Reise.' },
    { type: 'pick', q: 'Ein Kunde in Südafrika bekommt die Ware per Luftfracht. Welche Klausel passt?',
      options: [['CIF Johannesburg Airport', 'CIF ist nur für den Seetransport gedacht.'], ['CIP Johannesburg Airport', 'Genau: CIP gilt für alle Transportarten, auch Luftfracht.'], ['FOB Johannesburg Airport', 'FOB ist ebenfalls eine reine See-Klausel.']], answer: 1 },
    { type: 'pick', q: '„Our price is quoted FCA our premises.“ Was heißt das für den Käufer?',
      options: [['Er bekommt die Ware frei Haus geliefert.', 'Das wäre DDP bzw. eine D-Klausel.'], ['Er organisiert und bezahlt den Transport ab den Geschäftsräumen des Verkäufers.', 'Genau.'], ['Er muss die Ware selbst verladen.', 'Bei FCA am Verkäuferstandort lädt der Verkäufer.']], answer: 1 },
    { type: 'dgap', title: 'Setze die passenden Begriffe in die Angebots-Phrases ein.',
      q: 'Our price is quoted {{0}} Lagos. Delivery will be made {{1}} Frankfurt Airport. Our terms of payment for an initial order are {{2}}. Our usual terms of payment are CWO by bank transfer or {{3}}.',
      options: ['CIF', 'CIP', 'CWO', 'letter of credit', 'EXW', 'cash'], answers: [['CIF'], ['CIP'], ['CWO'], ['letter of credit']], hint: 'Hafen → CIF, Flughafen → CIP. CWO = cash with order. Akkreditiv = letter of credit.' }
  ],
  payInfo: [
    ['CWO', 'cash with order', 'Kasse bei Auftragserteilung – Zahlung schon bei der Bestellung'],
    ['bank transfer', '', 'Überweisung'],
    ['letter of credit (L/C)', '', 'Akkreditiv – die Bank des Käufers garantiert die Zahlung'],
    ['quantity discount', '', 'Mengenrabatt'],
    ['preferential terms', '', 'Vorzugskonditionen (z. B. für Stammkunden)']
  ],

  /* ---------- Briefarten unterscheiden */
  mix: [
    { type: 'sort', q: 'Zu welcher Briefart gehört die Phrase?', cats: ['Enquiry', 'Offer', 'Complaint'],
      items: [['We have seen your company’s advertisement in …', 0], ['References are available on request.', 0], ['Please also let us know if you are able to provide samples.', 0],
        ['We were delighted to receive your enquiry dated …', 1], ['Our price is quoted CIF Lagos.', 1], ['We hope our offer is to your liking.', 1],
        ['We have just taken delivery of the above-mentioned consignment.', 2], ['We would welcome an explanation of the delay.', 2], ['Whatever the case may be …', 2]],
      hint: 'Wer fragt an, wer bietet an, wer beschwert sich?' },
    { type: 'pick', q: 'Eine Firma aus Bonn hat auf einer Messe Bürostühle gesehen und möchte Preise und einen Katalog. Welche Briefart?', options: [['Enquiry', 'Genau – Anfrage.'], ['Offer', 'Ein Angebot schreibt der Verkäufer.'], ['Complaint', 'Es gibt noch keinen Auftrag.']], answer: 0 },
    { type: 'pick', q: 'Ein Kunde aus Irland hat nach Preisen gefragt. Ihr nennt Preis, Lieferzeit und Zahlungsbedingungen.', options: [['Enquiry', 'Die Anfrage kam vom Kunden.'], ['Offer', 'Genau – Angebot.'], ['Complaint', 'Hier gibt es kein Problem.']], answer: 1 },
    { type: 'pick', q: 'Die bestellten Jacken sind zwei Wochen zu spät und teilweise nass angekommen.', options: [['Enquiry', 'Es gibt schon einen Auftrag.'], ['Offer', 'Ihr seid hier Käufer.'], ['Complaint', 'Genau – Beschwerde.']], answer: 2 }
  ],

  /* ---------- Schreibszenarien */
  rubric: [
    ['head', 'Briefkopf vollständig (Firma, Anschrift mit Land, E-Mail) bzw. vollständiger Signaturblock'],
    ['date', 'Bezugszeichen und Datum (Tag – Monat ausgeschrieben – Jahr)'],
    ['addr', 'Empfängeranschrift mit Land auf Deutsch in Großbuchstaben; Attn.-Zeile mit Name und Abteilung'],
    ['sal', 'Anrede und Gruß passen zusammen; Ms statt Mrs; keine Satzzeichen'],
    ['subj', 'Betreffzeile vorhanden und richtig geschrieben'],
    ['points', 'Alle Vorgaben umgesetzt, in der vorgegebenen Reihenfolge'],
    ['phrases', 'Useful phrases verwendet und sinnvoll verbunden'],
    ['fill', 'Platzhalter mit den Angaben aus der Situation gefüllt (Namen, Zahlen, Daten, Nummern)'],
    ['sign', 'Firmenname unter dem Gruß, Name und Abteilung unter der Unterschrift, Enc(s) falls nötig'],
    ['spell', 'Rechtschreibung der Phrases geprüft']
  ],
  scenarios: [
    {
      id: 'e1', type: 'e', num: 1, mode: 'guided', title: 'Anfrage: Solarleuchten', topic: 'Anfrage nach Messebesuch',
      situation: 'Sie (eigener Name; E-Mail: vorname.nachname@gartenwelt-rhein.ger) sind Einkaufsleiter/in bei der Gartenwelt Rhein GmbH, Rheinallee 12, 50678 Köln. Vor einer Woche haben Sie Ms Olivia Hart am Stand ihres Unternehmens auf der Gartenmesse GardenExpo in Köln kennengelernt. Sie ist Verkaufsleiterin bei der britischen Firma GreenLeaf Tools Ltd (18 Riverside Way, Leeds LS1 4AP, Vereinigtes Königreich; E-Mail: o.hart@greenleaf-tools.bxt). Ihr Unternehmen hat neue Solar-Gartenleuchten namens SunGlow auf den Markt gebracht, über die Sie mehr erfahren möchten.',
      task: 'Schreiben Sie unter Verwendung der Useful phrases eine Anfrage in Form eines Briefes an Ms Hart unter Berücksichtigung folgender Punkte:',
      forceMode: 'letter',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Bezug auf Messebesuch vor einer Woche und die neuen Solarleuchten SunGlow', 'body', 'stand|booth|trade fair|exhibition|garden ?expo', 'Ich war von den … (Produkte), die Sie mir an Ihrem Stand auf der … zeigten, höchst beeindruckt.'],
        ['Beschreibung Ihrer Firma: führender Großhändler für Gartenbedarf mit hervorragenden Geschäftskontakten in ganz Deutschland und darüber hinaus', 'body', 'leading|wholesaler|business contacts', 'Wir sind ein … führender … Großhändler für … mit hervorragenden Geschäftskontakten in ganz … und darüber hinaus.'],
        ['viele langjährige Kunden in ganz Europa', 'body', 'long-standing', 'Wir haben viele langjährige Kunden in ganz Europa.'],
        ['Bitte um ein günstiges Angebot für die SunGlow-Leuchten', 'body', 'quotation', 'Bitte schicken Sie uns ein günstiges (Preis-)Angebot für … (Produkt).'],
        ['Bitte um einen umfassenden Katalog und die Exportpreisliste', 'body', 'catalogue|price list', 'Wir wären Ihnen auch dankbar, wenn Sie uns einen umfassenden Katalog … zukommen lassen könnten. / … und Ihre Exportpreisliste'],
        ['Frage nach Mustern', 'body', 'samples?', 'Bitte teilen Sie uns auch mit, ob Sie Muster zur Verfügung stellen können.'],
        ['Lieferung innerhalb von 6 Wochen benötigt', 'body', 'require delivery|6 weeks|six weeks', 'Die Lieferung bräuchten wir … (innerhalb von 6 Wochen).'],
        ['Referenzen auf Wunsch erhältlich', 'body', 'references', 'Referenzen sind auf Wunsch erhältlich.'],
        ['Aussicht auf größeren Auftrag, wenn die Produkte Ihren Anforderungen entsprechen', 'body', 'substantial order|meet our requirements', 'Wenn Ihre Produkte unseren Anforderungen entsprechen, werden wir uns imstande sehen, Ihnen einen größeren Auftrag zu erteilen.'],
        ['höflicher Schluss', 'body', 'hear from you|look forward', 'Wir freuen uns, bald von Ihnen zu hören.']
      ],
      model: { mode: 'letter',
        head: 'Gartenwelt Rhein GmbH\nRheinallee 12\n50678 Köln\nGermany\nEmail: jonas.weber@gartenwelt-rhein.ger', ref: 'JW/JW', date: '16 December 2026', special: '',
        addr: 'GreenLeaf Tools Ltd\n18 Riverside Way\nLEEDS\nLS1 4AP\nVEREINIGTES KÖNIGREICH', attn: 'Attn. Ms Olivia Hart, Sales Department', sal: 'Dear Ms Hart', subj: 'Enquiry about SunGlow solar garden lights',
        body: 'I was most impressed by the new SunGlow solar garden lights you showed me on your stand at the GardenExpo in Cologne last week.\n\nWe are a leading wholesaler of garden supplies with excellent business contacts all over Germany and beyond. We have many long-standing customers all over Europe.\n\nPlease send us a favourable quotation for your SunGlow solar garden lights. We would also be grateful if you could let us have a comprehensive catalogue of your entire range and your export price list. Please also let us know if you are able to provide samples. We would require delivery within 6 weeks.\n\nReferences are available on request.\n\nIf your products meet our requirements, we will be in a position to place a substantial order. We look forward to hearing from you soon.',
        close: 'Yours sincerely', company: 'Gartenwelt Rhein GmbH', name: 'Jonas Weber', dept: 'Purchasing Department', enc: '' }
    },
    {
      id: 'e2', type: 'e', num: 2, mode: 'exam', title: 'Anfrage: Kaffeekapseln', topic: 'Anfrage nach Anzeige',
      situation: 'Sie (eigener Name; E-Mail: vorname.nachname@bohnenglueck.ger) arbeiten im Einkauf der Kaffeerösterei Bohnenglück GmbH, Bonner Straße 45, 53173 Bonn. Ihr Unternehmen ist ein schnell wachsender Hersteller von Kaffeespezialitäten mit vielen langjährigen Kunden in ganz Europa. Sie erweitern gegenwärtig Ihr Sortiment. In der aktuellen Ausgabe der Fachzeitschrift Coffee Trade Monthly haben Sie eine Anzeige der Firma Highland Pack Ltd (12 Harbour Road, Aberdeen AB11 5DB, Vereinigtes Königreich) gesehen, die kompostierbare Kaffeekapseln herstellt.',
      task: 'Nutzen Sie die Useful phrases und schreiben Sie eine Anfrage in Form einer E-Mail oder eines Briefes an die britische Firma unter Berücksichtigung folgender Punkte:',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Ansprechpartner: Mr Callum Reid, Sales Director (E-Mail: c.reid@highland-pack.bxt)', 'attn', 'reid', ''],
        ['Bezug auf Anzeige', 'body', 'advertisement', ''],
        ['Beschreibung Ihrer Firma', 'body', 'rapidly growing|manufacturer|long-standing', ''],
        ['Grund der Anfrage: Sortimentserweiterung, besonderes Interesse an kompostierbaren Kapseln', 'body', 'extending our range|particularly interested', ''],
        ['Bitte um ein günstiges Angebot einschließlich aller gewährten Rabatte', 'body', 'discounts? granted|quotation', ''],
        ['Einzelheiten zu Liefer- und Zahlungsbedingungen', 'body', 'terms of delivery and payment', ''],
        ['Bitte um Besuch eines Außendienstmitarbeiters', 'body', 'representative', ''],
        ['höflicher Schluss', 'body', 'hear from you|look forward', '']
      ],
      model: { mode: 'letter',
        head: 'Kaffeerösterei Bohnenglück GmbH\nBonner Straße 45\n53173 Bonn\nGermany\nEmail: lena.schmitz@bohnenglueck.ger', ref: 'LS/LS', date: '16 December 2026', special: '',
        addr: 'Highland Pack Ltd\n12 Harbour Road\nABERDEEN\nAB11 5DB\nVEREINIGTES KÖNIGREICH', attn: 'Attn. Mr Callum Reid, Sales Department', sal: 'Dear Mr Reid', subj: 'Enquiry about compostable coffee capsules',
        body: 'We have seen your company’s advertisement in the current edition of Coffee Trade Monthly and are most interested in your products.\n\nWe are a rapidly growing manufacturer of coffee specialities with excellent business contacts all over Germany and beyond. We have many long-standing customers all over Europe.\n\nAs we are extending our range at present, we are particularly interested in compostable coffee capsules.\n\nPlease send us a favourable quotation for your compostable capsules, including all discounts granted. Details of your terms of delivery and payment would also be appreciated. We would be grateful if a representative could call on us.\n\nWe look forward to hearing from you soon.',
        close: 'Yours sincerely', company: 'Kaffeerösterei Bohnenglück GmbH', name: 'Lena Schmitz (Ms)', dept: 'Purchasing Department', enc: '' }
    },
    {
      id: 'o1', type: 'o', num: 1, mode: 'guided', title: 'Angebot: Lastenräder', topic: 'Angebot auf Anfrage',
      situation: 'Sie (eigener Name; E-Mail: vorname.nachname@rhein-cargo.ger) arbeiten in der Verkaufsabteilung der Rhein Cargo Bikes GmbH, Industriestraße 8, 47053 Duisburg. Ihr Unternehmen ist ein bedeutender Großhändler für Lastenräder mit einem hervorragenden Ruf in der EU und darüber hinaus. Vor drei Tagen erhielten Sie eine Anfrage von Mr Ryan Walsh, Einkaufsleiter der Urban Wheels Ltd, 22 Harbour Road, Dublin D02 X285, Irland (E-Mail: r.walsh@urbanwheels.ire).',
      task: 'Schreiben Sie unter Verwendung der Useful phrases ein Angebot in Form eines Briefes an Mr Walsh unter Berücksichtigung folgender Punkte:',
      forceMode: 'letter',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Dank für Anfrage vom … (vor drei Tagen) zu Lastenrädern', 'body', 'enquiry', 'Wir danken für Ihre Anfrage vom … / Wir waren sehr erfreut, Ihre Anfrage vom … zu unseren … zu erhalten.'],
        ['Beschreibung Ihres Unternehmens', 'body', 'major distributor|reputation', 'Wir sind ein bedeutender Großhändler für … mit einem hervorragenden Ruf in der EU und darüber hinaus.'],
        ['aktueller Katalog und Preisliste liegen bei', 'body', 'enclose|catalogue', 'Zu Ihrer Information legen wir unseren aktuellen Katalog und die Preisliste bei.'],
        ['Angebot: 20 Lastenräder Modell CargoPro 2 zu je 1.850,00 €', 'body', '1[,.]?850|cargopro', 'Was die gewünschten Waren betrifft, … liefern Ihnen gerne … zu je … €.'],
        ['Preis versteht sich FCA unsere Geschäftsräume', 'body', 'fca', 'Unser Preis versteht sich FCA unsere Geschäftsräume.'],
        ['Mengenrabatt von 5 % bei Abnahme von 10 oder mehr Rädern', 'body', 'quantity discount', 'Bei Abnahme von 10 oder mehr … gewähren wir einen Mengenrabatt von … %.'],
        ['Zahlungsbedingungen für Erstauftrag: Kasse bei Auftragserteilung', 'body', 'cwo|initial order', 'Unsere Zahlungsbedingungen für einen Erstauftrag sind Kasse bei Auftragserteilung.'],
        ['Lieferung innerhalb von 14 Tagen nach Auftragseingang', 'body', 'receipt of order|14 days', 'Die Lieferung erfolgt innerhalb … nach Auftragseingang.'],
        ['höflicher Schluss', 'body', 'liking|further details|look forward', 'Wir hoffen, dass unser Angebot Ihnen zusagt. / Über einen Auftrag würden wir uns sehr freuen.']
      ],
      model: { mode: 'letter',
        head: 'Rhein Cargo Bikes GmbH\nIndustriestraße 8\n47053 Duisburg\nGermany\nEmail: tim.krause@rhein-cargo.ger', ref: 'TK/TK', date: '16 December 2026', special: '',
        addr: 'Urban Wheels Ltd\n22 Harbour Road\nDUBLIN\nD02 X285\nIRLAND', attn: 'Attn. Mr Ryan Walsh, Purchasing Department', sal: 'Dear Mr Walsh', subj: 'Your enquiry about cargo bikes',
        body: 'Many thanks for your enquiry dated 13 December 2026 about our cargo bikes.\n\nWe are a major distributor of cargo bikes with an excellent reputation throughout the European Union and beyond.\n\nWe enclose our current catalogue and price list for your information.\n\nAs regards the goods requested, we will be pleased to supply you with 20 CargoPro 2 cargo bikes at €1,850.00 each.\n\nOur price is quoted FCA our premises. A quantity discount of 5% is granted on orders for 10 or more bikes. Our terms of payment for an initial order are CWO.\n\nDelivery will be made within 14 days after receipt of order.\n\nWe hope our offer is to your liking. Please do not hesitate to contact us if you require further details. We look forward to receiving your order.',
        close: 'Yours sincerely', company: 'Rhein Cargo Bikes GmbH', name: 'Tim Krause', dept: 'Sales Department', enc: 'Encs: Catalogue, Price list' }
    },
    {
      id: 'o2', type: 'o', num: 2, mode: 'exam', title: 'Angebot: Schreibtische', topic: 'Angebot nach Übersee',
      situation: 'Sie (eigener Name; E-Mail: vorname.nachname@koeln-office.ger) arbeiten in der Exportabteilung der Köln Office Systems GmbH, Widdersdorfer Straße 190, 50825 Köln. Ihr Unternehmen ist ein bedeutender Großhändler für Büromöbel mit einem hervorragenden Ruf in der EU und darüber hinaus. Sie erhalten eine E-Mail von Ms Grace Tan aus der Einkaufsabteilung der Firma Bright Office Pty Ltd, 40 George Street, Sydney NSW 2000, Australien (E-Mail: g.tan@brightoffice.aus). Das australische Unternehmen interessiert sich für höhenverstellbare Schreibtische.',
      task: 'Nutzen Sie die Useful phrases und schreiben Sie ein Angebot in Form einer E-Mail oder eines Briefes an Ms Tan unter Berücksichtigung folgender Punkte:',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Dank für Anfrage vom … (vor einer Woche)', 'body', 'enquiry', ''],
        ['Beschreibung Ihres Unternehmens', 'body', 'major distributor|reputation', ''],
        ['weitere Informationen im beigefügten Prospekt über den Schreibtisch FlexDesk 300', 'body', 'brochure', ''],
        ['Angebot: 40 Schreibtische FlexDesk 300 zu je 420,00 US$', 'body', '420|per unit', ''],
        ['Preise verstehen sich CIF Sydney', 'body', 'cif', ''],
        ['Zahlungsbedingungen: Kasse bei Auftragserteilung per Überweisung oder Akkreditiv', 'body', 'letter of credit|bank transfer', ''],
        ['Lieferung sofort ab Lager, solange der Vorrat reicht', 'body', 'from stock|stocks last', ''],
        ['Stammkunden können Vorzugskonditionen erhalten', 'body', 'preferential terms|regular customers', ''],
        ['höflicher Schluss', 'body', 'liking|further details|look forward', '']
      ],
      model: { mode: 'letter',
        head: 'Köln Office Systems GmbH\nWiddersdorfer Straße 190\n50825 Köln\nGermany\nEmail: aylin.demir@koeln-office.ger', ref: 'AD/AD', date: '16 December 2026', special: '',
        addr: 'Bright Office Pty Ltd\n40 George Street\nSydney NSW 2000\nAUSTRALIEN', attn: 'Attn. Ms Grace Tan, Purchasing Department', sal: 'Dear Ms Tan', subj: 'Your enquiry about height-adjustable desks',
        body: 'We were delighted to receive your enquiry dated 9 December 2026 about our height-adjustable desks.\n\nWe are a major distributor of office furniture with an excellent reputation throughout the European Union and beyond.\n\nPlease refer to the enclosed brochure on the FlexDesk 300 for further information.\n\nAs regards the goods requested, we will be pleased to supply you with 40 FlexDesk 300 desks at US$420.00 per unit.\n\nOur price is quoted CIF Sydney. Our usual terms of payment are CWO by bank transfer or letter of credit. Regular customers may be granted preferential terms.\n\nDelivery can be made immediately from stock while stocks last.\n\nWe hope our offer is to your liking. Please do not hesitate to contact us if you require further details.',
        close: 'Yours sincerely', company: 'Köln Office Systems GmbH', name: 'Aylin Demir (Ms)', dept: 'Export Department', enc: 'Enc: Brochure' }
    },
    {
      id: 'c1', type: 'c', num: 1, mode: 'guided', title: 'Beschwerde: Yogamatten', topic: 'Lieferverzug und beschädigte Ware',
      situation: 'Sie (eigener Name; E-Mail: vorname.nachname@sportfreunde-handel.ger) sind Einkaufsleiter/in bei der Sportfreunde Handels GmbH, Venloer Straße 300, 50823 Köln. Vor fünf Wochen haben Sie mit Auftrag-Nr. YM/2207 200 Yogamatten (yoga mats) vom Typ „FlexMat“ bei der britischen Firma ActiveLife Ltd (9 Mill Lane, Manchester M2 3BW, Großbritannien) bestellt. Vereinbart war eine Lieferung innerhalb von vier Wochen. Die Sendung ist heute eingetroffen und gibt Anlass zur Beanstandung.',
      task: 'Verfassen Sie unter Verwendung der Useful phrases eine Beschwerde in Form eines Briefes an die britische Firma unter Berücksichtigung folgender Punkte:',
      forceMode: 'letter',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Ansprechpartnerin: Ms Hannah Price, Exportleiterin (E-Mail: h.price@activelife.bxt)', 'attn', 'price', ''],
        ['Bezug auf Auftrag', 'body', 'order|ym/2207', 'Am … erteilten wir Ihnen einen Auftrag über …'],
        ['Erhalt der Sendung bestätigen', 'body', 'taken delivery|consignment', 'Wir haben soeben die oben erwähnte Sendung erhalten.'],
        ['Lieferung 7 Tage später als vereinbart (vereinbart: innerhalb von vier Wochen)', 'body', 'late|later than expected|agreed', 'Es wurde vereinbart, dass die Lieferung innerhalb von … erfolgen sollte. / Die Sendung ist mit … Tagen Verspätung angekommen.'],
        ['30 Matten stark beschädigt, offenbar wegen schlechter Verpackung (siehe Fotos)', 'body', 'damaged|poorly packed|photograph', 'Bei Prüfung der Waren stellten wir fest, dass einige … (stark) beschädigt waren. Dies ist offensichtlich darauf zurückzuführen, dass die Waren schlecht verpackt wurden. Siehe beigefügte Fotografien.'],
        ['Bitte um Erklärung der Verzögerung und des Schadens', 'body', 'explanation', 'Wir würden eine Erklärung der Verzögerung / des Schadens begrüßen.'],
        ['Bitte um Ersatz der beschädigten Matten innerhalb einer Woche, da dringend benötigt', 'body', 'replacements|urgently', 'Wir müssen Sie deshalb bitten, innerhalb … Ersatz zu schicken, da die Waren dringend benötigt werden.'],
        ['Bitte um unverzügliche Stellungnahme', 'body', 'comments|without delay', 'Wir erwarten Ihre unverzügliche Stellungnahme zu dieser Angelegenheit.'],
        ['zukünftige Geschäftsbeziehung hängt davon ab, wie die Beschwerde geregelt wird', 'body', 'business relationship', 'Sie werden sicherlich dafür Verständnis haben, dass die Fortsetzung unserer Geschäftsbeziehung von der Regelung dieser Angelegenheit abhängig ist.']
      ],
      model: { mode: 'letter',
        head: 'Sportfreunde Handels GmbH\nVenloer Straße 300\n50823 Köln\nGermany\nEmail: mara.yilmaz@sportfreunde-handel.ger', ref: 'MY/MY', date: '16 December 2026', special: '',
        addr: 'ActiveLife Ltd\n9 Mill Lane\nMANCHESTER\nM2 3BW\nGROSSBRITANNIEN', attn: 'Attn. Ms Hannah Price, Export Department', sal: 'Dear Ms Price', subj: 'Our order no. YM/2207',
        body: 'On 11 November 2026 we placed an order with you for 200 FlexMat yoga mats. We have just taken delivery of the above-mentioned goods, and we regret to inform you that we are dissatisfied with them.\n\nIt was agreed that delivery was to be made within 4 weeks. The consignment arrived 7 days late.\n\nOn examining the goods, we found that 30 of them were badly damaged. This is obviously due to the fact that the goods were poorly packed. See enclosed photographs.\n\nWe would welcome an explanation of the delay and the damage.\n\nWe must therefore ask you to send us replacements for the damaged goods within one week, as these goods are needed urgently.\n\nWe look forward to receiving your comments on this matter without delay. We feel sure you will appreciate that our future business relationship will depend on how this matter is dealt with.',
        close: 'Yours sincerely', company: 'Sportfreunde Handels GmbH', name: 'Mara Yilmaz (Ms)', dept: 'Purchasing Department', enc: 'Encs: Photographs' }
    },
    {
      id: 'c2', type: 'c', num: 2, mode: 'exam', title: 'Beschwerde: Kaffeemaschinen', topic: 'Lieferverzug mit Fristsetzung',
      situation: 'Sie arbeiten in der Einkaufsabteilung der Elektro Lindemann OHG, Hansaring 61, 50670 Köln. Vor sechs Wochen haben Sie mit Auftrag-Nr. KM/4471 60 Kaffeevollautomaten vom Typ „BaristaOne“ bei der schottischen Firma Brewmaster Appliances Ltd (15 Clyde Street, Glasgow G1 5JX, Großbritannien) bestellt. Vereinbart war eine Lieferung innerhalb von drei Wochen. Die Ware ist bis heute nicht eingetroffen.',
      task: 'Nutzen Sie die Useful phrases und verfassen Sie für Ihre Einkaufsleiterin, Frau Nina Lindemann (E-Mail: nina.lindemann@elektro-lindemann.ger), eine Beschwerde in Form einer E-Mail oder eines Briefes an die schottische Firma unter Berücksichtigung folgender Punkte:',
      points: [
        ['heutiges Datum', 'date', '', ''],
        ['Ansprechpartner: Mr Euan Campbell, Sales Director (E-Mail: e.campbell@brewmaster.bxt)', 'attn', 'campbell', ''],
        ['Bezug auf Auftrag Nr. KM/4471 vom … (vor sechs Wochen)', 'body', 'placed an order|km/4471|ordered', ''],
        ['vereinbarte Lieferung innerhalb von drei Wochen', 'body', 'agreed', ''],
        ['Ware ist nun drei Wochen überfällig', 'body', 'overdue|still not arrived', ''],
        ['Bitte um Erklärung der Verzögerung', 'body', 'explanation', ''],
        ['wie dem auch sei: Geräte werden dringend benötigt; Bitte um sofortige Mitteilung des Liefertermins', 'body', 'whatever the case|urgently|let us know immediately', ''],
        ['Lieferung bis spätestens … (in zehn Tagen); sonst Stornierung dieses und aller weiteren Aufträge, da Kunden mit Stornierung drohen', 'body', 'cancel|deadline', ''],
        ['Erwartung einer baldigen Antwort', 'body', 'very near future|hear from you', '']
      ],
      model: { mode: 'letter',
        head: 'Elektro Lindemann OHG\nHansaring 61\n50670 Köln\nGermany\nEmail: nina.lindemann@elektro-lindemann.ger', ref: 'NL/MK', date: '16 December 2026', special: 'URGENT',
        addr: 'Brewmaster Appliances Ltd\n15 Clyde Street\nGLASGOW\nG1 5JX\nGROSSBRITANNIEN', attn: 'Attn. Mr Euan Campbell, Sales Department', sal: 'Dear Mr Campbell', subj: 'Our order no. KM/4471',
        body: 'On 4 November 2026 we placed an order with you for 60 BaristaOne coffee machines. It was agreed that delivery was to be made within 3 weeks. The goods are now 3 weeks overdue.\n\nWe would welcome an explanation of the delay.\n\nWhatever the case may be, we need the coffee machines urgently. Please let us know immediately when we will be able to take delivery of the goods. We must therefore ask you to send us the goods by 28 December 2026.\n\nIf this deadline is not kept, we will be obliged to cancel this and all future orders, as several customers are threatening to cancel their orders and go elsewhere.\n\nWe expect to hear from you in the very near future.',
        close: 'Yours sincerely', company: 'Elektro Lindemann OHG', name: 'Nina Lindemann (Ms)', dept: 'Purchasing Department', enc: '' }
    }
  ],

  faq: [
    ['Brief oder E-Mail – was ist besser?', 'Beides ist erlaubt, wenn die Aufgabe „E-Mail oder Brief“ sagt. Der Brief verlangt mehr Layout (Briefkopf, Anschrift, Bezugszeichen). Übe beides, entscheide dich in der Prüfung für die Form, die du sicher beherrschst.'],
    ['Muss ich die Phrases wörtlich können?', 'Ja, möglichst genau. Sie werden in der Reihenfolge abgefragt, wie sie im Buch stehen. Kleine Anpassungen (Produkt, Zahl, Datum einsetzen) sind nötig – der Rest sollte stimmen.'],
    ['Was mache ich mit „heutiges Datum“?', 'Das Datum des Prüfungstages, geschrieben als 16 December 2026 – nie nur in Zahlen.'],
    ['Wie schreibe ich die Anrede, wenn eine Ansprechpartnerin genannt ist?', 'Attn.-Zeile mit Name und Abteilung unter der Anschrift, dann „Dear Ms …“ und am Ende „Yours sincerely“. Für Frauen immer Ms.'],
    ['Welche Abteilung schreibe ich unter meinen Namen?', 'Die aus der Situation: Einkauf → Purchasing Department, Verkauf → Sales Department, Export → Export Department.'],
    ['Wie schreibe ich Preise?', 'Englische Schreibweise: €1,850.00 oder US$420.00 – Komma für Tausender, Punkt für Cent.'],
    ['Was bedeuten CIF, CIP, FCA und CWO?', 'Das erklärt die Einheit „Incoterms“ beim Angebot. In der Prüfung musst du sie nicht erklären – aber richtig in die Phrase einsetzen.'],
    ['Wie lerne ich die Phrases am besten?', 'Mehrmals pro Woche kurz: Karteikarten, Lückensätze und Satzpuzzle. Schreib die Phrases auch von Hand – das hilft bei der Rechtschreibung. Eine Woche vor der Prüfung anzufangen reicht nicht.'],
    ['Wie prüft die Seite meinen Brief?', 'Der Layout-Check prüft Datum, Anschrift, Anrede und Gruß, Ms/Mrs, Betreff, Unterschriftsblock und Anlagen. Das Vorgaben-Radar sucht nach Schlüsselwörtern zu jedem Punkt. Ob die Phrases korrekt sind, prüfst du mit der Liste und dem Musterbrief.']
  ],

  aiTopics: ['office furniture', 'garden products', 'sports equipment', 'coffee and tea', 'cosmetics', 'electronic devices', 'packaging materials', 'bicycles', 'textiles', 'food products', 'toys', 'medical supplies']
};
