/* Inhalte Mediation (Deutsch → Englisch). Ausgangstexte selbst verfasst; Firmen und Personen sind erfunden.
   Szenario 1 beschreibt die reale Mehrwegangebotspflicht (seit 1.1.2023) in vereinfachter Form. */
window.MEDIATION = {

  tips: [
    { ico: 'target', t: 'Warum, für wen, welches Medium?', d: 'Markiere diese drei Dinge in der Aufgabe. Sie entscheiden, welche Informationen hineingehören und wie dein Text aussieht (E-Mail, Infoblatt, Notiz).' },
    { ico: 'search', t: 'Nur das Relevante', d: 'Unterstreiche im deutschen Text nur, was die Empfängerin für ihren Zweck braucht. Wiederholungen, Hintergrund und Füllsätze fallen weg.' },
    { ico: 'list', t: 'Erst Stichpunkte auf Englisch', d: 'Notiere die Inhaltspunkte als englische Stichworte – Zahlen, Daten, Namen genau. Erst dann formulierst du. So übersetzt du nicht Satz für Satz.' },
    { ico: 'swap', t: 'Umschreiben statt übersetzen', d: 'Fehlt dir ein Wort, beschreib es: a person who …, a place where …, something that … Typisch deutsche Begriffe kurz erklären: Betriebsrat = works council (employees’ representatives).' },
    { ico: 'pen', t: 'Kurze, klare Sätze', d: 'Eine Information pro Satz. Lange deutsche Satzgefüge teilst du in zwei englische Sätze. Das ist leichter zu lesen und fehlerärmer.' },
    { ico: 'mail', t: 'Form der Textsorte', d: 'E-Mail: Anrede, Anlass in einem Satz, Informationen, kurzer Schluss, Gruß. Zum Schluss prüfen: Sind alle Inhaltspunkte drin? Steht noch ein deutsches Wort im Text?' }
  ],

  judge: [
    { s: 'Ich übersetze den deutschen Text Satz für Satz.', good: false, why: 'Mediation ist keine Übersetzung. Du gibst den Sinn wieder – nur das, was für den Zweck wichtig ist.' },
    { s: 'Ich überlege zuerst, was die Empfängerin wirklich wissen muss.', good: true, why: 'Genau. Zweck und Empfänger bestimmen die Auswahl.' },
    { s: 'Zahlen, Daten und Namen übernehme ich genau.', good: true, why: 'Ja – sie sind oft eigene Inhaltspunkte. Achte auf englische Schreibweise (1.90 euros, 1 March).' },
    { s: 'Wenn mir ein englisches Wort fehlt, lasse ich das deutsche stehen.', good: false, why: 'Die Empfängerin versteht kein Deutsch. Umschreiben (a person who …) oder im Wörterbuch nachschlagen.' },
    { s: 'Wiederholungen aus dem Ausgangstext lasse ich weg.', good: true, why: 'Richtig. Jede Information einmal reicht.' },
    { s: 'Ich ergänze meine eigene Meinung zum Thema.', good: false, why: 'Mediation vermittelt Inhalte. Eigene Meinungen gehören nur hinein, wenn die Aufgabe es verlangt.' },
    { s: 'Lange deutsche Sätze teile ich im Englischen in zwei kürzere.', good: true, why: 'Genau. Kurze Sätze sind klarer und enthalten weniger Fehler.' },
    { s: 'Bei einer E-Mail kann ich Anrede und Gruß weglassen, Hauptsache der Inhalt stimmt.', good: false, why: 'Die Textsorte wird mitbewertet. Anrede, Anlass, Schluss und Gruß gehören dazu.' }
  ],

  phrases: [
    ['Anrede', ['Dear Ms …,', 'Dear Mr …,', 'Dear Sir or Madam,']],
    ['Anlass', ['I am writing to inform you about …', 'Thank you for your interest in …', 'Here is the most important information about …', 'As you asked, …']],
    ['Informationen verknüpfen', ['According to the text, …', 'In addition, …', 'However, …', 'This means that …', 'For example, …']],
    ['Umschreiben', ['… is a person who …', '… is a place where …', '… is something that …', '… which means …']],
    ['Schluss', ['If you have any further questions, please do not hesitate to contact me.', 'Please let me know if you need any further information.']],
    ['Gruß', ['Kind regards,', 'Best regards,', 'Yours sincerely,']]
  ],

  /* ---------- Baustein 1: Auftrag entschlüsseln */
  auftrag: [
    { type: 'select', q: 'Lies die Situation. Was ist dein Auftrag?',
      context: 'You work at the reception of Hotel Domblick in Cologne. A group of American tourists wants to know how to use public transport in the city. Your manager gives you a German leaflet from the local transport company and asks you to write a short information sheet in English for the guests.',
      rows: [
        ['Warum?', ['Die Gäste sollen sich in Köln zurechtfinden.', 'Der Chef will den Flyer vollständig übersetzt haben.', 'Die Gäste wollen Deutsch lernen.'], 0],
        ['Für wen?', ['für das Verkehrsunternehmen', 'für amerikanische Touristen', 'für die Hotelleitung'], 1],
        ['Welches Medium?', ['eine E-Mail', 'ein Telefonat', 'ein kurzes Infoblatt'], 2],
        ['Wie?', ['Das Wichtigste in einfachem Englisch zusammenfassen', 'Den Flyer Wort für Wort übersetzen', 'Alle Informationen des Flyers übernehmen'], 0]
      ], hint: 'Zweck und Adressat stehen in der Situation. „Short information sheet“ verrät Medium und Umfang.' },
    { type: 'pick', q: 'Was unterscheidet eine Mediation von einer Übersetzung?',
      options: [
        ['Bei der Mediation gebe ich nur die Inhalte wieder, die für Empfänger und Zweck wichtig sind – in eigenen, einfachen Worten.', 'Genau. Auswahl und eigene Formulierung machen die Mediation aus.'],
        ['Eine Mediation ist eine besonders genaue Übersetzung.', 'Im Gegenteil: Genauigkeit im Inhalt ja, aber nicht Wort für Wort.'],
        ['Bei der Mediation schreibe ich meine Meinung zum Text.', 'Nein – du vermittelst Inhalte, du kommentierst sie nicht.']
      ], answer: 0 },
    { type: 'multi', q: 'Ein britischer Kunde fragt per E-Mail, ob er seine Bestellung von Bürostühlen noch ändern kann. Du hast die deutschen Lieferbedingungen vor dir. Welche Informationen gehören in deine Antwort?',
      options: [
        ['Änderungen sind bis 48 Stunden nach der Bestellung kostenlos möglich.', true],
        ['Danach kostet eine Änderung 15 Euro Bearbeitungsgebühr.', true],
        ['Änderungen bitte per E-Mail an den Kundenservice schicken.', true],
        ['Die Firma wurde 1987 gegründet.', false],
        ['Der Geschäftsführer heißt Herr Kemper.', false],
        ['Für Lieferungen nach Österreich gelten andere Preise.', false]
      ], hint: 'Frag bei jeder Information: Hilft sie dem Kunden, seine Bestellung zu ändern?', explain: 'Genau die drei Punkte zur Änderung. Firmengeschichte und Österreich-Preise interessieren ihn nicht.' }
  ],

  /* ---------- Baustein 2: Wesentliches filtern */
  auswahl: [
    { type: 'multi', q: 'Deine britische Kollegin möchte nur wissen, wann die Kantine geöffnet ist und was das Essen kostet. Welche Sätze aus dem Aushang brauchst du?',
      options: [
        ['Die Kantine ist montags bis freitags von 11:30 bis 14 Uhr geöffnet.', true],
        ['Ein Mittagessen kostet für Beschäftigte 4,50 Euro.', true],
        ['Bezahlt wird ausschließlich mit dem Mitarbeiterausweis.', true],
        ['Die Kantine wurde im Sommer komplett renoviert.', false],
        ['Der neue Koch hat früher in einem Hotel in München gearbeitet.', false],
        ['Freitags gibt es oft Fisch.', false]
      ], hint: 'Wie man bezahlt, gehört zur Frage „Was kostet es?“ dazu.', explain: 'Öffnungszeiten, Preis und Bezahlart. Der Rest ist für ihre Frage unwichtig.' },
    { type: 'multi', q: 'Welche Teile kannst du weglassen, ohne eine Information zu verlieren?',
      context: '„Wie wir bereits erwähnt haben, ist die Messe sehr wichtig für uns. Die Messe ist, wie gesagt, wirklich sehr wichtig. Sie findet vom 12. bis 14. Mai in Düsseldorf statt. Es ist also so, dass wir dort einen Stand haben werden, und zwar in Halle 4.“',
      options: [['Wie wir bereits erwähnt haben', true], ['Die Messe ist, wie gesagt, wirklich sehr wichtig.', true], ['vom 12. bis 14. Mai in Düsseldorf', false], ['Es ist also so, dass', true], ['in Halle 4', false]],
      hint: 'Wiederholungen und Füllwendungen tragen keine neue Information.', explain: 'Übrig bleibt: The trade fair is very important for us. It takes place from 12 to 14 May in Düsseldorf, and we will have a stand in Hall 4.' },
    { type: 'pick', q: 'Welche englische Fassung ist die beste Mediation dieses Satzes?',
      context: '„Aufgrund der Tatsache, dass die Nachfrage nach unseren Produkten in den vergangenen Monaten in erheblichem Maße gestiegen ist, sehen wir uns leider gezwungen, die Lieferzeiten vorübergehend zu verlängern.“',
      options: [
        ['Because demand for our products has risen sharply in recent months, delivery times will be longer for a while.', 'Kurz, klar und vollständig: Grund und Folge sind drin.'],
        ['Due to the fact that the demand for our products has increased in a considerable measure in the past months, we see ourselves unfortunately forced to extend the delivery times temporarily.', 'Wort für Wort übersetzt: holprig und unnötig lang.'],
        ['Our products are very popular.', 'Die wichtigste Information fehlt: Die Lieferzeiten werden länger.']
      ], answer: 0 }
  ],

  /* ---------- Baustein 3: Umschreiben statt übersetzen */
  umschreiben: [
    { type: 'pick', q: 'Wie vermittelst du „Betriebsrat“ einer Person aus Großbritannien?',
      options: [['works council – the employees’ representatives in the company', 'Fachbegriff plus kurze Erklärung: sicher verständlich.'], ['operation advice', 'Wörtlich übersetzt – das versteht niemand.'], ['the boss', 'Falsch: Der Betriebsrat vertritt die Beschäftigten, nicht die Leitung.']], answer: 0 },
    { type: 'pick', q: '„Pfand“ im Zusammenhang mit Mehrwegbechern …',
      options: [['tip', 'Das ist Trinkgeld.'], ['pledge', 'Das Wörterbuch nennt es auch, aber es passt nicht zu Bechern und Flaschen.'], ['a deposit that you get back when you return the cup', 'Genau. Bei mehreren Bedeutungen im Wörterbuch entscheidet der Zusammenhang.']], answer: 2 },
    { type: 'pick', q: '„Kernarbeitszeit“ …',
      options: [['kernel work time', 'Wörtlich und falsch.'], ['core hours – the time when everyone must be at work or available', 'Begriff plus Erklärung.'], ['overtime', 'Das sind Überstunden.']], answer: 1 },
    { type: 'pick', q: '„Wer zu spät kommt, muss die Zeit nacharbeiten.“',
      options: [['Who comes too late must work after.', 'Deutscher Satzbau, englisch falsch.'], ['Being late is not allowed.', 'Sinn verändert: Es geht um das Nacharbeiten.'], ['Employees who arrive late have to make up the time later.', 'Sinn korrekt, natürliches Englisch.']], answer: 2 },
    { type: 'dgap', title: 'Ergänze die Umschreibungen, wenn dir das englische Wort fehlt.',
      q: 'A “Hausmeister” is {{0}} looks after a building. A “Stempeluhr” is {{1}} you use to record your working hours. A “Kantine” is {{2}} employees can have lunch.',
      options: ['a person who', 'something that', 'a place where', 'a thing who'],
      answers: [['a person who'], ['something that'], ['a place where']], hint: 'Person → who, Gegenstand → that, Ort → where.' }
  ],

  /* ---------- Baustein 4: Textsorte E-Mail */
  textsorte: [
    { type: 'order', q: 'Bring die Teile einer Info-E-Mail in die richtige Reihenfolge.',
      items: ['Dear Ms Dawson,', 'I am writing to inform you about the new opening hours of our canteen.', 'From Monday, the canteen will be open from 11.30 am to 2 pm.', 'If you have any further questions, please do not hesitate to contact me.', 'Kind regards,', 'Lena Wolf'],
      hint: 'Anrede – Anlass – Information – Schluss – Gruß – Name.' },
    { type: 'pick', q: 'Du kennst den Namen der Empfängerin nicht. Welche Anrede passt?',
      options: [['Hi there,', 'Zu locker für eine geschäftliche E-Mail.'], ['Dear Sir or Madam,', 'Standard, wenn der Name unbekannt ist.'], ['Dear Mr or Mrs,', 'Ohne Namen ist „Mr/Mrs“ falsch.']], answer: 1 },
    { type: 'pick', q: 'Welcher Gruß ist für eine geschäftliche E-Mail NICHT geeignet?',
      options: [['Kind regards,', 'Passt gut.'], ['Cheers, mate', 'Genau – das ist für Freunde, nicht für den Beruf.'], ['Best regards,', 'Passt gut.']], answer: 1 },
    { type: 'dgap', title: 'Setze die passenden Formulierungen ein.',
      q: '{{0}} to inform you about the opening hours of our canteen. {{1}}, it is open from Monday to Friday between 11.30 am and 2 pm. {{2}}, you can only pay with your staff ID card. {{3}} further questions, please contact me.',
      options: ['I am writing', 'I write', 'According to the notice', 'In addition', 'Moreover', 'If you have', 'When you have'],
      answers: [['I am writing'], ['According to the notice'], ['In addition', 'Moreover'], ['If you have']], hint: '„I am writing to …“ ist die feste Wendung für den Anlass.' },
    { type: 'pick', q: 'Welcher Satz passt in ein Infoblatt für Hotelgäste (keine E-Mail)?',
      options: [['I am writing to inform you that tickets are available at the machines.', 'Das ist eine E-Mail-Formel.'], ['Tickets are available from the machines at every station.', 'Sachlich und direkt – genau richtig für ein Infoblatt.'], ['Grab your tickets at the machines, guys!', 'Viel zu locker.']], answer: 1 }
  ],

  /* ---------- Baustein 5: Bewerten */
  rateSource: 'Liebe Mitarbeitende,\nwegen Bauarbeiten ist der Haupteingang vom 3. bis 14. Juni geschlossen. Bitte nutzen Sie in dieser Zeit den Eingang an der Rückseite des Gebäudes (Parkplatz B). Ihr Mitarbeiterausweis funktioniert dort wie gewohnt. Besucherinnen und Besucher melden sich bitte am Empfang im 1. Stock an. Wir bitten um Verständnis.\nIhre Hausverwaltung',
  rateTask: 'Informieren Sie Ihren englischsprachigen Kollegen Mr Patel per E-Mail über den Aushang.',
  rate: [
    { type: 'pick', q: 'Welche Mediation ist am besten?',
      options: [
        ['Dear Mr Patel, I would like to let you know that the main entrance will be closed from 3 to 14 June because of building work. During this time, please use the entrance at the back of the building next to car park B. Your staff ID card works there as usual. Visitors have to register at the reception on the first floor. Kind regards, Lena', 'Alle Informationen, eigene Worte, passende E-Mail-Form.'],
        ['Dear Mr Patel, dear employees, because of building works the main entrance is from 3 to 14 June closed. Please use in this time the entrance at the backside of the building (parking place B). We ask for understanding. Your house administration', 'Wort für Wort übersetzt, falscher Absender, und zwei Informationen fehlen (Ausweis, Besucher).'],
        ['Hi Mr Patel, there is some building work at the moment, so the entrance is a bit different. Just ask someone where to go. Cheers', 'Zu locker, und die wichtigsten Fakten (Daten, neuer Eingang) fehlen.']
      ], answer: 0 },
    { type: 'multi', q: 'Fehlerjagd: Was ist an der zweiten Fassung („dear employees, because of building works …“) problematisch? Tippe alle zutreffenden an.',
      options: [['Deutscher Satzbau, Wort für Wort übersetzt', true], ['Wichtige Informationen fehlen', true], ['Anrede und Absender passen nicht zur Situation', true], ['Zu viele Informationen', false], ['Das Datum ist falsch', false], ['Sie ist zu umgangssprachlich', false]],
      hint: 'Vergleiche Satz für Satz mit dem Aushang und mit der Situation (Du schreibst Mr Patel).', explain: 'Satzbau, fehlende Infos (Ausweis, Besucher) und die unpassende Rahmung. Datum und Ton sind in Ordnung.' }
  ],

  /* ---------- Mediationen */
  rubric: [
    ['purpose', 'Zweck und Anlass sind gleich am Anfang klar.'],
    ['content', 'Alle für den Zweck wichtigen Inhaltspunkte sind enthalten (siehe Inhaltsliste).'],
    ['select', 'Keine unwichtigen Details und keine Wiederholungen.'],
    ['correct', 'Zahlen, Daten und Namen stimmen.'],
    ['own', 'In eigenen Worten, keine Wort-für-Wort-Übersetzung.'],
    ['form', 'Textsortengerecht: Anrede, Anlass, Informationen, Schluss, Gruß.'],
    ['clear', 'Kurze, klare Sätze; kein deutsches Wort im Text.'],
    ['length', 'Angemessene Länge (Richtwert).']
  ],
  scenarios: [
    {
      id: 'm1', num: 1, mode: 'guided', title: 'Mehrweg für To-go', topic: 'Nachhaltigkeit · Gastronomie', range: [130, 200],
      situation: 'You work in the office of Bean & Leaf, a café chain with six cafés in Cologne. The company has just been bought by a British group, and the new operations manager, Ms Claire Dawson, does not speak German. She has heard that there are special rules for takeaway packaging in Germany and asks you for information. You find the following text in a German newsletter for restaurant owners.',
      task: 'Schreiben Sie Ms Dawson eine E-Mail auf Englisch, in der Sie ihr die wichtigsten Informationen aus dem Text zur Mehrwegpflicht vermitteln.',
      sourceTitle: 'Mehrweg statt Einweg: Was Gastronomen wissen müssen',
      source: 'Seit dem 1. Januar 2023 gilt in Deutschland die sogenannte Mehrwegangebotspflicht. Restaurants, Cafés, Imbisse und Lieferdienste, die Speisen oder Getränke zum Mitnehmen verkaufen, müssen ihrer Kundschaft seitdem neben der Einwegverpackung auch eine Mehrwegverpackung anbieten. Das gilt für Einwegbehälter aus Kunststoff und für alle Einweg-Getränkebecher.\n\nWichtig ist: Die Mehrweglösung darf nicht teurer sein als die Einwegverpackung. Ein Pfand ist allerdings erlaubt, zum Beispiel fünf Euro für eine Mehrwegschale, das die Kundschaft bei der Rückgabe zurückbekommt. Außerdem müssen die Betriebe gut sichtbar darauf hinweisen, dass es ein Mehrwegangebot gibt, etwa mit einem Schild an der Kasse.\n\nKleine Betriebe mit höchstens fünf Beschäftigten und einer Verkaufsfläche von maximal 80 Quadratmetern sind von der Pflicht ausgenommen. Sie müssen aber Speisen und Getränke auf Wunsch in mitgebrachte Behälter der Kundschaft füllen.\n\nZiel der Regel ist es, den Verpackungsmüll zu verringern. Einwegbecher und -schalen werden oft nur wenige Minuten benutzt und landen dann im Müll oder in der Umwelt.\n\nIn der Praxis wird das Angebot bisher allerdings wenig genutzt. Viele Gäste wissen nicht, dass es Mehrweg gibt, oder sie scheuen den Aufwand, die Behälter zurückzubringen. Erfolgreiche Betriebe setzen deshalb auf Pfandsysteme, die in vielen Geschäften der Stadt funktionieren, und schulen ihr Personal, die Gäste aktiv auf Mehrweg anzusprechen. Wer gegen die Regeln verstößt, muss mit einem Bußgeld rechnen. Ein Café in der Kölner Südstadt verkauft nach eigenen Angaben inzwischen jeden fünften Kaffee im Mehrwegbecher – vor allem an Stammgäste.',
      points: [
        ['Regel gilt seit 1. Januar 2023', '2023'],
        ['Betrifft Restaurants, Cafés, Imbisse, Lieferdienste mit Essen/Getränken zum Mitnehmen', 'takeaway|take-away|to go|restaurants?|caf[eé]s?|delivery'],
        ['Mehrweg-Alternative anbieten – für Kunststoffbehälter und alle Einwegbecher', 'reusable|re-usable|returnable'],
        ['Mehrweg darf nicht teurer sein; Pfand ist erlaubt', 'deposit|not (be )?more expensive|same price|cost more'],
        ['Gut sichtbarer Hinweis für die Kundschaft, z. B. Schild', 'sign|clearly|visibl|notice|inform (the )?customers'],
        ['Ausnahme: höchstens 5 Beschäftigte und 80 m² – diese müssen aber mitgebrachte Behälter füllen', '80|five employees|5 employees|small (businesses|caf[eé]s|shops)|own (cups|containers)'],
        ['Ziel: weniger Verpackungsmüll', 'waste|rubbish|litter'],
        ['Wird wenig genutzt → Tipp: Pfandsystem, Personal schulen; Bußgeld bei Verstößen', 'train|fine|rarely|not many|few (customers|guests)|hardly']
      ],
      plan: [
        ['open', 'Anrede und Anlass', 'Dear Ms Dawson, I am writing to …'],
        ['p1', 'Seit wann gilt die Regel, und für wen?', 'Since …, restaurants, cafés …'],
        ['p2', 'Was müssen die Betriebe anbieten?', ''],
        ['p3', 'Was gilt beim Preis und beim Pfand?', ''],
        ['p4', 'Wie müssen die Gäste informiert werden?', ''],
        ['p5', 'Welche Ausnahme gibt es?', ''],
        ['p6', 'Welches Ziel hat die Regel?', ''],
        ['p7', 'Wie läuft es in der Praxis, und was hilft?', ''],
        ['close', 'Schluss und Gruß', 'If you have any further questions, … Kind regards, …']
      ],
      model: 'Dear Ms Dawson,\n\nI am writing to give you some information about the German rules for takeaway packaging.\n\nSince 1 January 2023, restaurants, cafés and delivery services in Germany that sell food or drinks to go must offer a reusable alternative to single-use packaging. This applies to plastic food containers and to all disposable cups.\n\nThe reusable option must not be more expensive than the disposable one, but we may charge a deposit, which customers get back when they return the container. We also have to show clearly that reusable packaging is available, for example with a sign at the till.\n\nVery small businesses with no more than five employees and up to 80 square metres are exempt, but they must fill customers’ own containers.\n\nThe aim of the rule is to reduce packaging waste. However, few customers use the offer so far, so successful cafés use deposit systems and train their staff to recommend it. Businesses that break the rules can be fined.\n\nKind regards,\n[Your name]'
    },
    {
      id: 'm2', num: 2, mode: 'outline', title: 'Regeln fürs mobile Arbeiten', topic: 'Arbeitszeitmodelle · interne Kommunikation', range: [130, 200],
      situation: 'You work in the HR department of Lindner Medizintechnik, a medical technology company in Cologne. Next week, Mr Javier Ortega from the Spanish partner company will start working in the purchasing department. He speaks English but hardly any German. Your manager asks you to inform him about the new rules for mobile working described in the following internal memo.',
      task: 'Schreiben Sie Mr Ortega eine E-Mail auf Englisch, in der Sie ihm die für ihn wichtigen Informationen aus dem Rundschreiben vermitteln.',
      sourceTitle: 'Rundschreiben: Neue Regelung zum mobilen Arbeiten',
      source: 'Liebe Kolleginnen und Kollegen,\n\nwie viele von Ihnen in der Mitarbeiterbefragung des letzten Jahres gewünscht haben, gilt ab dem 1. März bei Lindner Medizintechnik eine neue Regelung zum mobilen Arbeiten. Nach der erfolgreichen Testphase im vergangenen Jahr dürfen alle Beschäftigten in der Verwaltung künftig bis zu zwei Tage pro Woche von zu Hause oder einem anderen Ort aus arbeiten. Für Beschäftigte in der Produktion und im Lager ist mobiles Arbeiten aus organisatorischen Gründen leider nicht möglich.\n\nDie Tage müssen mindestens eine Woche im Voraus mit der jeweiligen Teamleitung abgesprochen und im Teamkalender eingetragen werden. Dienstag ist für alle ein Präsenztag, da an diesem Tag die Teambesprechungen stattfinden. Die Kernarbeitszeit von 9 bis 15 Uhr gilt auch beim mobilen Arbeiten; in dieser Zeit müssen Sie telefonisch und per Chat erreichbar sein.\n\nFür das mobile Arbeiten erhalten alle berechtigten Beschäftigten einen Firmenlaptop und ein Headset. Private Geräte dürfen aus Datenschutzgründen nicht verwendet werden. Bitte achten Sie darauf, dass niemand Ihren Bildschirm sehen kann, wenn Sie zum Beispiel im Zug arbeiten, und sperren Sie Ihren Laptop, wenn Sie den Arbeitsplatz verlassen.\n\nZusätzlich zahlt das Unternehmen eine Pauschale von 30 Euro pro Monat für Internet- und Stromkosten. Sie wird automatisch mit dem Gehalt ausgezahlt.\n\nWir sind überzeugt, dass die neue Regelung die Vereinbarkeit von Beruf und Privatleben verbessert. Nach sechs Monaten werden wir alle Beschäftigten befragen und die Regeln bei Bedarf anpassen. Bei Fragen wenden Sie sich bitte an die Personalabteilung.\n\nIhre Geschäftsleitung',
      points: [
        ['Ab 1. März bis zu zwei Tage pro Woche mobil arbeiten (gilt für ihn, da Verwaltung)', 'two days|2 days|march'],
        ['Mindestens eine Woche vorher mit der Teamleitung absprechen und im Teamkalender eintragen', 'in advance|team leader|calendar'],
        ['Dienstag ist Präsenztag wegen der Teambesprechungen', 'tuesday'],
        ['Kernarbeitszeit 9–15 Uhr, dann per Telefon und Chat erreichbar', 'core|available|reachable|9 ?(am|a\\.m\\.)'],
        ['Firmenlaptop und Headset; keine privaten Geräte (Datenschutz)', 'laptop|headset|private|data protection'],
        ['Bildschirm vor Blicken schützen, Laptop sperren', 'lock|screen'],
        ['30 Euro im Monat für Internet/Strom, automatisch mit dem Gehalt', '30|allowance|internet|electricity'],
        ['Befragung nach sechs Monaten; bei Fragen: Personalabteilung', 'six months|6 months|survey|feedback|hr|human resources']
      ],
      model: 'Dear Mr Ortega,\n\nWelcome to Lindner Medizintechnik! I am writing to inform you about our new rules for mobile working, which also apply to you.\n\nFrom 1 March, you can work from home or another place on up to two days a week. Please agree on these days with your team leader at least one week in advance and enter them in the team calendar. Tuesday is an office day for everyone because the team meetings take place then.\n\nOur core hours from 9 am to 3 pm also apply when you work remotely, so you must be available by phone and chat during this time.\n\nYou will receive a company laptop and a headset. For data protection reasons, you must not use private devices. Please make sure that nobody can see your screen, and lock your laptop when you leave it.\n\nThe company also pays 30 euros a month for internet and electricity together with your salary. After six months, all employees will be asked for feedback.\n\nIf you have any questions, please contact the HR department.\n\nBest regards,\n[Your name]'
    },
    {
      id: 'm3', num: 3, mode: 'sim', title: 'Mehrweg-Versandbox', topic: 'E-Commerce · Logistik · Nachhaltigkeit', range: [140, 220], minutes: 30,
      situation: 'You work for BoxLoop, a start-up in Cologne. A British online retailer, Greenway Home Ltd, is interested in your company’s system. Your boss, Mira Albers, asks you to write an email to their purchasing manager, Mr Tom Reed, with the most important information from your German press release. He is especially interested in how the system works, the results of the pilot project and the costs.',
      task: 'Schreiben Sie Mr Reed eine E-Mail auf Englisch, in der Sie ihm die für ihn wichtigen Informationen aus der Pressemitteilung vermitteln.',
      sourceTitle: 'Pressemitteilung: Mehrwegversand statt Kartonberge',
      source: 'Köln, 2. Dezember – Das Kölner Start-up BoxLoop bietet ab Januar Onlinehändlern in ganz Deutschland eine Alternative zum Versandkarton an: robuste Mehrwegboxen aus recyceltem Kunststoff, die bis zu 50-mal verwendet werden können. Nach einem einjährigen Pilotprojekt mit zwölf Kölner Onlineshops will das Unternehmen nun wachsen. BoxLoop wurde 2023 von zwei Kölner Studentinnen gegründet und beschäftigt inzwischen 14 Mitarbeitende.\n\nSo funktioniert das System: Der Händler verschickt seine Ware in einer BoxLoop-Box. Nach dem Auspacken faltet die Kundin oder der Kunde die Box flach zusammen und wirft sie in einen gewöhnlichen Briefkasten. Das Porto ist bereits bezahlt. BoxLoop reinigt die Boxen und gibt sie an die Händler zurück. Für die Kundschaft entstehen keine zusätzlichen Kosten.\n\nIm Pilotprojekt wurden rund 40.000 Sendungen in Mehrwegboxen verschickt. Nach Angaben des Unternehmens kamen 94 Prozent der Boxen zurück. Gleichzeitig sparten die beteiligten Shops rund 18 Tonnen Kartonage ein. In einer Umfrage gaben vier von fünf Kundinnen und Kunden an, dass sie wieder in einer Mehrwegbox bestellen würden.\n\nFür Händler kostet eine Box pro Versand etwa 1,90 Euro und ist damit derzeit noch etwas teurer als ein Karton. „Wir rechnen damit, dass der Preis mit steigender Menge sinkt“, sagt Gründerin Mira Albers. Ein Problem sind bisher große und schwere Waren wie Möbel, für die es noch keine passende Box gibt.\n\nBoxLoop sucht nun Partner im Ausland, zunächst in den Niederlanden und Großbritannien. Interessierte Händler können sich ab sofort auf der Website des Unternehmens registrieren.',
      points: [
        ['Ab Januar deutschlandweit: Mehrwegboxen aus recyceltem Kunststoff, bis zu 50-mal nutzbar', '50|recycled|reusable'],
        ['Pilotprojekt: ein Jahr mit zwölf Kölner Shops', 'pilot|twelve|12'],
        ['Ablauf: Box flach falten, in einen normalen Briefkasten werfen, Porto bezahlt', 'fold|post ?box|letter ?box|mailbox|postage'],
        ['BoxLoop reinigt die Boxen und gibt sie zurück; für Kundschaft kostenlos', 'clean|no (extra |additional )?cost|free'],
        ['Ergebnisse: ca. 40.000 Sendungen, 94 % der Boxen zurück', '40[,.]?000|94'],
        ['18 Tonnen Karton gespart; vier von fünf würden wieder so bestellen', '18|four out of five|4 out of 5|80 ?%|80 per ?cent'],
        ['Kosten: ca. 1,90 € pro Versand, etwas teurer als Karton, Preis soll sinken', '1[.,]90|price|cost'],
        ['Noch keine Box für große/schwere Waren; Partner in NL und UK gesucht, Registrierung auf der Website', 'furniture|large|heavy|netherlands|website|register']
      ],
      model: 'Dear Mr Reed,\n\nThank you for your interest in BoxLoop. Here is the most important information about our system.\n\nFrom January, we will offer reusable shipping boxes to online retailers all over Germany. The boxes are made of recycled plastic and can be used up to 50 times. Before that, we tested the system for one year with twelve online shops in Cologne.\n\nThe system is simple: you send your goods in a BoxLoop box. After unpacking, the customer folds the box and drops it into a normal postbox, as the postage is already paid. We clean the boxes and return them to you. There are no extra costs for your customers.\n\nIn the pilot project, about 40,000 parcels were sent, and 94 per cent of the boxes came back. The shops saved around 18 tonnes of cardboard, and four out of five customers would order in a reusable box again.\n\nAt the moment, one box costs about 1.90 euros per shipment, which is a little more than a cardboard box, but we expect the price to fall. Unfortunately, there is no box for large or heavy goods such as furniture yet.\n\nWe are now looking for partners in the Netherlands and the UK, and you can register on our website.\n\nKind regards,\n[Your name]'
    }
  ],

  faq: [
    ['Wie lang soll meine Mediation sein?', 'Deutlich kürzer als der Ausgangstext. Hier gilt als Richtwert etwa 130–200 Wörter. Entscheidend ist, dass alle für den Zweck wichtigen Informationen drin sind – nicht die Länge.'],
    ['Muss ich alles aus dem Text übernehmen?', 'Nein. Nur das, was Empfänger und Zweck brauchen. Was nicht zur Frage passt, Wiederholungen und Hintergrund lässt du weg.'],
    ['Darf ich deutsche Wörter stehen lassen?', 'Namen von Firmen, Orten und Personen ja. Begriffe erklärst du auf Englisch, z. B. Betriebsrat = works council (the employees’ representatives).'],
    ['Wie schreibe ich Zahlen und Daten?', 'Englisch: Dezimalpunkt und Tausenderkomma (1.90 euros, 40,000), Datum als 1 January 2023 oder 1 March. Uhrzeiten: 9 am, 3 pm.'],
    ['Darf ich die Reihenfolge ändern?', 'Ja, wenn es für den Empfänger logischer ist – zum Beispiel das, wonach er gefragt hat, zuerst.'],
    ['Was mache ich, wenn mir ein Wort fehlt?', 'Wörterbuch – und prüfen, ob die Bedeutung zum Zusammenhang passt. Oder umschreiben: a person who …, a place where …, something that …'],
    ['Wie fange ich die E-Mail an?', 'Anrede (Dear Ms …,), dann der Anlass in einem Satz: I am writing to inform you about … / Thank you for your interest in … Danach direkt die Informationen.'],
    ['Wie prüft die Seite meinen Text?', 'Der Text-Check prüft Länge, Anrede, Anlass, Gruß, Satzlänge und deutsche Wörter. Das Inhalts-Radar sucht nach Schlüsselwörtern zu jedem Inhaltspunkt – ein Hinweis, keine Garantie. Ob der Inhalt stimmt, prüfst du selbst mit der Inhaltsliste und der Musterlösung.'],
    ['Wie übe ich weiter?', 'Im KI-Training bekommst du einen Prompt, mit dem deine KI neue deutsche Ausgangstexte mit Situation erstellt und deine Mediation danach bewertet.']
  ],

  aiThemes: [
    'Rules for working hours or holidays', 'Company canteen or health offers', 'Apprenticeship and the dual system', 'Sustainability at work',
    'New delivery or return conditions', 'Product launch', 'Trade fair information', 'Customer complaint procedure', 'Data protection rules at work',
    'Public transport tickets for employees', 'Recycling and waste rules', 'Online shopping and returns', 'Social media guidelines for staff', 'Working abroad in the EU'
  ]
};
