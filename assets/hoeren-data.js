/* Inhalte Hörverstehen. Alle Aufgaben sind eigens formuliert; Reihenfolge der Fragen = Reihenfolge im Hörtext. */
window.HOEREN = {

  credit: 'Audio und Transcript: British Council – LearnEnglish (learnenglish.britishcouncil.org)',

  tips: [
    { ico: '👀', t: 'Vor dem Hören', d: 'Lies zuerst die Aufgabenstellung, dann jede Frage in Ruhe. Verstehe, was gefragt ist (Zahl? Grund? Person?). Die Fragen sind in der Reihenfolge des Hörtextes angeordnet – sie sind dein roter Faden.' },
    { ico: '🔑', t: 'Schlüsselwörter', d: 'Markiere in den Fragen die Wörter, die du im Text erwartest. Oft hörst du genau diese Wörter (oder ihre Verwandten) kurz vor der Antwort.' },
    { ico: '📝', t: 'Notizen statt Sätze', d: 'Beim ersten Hören nur Stichworte, Zahlen, Namen. Wer zu viel schreibt, verpasst den Anschluss. Notizen darfst du auf Englisch machen – das ist oft schneller.' },
    { ico: '🧘', t: 'Ruhe bewahren', d: 'Beim ersten Mal verstehst du fast nie alles. Mit jedem Durchgang gewöhnst du dich an Tempo und Stimme. Eine Lücke ist kein Drama: Notiere, was du verstanden hast, und ergänze später.' },
    { ico: '⏸️', t: 'Pausen nutzen', d: 'Zwischen den Durchgängen ergänzt du deine Notizen und prüfst, welche Fragen noch offen sind. Beim letzten Hören konzentrierst du dich nur noch auf die Lücken.' },
    { ico: '🇩🇪', t: 'Antworten formulieren', d: 'Danach formulierst du aus den Notizen vollständige, verständliche Antworten. Nenne alle verlangten Einzelheiten: Zahlen, Gründe, Personen. Eine Antwort ist erst gut, wenn jemand ohne den Hörtext sie versteht.' }
  ],

  shorthand: [
    ['↑ / ↓', 'steigt / sinkt (increase / decrease)'],
    ['→', 'führt zu / daraus folgt (leads to)'],
    ['=  /  ≠', 'ist gleich / ist anders'],
    ['+  /  –', 'mit, plus / ohne, minus (also: w/ und w/o)'],
    ['@', 'bei, an (Ort/Zeit)'],
    ['approx.', 'ungefähr'],
    ['mio / bn / k', 'Million / Milliarde / tausend'],
    ['1st, 2nd', 'erstens, zweitens (Reihenfolge festhalten)'],
    ['?', 'Stelle nicht verstanden – später ergänzen']
  ],

  judge: [
    { s: 'Ich lese die Fragen vor dem Hören genau durch.', good: true, why: 'Genau. So weißt du, worauf du achten musst, und erkennst Schlüsselwörter schneller.' },
    { s: 'Beim ersten Hören schreibe ich alles mit, was ich verstehe.', good: false, why: 'Das ist eine Falle: Du verpasst den Anschluss. Beim ersten Durchgang reichen Stichworte und Zahlen.' },
    { s: 'Wenn mir eine Stelle unklar ist, notiere ich trotzdem, was ich verstanden habe.', good: true, why: 'Richtig. Solche Teilnotizen helfen dir später, die Antwort aus dem Zusammenhang zu erschließen.' },
    { s: 'Ich bleibe an einem unbekannten Wort hängen, bis ich es verstanden habe.', good: false, why: 'Der Text läuft weiter. Übergehe das Wort und achte auf die Schlüsselwörter drumherum.' },
    { s: 'Ich nutze die Pausen zwischen den Durchgängen, um meine Notizen zu ergänzen.', good: true, why: 'Genau dafür sind die Pausen da.' },
    { s: 'Die Fragen folgen dem Text. Ich verliere sie beim Hören nicht aus den Augen.', good: true, why: 'Ja. Du weißt immer, welche Frage als Nächstes dran ist.' },
    { s: 'Wenn ich unsicher bin, lasse ich die Antwort einfach leer.', good: false, why: 'Besser: aufschreiben, was du verstanden hast. Leere Antworten bringen sicher keine Punkte.' },
    { s: 'Ich lese die Aufgabenstellung genau, um zu wissen, in welcher Sprache ich antworten soll.', good: true, why: 'Richtig. Das steht in der Aufgabe – nicht raten.' }
  ],

  warmups: [
    {
      title: 'Warm-up 1 · Wer, was, wann?',
      text: '“Good morning, this is Maria Keller from Greenfield Office Supplies. I’m calling because the 200 printers we ordered on 3 May still haven’t arrived. Could you call me back before 5 p.m. today?”',
      task: 'Du notierst dir das Gespräch für deinen Chef. Tippe die Stellen an, die du dir wirklich aufschreiben würdest (Namen, Zahlen, Problem, Bitte).',
      chips: [
        ['Maria Keller', 1], ['Good morning', 0], ['Greenfield Office Supplies', 1], ['I’m calling because', 0],
        ['200 printers', 1], ['3 May', 1], ['still haven’t arrived', 1], ['Could you', 0], ['before 5 p.m.', 1]
      ]
    },
    {
      title: 'Warm-up 2 · Zahlen und Trends',
      text: '“Our online sales went up by 12 per cent to 3.4 million euros last quarter, but costs also rose by 8 per cent. As a result, profit stayed almost the same.”',
      task: 'Was gehört in deine Notizen? Achte auf Zahlen, Richtung (steigt/sinkt) und das Ergebnis.',
      chips: [
        ['online sales', 1], ['went up', 1], ['12 per cent', 1], ['3.4 million euros', 1], ['last quarter', 1],
        ['but', 0], ['costs rose by 8 per cent', 1], ['As a result', 0], ['profit almost the same', 1], ['Our', 0]
      ]
    },
    {
      title: 'Warm-up 3 · Gründe und Folgen',
      text: '“We have decided to move the launch to September because the packaging supplier is late. Although this is annoying, it gives the team more time to test the product.”',
      task: 'Hier zählen Entscheidung, Grund und Folge. Was notierst du?',
      chips: [
        ['move launch to September', 1], ['We have decided', 0], ['packaging supplier is late', 1], ['because', 0],
        ['Although this is annoying', 0], ['more time to test', 1], ['the team', 0]
      ]
    }
  ],

  faq: [
    ['Was mache ich, wenn ich beim ersten Hören fast nichts verstehe?', 'Ruhig bleiben. Das geht fast allen so. Notiere Schlüsselwörter, Zahlen und Namen, die du erkannt hast. Beim zweiten und dritten Hören gewöhnst du dich an Stimme und Tempo, und die Lücken schließen sich oft.'],
    ['Auf welcher Sprache werden Fragen gestellt und beantwortet?', 'In deiner Abschlussprüfung auf Deutsch. Lies trotzdem immer die Aufgabenstellung genau: Dort steht, was von dir verlangt wird. Deine Notizen darfst du auf Englisch machen.'],
    ['Wie oft wird der Hörtext gespielt?', 'Je nach Vorgabe zwei- bis dreimal. Bei den Prüfungsaufgaben hier gilt: maximal drei Durchgänge, ohne vor- und zurückspulen.'],
    ['Wie ausführlich muss ich antworten?', 'So, dass jemand, der den Hörtext nicht kennt, deine Antwort versteht. Nenne alle verlangten Einzelheiten (Zahlen, Gründe, Personen, Reihenfolge). Ein einzelnes Stichwort reicht bei „Warum…?“-Fragen selten. Gute Antworten bestehen aus einem oder zwei kurzen, vollständigen Sätzen.'],
    ['Was mache ich mit unbekannten Wörtern?', 'Lass sie los und achte auf das, was du verstehst. Meist erklärt der Zusammenhang das Wort. Prüfe nach dem Hören, ob dein Verständnis zur Frage passt.'],
    ['Darf ich Notizen machen? In welcher Sprache?', 'Ja. Notizen sind erlaubt und sinnvoll, und Englisch ist oft schneller. Nutze Kürzel, Pfeile und Ziffern.'],
    ['Wie schreibe ich Zahlen und Namen auf?', 'Zahlen als Ziffern notieren und mit Einheit (%, Mio., US-$). Bei Namen reicht die Schreibweise nach Gehör, solange man sie erkennt.'],
    ['Warum sind die Fragen in der Reihenfolge des Textes?', 'Das gibt dir Struktur. Wenn du bei Frage 3 bist und die Frage 2 verpasst hast, geh nicht zurück, sondern höre auf Frage 3 und ergänze später.'],
    ['Wie übe ich weiter, wenn ich alle Audios durch habe?', 'Im Bereich „KI-Training“ bekommst du einen fertigen Prompt für deine eigene KI. Damit erstellst du neue Hörtexte und Fragen. Wichtig: Beantworte die Fragen erst selbst, dann lass dich korrigieren.'],
    ['Wie oft sollte ich ein Audio üben?', 'Lieber mehrere kürzere Einheiten über die Woche als alles auf einmal. Wiederhole Audios, bei denen du weniger als 75 % der Punkte hattest, nach ein paar Tagen noch einmal.']
  ],

  aiThemes: [
    'Careers and job profiles', 'Apprenticeship and the dual system', 'Equal pay and gender equality', 'Working abroad in the EU',
    'Skilled worker shortage', 'Job interview', 'Intercultural communication', 'Work-life balance and stress',
    'Remote and hybrid work', 'Four-day week and flexible hours', 'Diversity and inclusion at work', 'Company presentation',
    'Green office and sustainability', 'AI and automation at work', 'Marketing and social media', 'E-commerce and returns',
    'Product launch and USP', 'Logistics and delivery', 'Fair trade and greenwashing', 'Customer service'
  ],

  audios: [
    /* ------------------------------------------------------------ AUDIO 1 */
    {
      id: 'a1', num: 1, level: 'B1', file: 'audio/h1-customer-call.mp3', length: '2:26',
      title: 'Customer call: payment terms', topic: 'Kundenservice · Zahlungsbedingungen',
      flow: ['vocab', 'en', 'de', 'tr'],
      frameDe: 'Sie arbeiten in der Debitorenbuchhaltung eines Großhandelsunternehmens. Sie hören einen Mitschnitt eines Telefonats zwischen Ihrer Kollegin und einer Kundin. Ihre Abteilungsleitung braucht die wichtigsten Informationen für die Kundenakte.',
      frameEn: 'You work in the accounts department of a wholesaler. You are listening to a recording of a phone call between your colleague and a customer. Your manager needs the key information for the customer file.',
      vocab: [
        ['payment terms', 'Zahlungsbedingungen'], ['invoice', 'Rechnung'], ['cash flow', 'Liquidität / Zahlungsmittelfluss'],
        ['extension', 'Verlängerung'], ['to make an exception', 'eine Ausnahme machen'], ['regulations', 'Vorschriften'],
        ['delivery confirmation', 'Liefer­bestätigung'], ['to pay on delivery', 'bei Lieferung bezahlen']
      ],
      en: [
        { type: 'mc', q: 'At the beginning, what does Junko think the call could be about?',
          options: ['A problem with the delivery', 'A new price list', 'A holiday request', 'A change of address'], answer: 0,
          hint: 'Listen to her first question after Andrea says which order she is calling about.', explain: 'Junko asks whether everything arrived OK and mentions the delivery confirmation.' },
        { type: 'mc', q: 'What is Andrea really calling about?',
          options: ['A damaged product', 'The invoice and the payment terms', 'A cancelled order', 'A new colleague'], answer: 1,
          hint: 'Andrea says the order is fine. What does she mention next?', explain: 'Andrea needs a favour concerning the invoice and the payment terms.' },
        { type: 'gap', q: 'Usually the payment term is {{0}} days. Andrea’s company has {{1}} problems, so she asks for {{2}} days.',
          fields: [['30', 'thirty'], ['cashflow', 'cashflowproblems'], ['60', 'sixty']], hint: 'Two numbers and one money-related problem. Listen to the whole sentence in which she explains her request.' },
        { type: 'mc', q: 'How does Junko react at first?',
          options: ['She agrees at once.', 'She refuses and ends the call.', 'She is not sure because of company rules and her own cash flow.', 'She asks her manager to call back tomorrow.'], answer: 2,
          hint: 'Listen to the words “I’m not sure” and what she says after them.', explain: 'She mentions regulations and her own cash flow.' },
        { type: 'open', minWords: 8, q: 'Andrea tries to convince Junko. What does she offer or promise? Name two things.',
          sample: 'She promises that it will not become normal practice, and she wants to place another order of the same size for an important customer who pays on delivery.',
          points: ['It will not become the norm / only this time', 'A new order of the same size (for an important customer who pays on delivery)'] },
        { type: 'mc', q: 'What does Junko decide?',
          options: ['She makes an exception this time.', 'She wants a written request first.', 'She offers 45 days instead.', 'She declines but thanks Andrea.'], answer: 0,
          hint: 'Listen after “Hold on, Andrea. Let me see what I can do.”', explain: 'Junko says they can make an exception this time.' },
        { type: 'select', q: 'Who will send which email?',
          rows: [['Junko will send…', ['the confirmation of the longer payment term', 'the new order'], 0], ['Andrea will send…', ['the confirmation of the longer payment term', 'the new order'], 1]],
          hint: 'Andrea asks for a confirmation. Then she says what she will email herself.' }
      ],
      de: {
        simulation: false,
        qs: [
          { q: 'Was ist mit der letzten Bestellung, und weshalb ruft Andrea tatsächlich an?', minWords: 8,
            model: 'Die letzte Bestellung ist problemlos angekommen (die Lieferbestätigung liegt Junko vor). Andrea ruft wegen der Rechnung beziehungsweise der Zahlungsbedingungen an.',
            points: [['Lieferung ist angekommen / in Ordnung', 1], ['Anlass: Rechnung bzw. Zahlungsbedingungen', 1]] },
          { q: 'Welche Bitte äußert Andrea, und wie begründet sie sie?', minWords: 10,
            model: 'Andrea bittet um eine Verlängerung des Zahlungsziels von den üblichen 30 auf 60 Tage, weil ihre Firma Liquiditätsprobleme (Cash-Flow-Probleme) hat.',
            points: [['Verlängerung des Zahlungsziels', 1], ['von 30 auf 60 Tage', 1], ['Grund: Liquiditäts-/Cash-Flow-Probleme', 1]] },
          { q: 'Wie reagiert Junko zunächst, und welche Gründe nennt sie?', minWords: 10,
            model: 'Junko ist unsicher, ob sie zustimmen kann. Sie verweist auf interne Vorschriften und darauf, dass sie ihren eigenen Cash Flow im Blick behalten muss.',
            points: [['Junko ist unsicher / zögert', 1], ['Grund: interne Vorschriften', 1], ['Grund: eigener Cash Flow', 1]] },
          { q: 'Mit welchen Argumenten versucht Andrea, Junko zu überzeugen?', minWords: 12,
            model: 'Andrea verspricht, dass das nicht zur Regel wird. Außerdem will sie eine neue Bestellung in gleicher Größe aufgeben, und zwar für einen wichtigen Kunden, der bei Lieferung zahlt.',
            points: [['wird nicht zur Regel / nur diesmal', 1], ['neue Bestellung in gleicher Größe', 1], ['wichtiger Kunde zahlt bei Lieferung', 1]] },
          { q: 'Wie entscheidet Junko, und wie begründet sie das?', minWords: 10,
            model: 'Junko macht dieses Mal eine Ausnahme. Mit der Lieferung der neuen Bestellung ist Andreas Zahlungsproblem gelöst, und sie betont, dass die Geschäftsbeziehung für beide Seiten wichtig ist.',
            points: [['Ausnahme / Zustimmung', 1], ['Problem ist nach Lieferung der neuen Bestellung gelöst, bzw. gute Geschäftsbeziehung', 1]] },
          { q: 'Welche weiteren Schritte werden vereinbart?', minWords: 8,
            model: 'Junko schickt Andrea eine E-Mail, die die verlängerte Zahlungsfrist bestätigt. Andrea schickt die neue Bestellung ebenfalls per E-Mail.',
            points: [['Junko: E-Mail-Bestätigung der Fristverlängerung', 1], ['Andrea: neue Bestellung per E-Mail', 1]] }
        ]
      },
      transcript: [
        'Junko: Hello, Junko Mori speaking. How can I help you?',
        'Andrea: Hi, Junko, it\'s Andrea here from Red Band. I\'m calling about our latest order.',
        'Junko: Everything arrived OK, right? We got the delivery confirmation at our end.',
        'Andrea: Yes, everything\'s fine with the order. I\'m calling about the invoice and the payment terms. I need a favour.',
        'Junko: A favour? What do you need?',
        'Andrea: This is a little, er ... difficult, but I need an extension on the payment terms. I know they\'re usually 30 days, but we\'re having some cash flow problems. You\'d really be helping us out if you could extend it to 60 days.',
        'Junko: I\'m not sure if I can do that, Andrea. We\'ve got regulations at our end, and also have to manage our own cash flow.',
        'Andrea: I promise this won\'t become the norm, Junko. Actually, I also want to place another new order. The same size order as last time. It\'s for an important customer and they pay on delivery.',
        'Junko: I see. So your cash flow problem will be solved after this new order is delivered.',
        'Andrea: Exactly.',
        'Junko: That sounds good. Hold on, Andrea. Let me see what I can do. Yes, I think we can make an exception this time.',
        'Andrea: That\'s great, Junko. I appreciate your help.',
        'Junko: And we appreciate your business, Andrea. It works both ways.',
        'Andrea: Thanks again, Junko. Can you send me a quick email confirmation of the payment terms extension?',
        'Junko: Sure, no problem. We\'re happy to help you.',
        'Andrea: Great. And I\'ll email you the new order.',
        'Junko: Thanks. I\'ll keep an eye out for it. Talk to you soon.',
        'Andrea: You too. Goodbye.'
      ]
    },

    /* ------------------------------------------------------------ AUDIO 2 */
    {
      id: 'a2', num: 2, level: 'B2', file: 'audio/h2-design-presentation.mp3', length: '3:03',
      title: 'Presentation: a new bottle design', topic: 'Produkteinführung · Marketing',
      flow: ['vocab', 'en', 'de', 'tr'],
      frameDe: 'Sie arbeiten in der Marketingabteilung eines Kosmetikherstellers. In einem Meeting wird das neue Flaschendesign eines Produkts vorgestellt. Ihre Chefin bittet Sie, die wichtigsten Punkte für die Kolleginnen und Kollegen im Vertrieb festzuhalten.',
      frameEn: 'You work in the marketing department of a cosmetics company. At a meeting, a new bottle design is presented. Your manager asks you to note the key points for the sales team.',
      vocab: [
        ['target market', 'Zielgruppe / Zielmarkt'], ['market research', 'Marktforschung'], ['to unveil', 'enthüllen, vorstellen'],
        ['flask', 'Trinkflasche (Thermoflasche)'], ['ergonomic', 'ergonomisch'], ['imitation', 'Nachbildung, nachgeahmt'],
        ['timeline', 'Zeitplan'], ['launch', 'Markteinführung']
      ],
      en: [
        { type: 'mc', q: 'What has the company done to its “Adventure” shampoo?',
          options: ['Stopped selling it', 'Made it more modern and given it a new name', 'Lowered the price', 'Only changed the label colour'], answer: 1,
          hint: 'Listen to the first minute: two changes are mentioned.', explain: 'The shampoo was redeveloped and renamed “Adventure Tech”.' },
        { type: 'gap', q: 'The target market: men between {{0}} and {{1}} who like being {{2}} and who like technical {{3}}.',
          fields: [['18'], ['40'], ['outdoors', 'outdoor', 'outside'], ['gadgets', 'gadget', 'devices']], hint: 'Two numbers, then two interests. The speaker gives examples such as smartwatches and drones.' },
        { type: 'mc', q: 'What does the new bottle look like?',
          options: ['A glass perfume bottle', 'A black metal drinking flask with digital features', 'A small smartwatch', 'A white plastic tube'], answer: 1,
          hint: 'The speaker says it is “designed to look like…”.', explain: 'It looks like a black metal flask with imitation digital displays.' },
        { type: 'order', q: 'Put the three points of the presentation in the order the speaker announces them.',
          items: ['key features', 'sizing', 'timeline for production'],
          hint: 'The speaker names all three before starting with the first one.' },
        { type: 'open', minWords: 8, q: 'Name two advantages of the ergonomic design.',
          sample: 'The bottle fits smoothly into the hand, and it can be opened and squeezed easily with one hand.',
          points: ['Fits smoothly into the hand', 'Can be opened and squeezed with one hand'] },
        { type: 'mc', q: 'Why does the bottle have imitation digital displays?',
          options: ['To show the time', 'To remind users of devices like smartwatches', 'To save printing costs', 'To make the bottle lighter'], answer: 1,
          hint: 'Listen for “designed to remind the user of…”.', explain: 'The displays remind users of other tech devices, such as smartwatches or smart displays.' },
        { type: 'mc', q: 'What has changed about the sizes?',
          options: ['Only the travel size will be sold.', 'Both sizes are ready now, not one after the other.', 'The regular size has been cancelled.', 'The travel size will be sold from next year.'], answer: 1,
          hint: 'The speaker first mentions an earlier plan, then “but”.', explain: 'They planned to start with one size, but both are ready now.' },
        { type: 'gap', q: 'The marketing campaign starts {{0}}, and the product launches {{1}}.',
          fields: [['nextmonth', 'inonemonth', 'inamonth'], ['intwomonths', 'twomonths', '2months', 'in2months']], hint: 'Two time expressions. Both are in the last part, before the summary.' }
      ],
      de: {
        simulation: false,
        qs: [
          { q: 'Welches Produkt wird vorgestellt, und was wurde an der bisherigen Version verändert?', minWords: 10,
            model: 'Vorgestellt wird das Shampoo „Adventure“, das überarbeitet wurde, damit es moderner und ansprechender wirkt. Es heißt jetzt „Adventure Tech“. Im Meeting geht es um die neue Flasche.',
            points: [['Shampoo „Adventure“ moderner/ansprechender gemacht', 1], ['umbenannt in „Adventure Tech“', 1], ['Thema: neues Flaschendesign', 1]] },
          { q: 'Welche Zielgruppe hat die Marktforschung ergeben?', minWords: 10,
            model: 'Die Zielgruppe sind Männer zwischen 18 und 40 Jahren, die gerne draußen unterwegs sind und sich für technische Gadgets wie Smartwatches oder Drohnen interessieren.',
            points: [['Männer', 1], ['18 bis 40 Jahre', 1], ['outdoor- und technikaffin (z. B. Smartwatches, Drohnen)', 1]] },
          { q: 'Wie sieht die neue Flasche aus, und welchen Zweck haben die aufgedruckten digitalen Elemente?', minWords: 12,
            model: 'Die Flasche sieht aus wie eine schwarze Metall-Trinkflasche, auf die digitale Elemente aufgedruckt sind. Diese nachgebildeten Displays sollen an Techniksachen wie Smartwatches oder Smart-Home-Displays erinnern.',
            points: [['schwarze Metall-Trinkflasche', 1], ['digitale Elemente aufgedruckt', 1], ['erinnern an Tech-Geräte (Smartwatch, Smart Displays)', 1]] },
          { q: 'Welche Vorteile bietet die ergonomische Gestaltung?', minWords: 8,
            model: 'Die Flasche liegt gut in der Hand und lässt sich mit nur einer Hand öffnen und zusammendrücken.',
            points: [['liegt gut in der Hand', 1], ['mit einer Hand zu öffnen und zu drücken', 1]] },
          { q: 'Welche Größen gibt es, und was war ursprünglich geplant?', minWords: 12,
            model: 'Es gibt eine normale Größe und eine kleine Reisegröße, beide im gleichen Design. Ursprünglich sollte erst eine Größe starten und die Reisegröße einige Monate später folgen, aber beide sind jetzt schon fertig.',
            points: [['zwei Größen: normal und Reisegröße', 1], ['gleiches Design', 1], ['ursprünglich nacheinander geplant, jetzt beide fertig', 1]] },
          { q: 'Wie sieht der Zeitplan aus?', minWords: 8,
            model: 'Die Marketingkampagne beginnt im nächsten Monat, und die Markteinführung findet in zwei Monaten statt.',
            points: [['Kampagne startet nächsten Monat', 1], ['Markteinführung in zwei Monaten', 1]] }
        ]
      },
      transcript: [
        'Hi, everyone. Thanks for coming to this short presentation on our new product design. As you know, we\'ve already redeveloped our \'Adventure\' shampoo to make it more modern and appealing. And we\'ve renamed it \'Adventure Tech\'. Our market research established the target market as men in the 18–40 age range who like to be outdoors and also like technical gadgets, such as smartwatches, drones and things like that. We needed to create a bottle which appeals to that market.',
        'So, today, I\'m happy to unveil our new bottle design. As you can see, it\'s designed to look like a black metal drinking flask, with some digital features printed on it.',
        'I\'d like to talk you through the following three points: the key features, sizing and our timeline for production.',
        'Firstly, you\'ll notice it has an ergonomic design. That means it fits smoothly into your hand and can be easily opened and squeezed using one hand. And, it looks like a flask you might use when hiking outdoors. The imitation digital displays are designed to remind the user of other tech devices they may have, such as a smartwatch or smart displays in their home.',
        'I\'d now like to tell you about the sizes. It comes in two sizes: the regular size and a small travel size. The travel size is the same type of design – a flask, also with imitation digital displays on the bottle. We were thinking of starting with one and following with the travel-size in a few months, but we\'ve worked hard and both are ready now.',
        'Finally, I\'m going to talk to you about our timeline for production. You\'ve probably heard that we\'re launching in two months. In preparation for that, we\'re starting the marketing campaign next month. You can see the complete overview of all phases in this Gantt chart.',
        'In summary, the bottle\'s been designed for men who like adventure and technology, and it comes in two sizes. The marketing campaign is starting next month and we\'re launching the product in two months.',
        'OK. So, any questions? Feel free to also email me for further information in case we run out of time.'
      ]
    },

    /* ------------------------------------------------------------ AUDIO 3 */
    {
      id: 'a3', num: 3, level: 'B2', file: 'audio/h3-business-news.mp3', length: '2:55',
      title: 'Business news', topic: 'Wirtschaftsnachrichten · Zahlen & Trends',
      simulationNote: 'Hier läuft die Reihenfolge andersherum: Du startest direkt mit dem Prüfungsformat (Fragen und Antworten auf Deutsch, ohne Vorentlastung) und vertiefst danach mit den englischen Aufgaben und dem Wortschatz.',
      flow: ['de', 'en', 'vocab', 'tr'],
      frameDe: 'Sie arbeiten als Assistent bzw. Assistentin der Geschäftsleitung eines Handelsunternehmens. Beim morgendlichen Briefing hören Sie die Wirtschaftsnachrichten. Ihr Chef möchte bis zum Mittag eine kurze Zusammenfassung der wichtigsten Zahlen und Trends.',
      frameEn: 'You work as an assistant to the management of a trading company. During the morning briefing you listen to the business news. Your boss wants a short summary of the key figures and trends by noon.',
      vocab: [
        ['voter turnout', 'Wahlbeteiligung'], ['quarterly results', 'Quartalszahlen'], ['profit warning', 'Gewinnwarnung'],
        ['recall', 'Rückruf (eines Produkts)'], ['revenue', 'Umsatz'], ['gross margin', 'Bruttomarge'],
        ['dividend', 'Dividende'], ['cashless payment', 'bargeldlose Zahlung']
      ],
      en: [
        { type: 'gap', q: 'Voter turnout was {{0}} %. That is an increase of {{1}} % compared with the previous election.',
          fields: [['54.5'], ['11', 'eleven']], hint: 'Two numbers in the first sentences of the first news item.' },
        { type: 'mc', q: 'What has changed in the age structure of the voters?',
          options: ['Fewer young people voted than before.', 'More young people voted, but older people still voted more often.', 'Only people over 70 voted.', 'Young and old voted equally often.'], answer: 1,
          hint: 'The speaker says “despite this increase…”.', explain: 'Youth turnout went up, but older voters still came to the polling stations more often.' },
        { type: 'gap', q: '{{0}} % of the voters aged 70 plus went to the polling stations.',
          fields: [['84', 'eightyfour']], hint: 'The last number of the first news item.' },
        { type: 'mc', q: 'How were ONK’s quarterly results compared with the forecast?',
          options: ['Below the forecast', 'Above the forecast', 'Exactly as forecast', 'There was no forecast'], answer: 1,
          hint: 'It is said right at the beginning of the second news item.', explain: 'ONK’s results were above forecast.' },
        { type: 'mc', q: 'Why had the CEO issued a profit warning in March?',
          options: ['The company had lost its biggest customer.', 'He feared losses after the recall of the main product.', 'A competitor had copied the product.', 'The company wanted to pay a lower dividend.'], answer: 1,
          hint: 'Listen to what happened to the “40d device”.', explain: 'He feared losses because the 40d device was recalled.' },
        { type: 'gap', q: 'Quarterly revenue: US$ {{0}} billion. Devices sold: {{1}} million. Dividend: US$ {{2}} per share.',
          fields: [['14.8'], ['21'], ['1.2', '1.20']], hint: 'Three numbers in order. The dividend is the very last number of this item.' },
        { type: 'open', minWords: 8, q: 'Why is paying with a smartphone or smartwatch so appealing?',
          sample: 'People want to carry fewer things when they leave home, and almost everyone already has a smartphone, and many have a smartwatch.',
          points: ['People want to take fewer things with them', 'Almost everyone has a smartphone / many have a smartwatch'] },
        { type: 'mc', q: 'What have some retailers done?',
          options: ['They have raised their prices.', 'They have stopped accepting cash altogether.', 'They have closed their online shops.', 'They have given discounts for coins.'], answer: 1,
          hint: 'Listen to the very last sentence.', explain: 'In some cases retailers no longer accept cash at all.' }
      ],
      de: {
        simulation: true,
        qs: [
          { q: 'Wie hoch war die Wahlbeteiligung, und wie ist sie im Vergleich einzuordnen?', minWords: 12,
            model: 'Die Wahlbeteiligung lag bei 54,5 Prozent. Das sind 11 Prozent mehr als bei der letzten Wahl und sechs Prozent über dem Durchschnitt der vergangenen 50 Jahre.',
            points: [['54,5 %', 1], ['+11 % ggü. der letzten Wahl', 1], ['6 % über 50-Jahres-Durchschnitt', 1]] },
          { q: 'Was wird über die Wahlbeteiligung nach Altersgruppen berichtet?', minWords: 12,
            model: 'Bei den jungen Wählerinnen und Wählern (18 bis 29) ist die Beteiligung gestiegen. Trotzdem gehen Jüngere seltener wählen als Ältere: In der Gruppe über 70 haben 84 Prozent gewählt.',
            points: [['Beteiligung der Jungen (18–29) gestiegen', 1], ['Junge wählen trotzdem seltener als Ältere', 1], ['84 % der über 70-Jährigen', 1]] },
          { q: 'Wie fielen ONKs Quartalszahlen aus, und was war im März passiert?', minWords: 12,
            model: 'Die Quartalszahlen lagen über der Prognose. Im März hatte der Chef eine Gewinnwarnung herausgegeben, weil nach dem Rückruf des wichtigsten Produkts, des 40d-Geräts, Verluste befürchtet wurden.',
            points: [['Zahlen über Prognose', 1], ['März: Gewinnwarnung durch den CEO', 1], ['Grund: Rückruf des 40d, Verlustangst', 1]] },
          { q: 'Welche Zahlen zu Umsatz und Absatz werden genannt?', minWords: 10,
            model: 'ONK erzielte im Quartal einen Umsatz von 14,8 Milliarden US-Dollar, 11 Prozent mehr als im gleichen Quartal des Vorjahres. Es wurden 21 Millionen 40d-Geräte verkauft.',
            points: [['Umsatz 14,8 Mrd. US-$', 1], ['+11 % ggü. Vorjahresquartal', 1], ['21 Mio. Geräte verkauft', 1]] },
          { q: 'Was wird zur Marge und zur Dividende gesagt?', minWords: 8,
            model: 'Bei diesem Umsatz erwartet ONK eine Bruttomarge von 34 bis 35 Prozent. Die Aktionäre erhalten eine Bardividende von 1,20 US-Dollar je Aktie.',
            points: [['Bruttomarge 34–35 %', 1], ['Dividende 1,20 US-$ je Aktie', 1]] },
          { q: 'Was wird zum bargeldlosen Bezahlen gesagt?', minWords: 14,
            model: 'Das bargeldlose Bezahlen nimmt landesweit zu. Viele wollen weniger mit sich herumtragen, und fast alle haben ein Smartphone oder eine Smartwatch zum Bezahlen. Immer mehr Händler akzeptieren bargeldlose Zahlung, einige nehmen gar kein Bargeld mehr an.',
            points: [['Trend nimmt zu', 1], ['Gründe: weniger dabeihaben, Smartphone/Smartwatch', 1], ['Händler akzeptieren mehr bargeldlos, teils kein Bargeld', 1]] }
        ]
      },
      transcript: [
        'The first item in the news today is the recent elections that took place across the country. This was a crucial vote, which may see a dramatic change in how the country develops over the coming years. Overall, a 54.5 per cent voter turnout was registered. This represents an increase of 11 per cent over the previous election and six per cent above the average for the past 50 years. There has also been a slight change in demographics, with an increase in youth turnout in the 18- to 24- and 24- to 29-year-old brackets. Despite this increase, young people are still less likely to vote than older people; 84 per cent of voters in the 70 plus age group came to the polling stations.',
        'Moving on, the global digital powerhouse ONK today posted quarterly results which were above forecast. Back in March, Tim Bolling, CEO, issued a profit warning over fears that there would be losses following the recall of their leading product, the 40d device. In fact, the company posted quarterly revenue of US$14.8 billion which represents an increase of 11 per cent from the same quarter a year ago. They also announced that they had sold 21 million 40d devices over the quarter. The company has provided the information that with this level of revenue, there will be a gross margin of 34 to 35 per cent, ultimately leading to a US$1.20 per share cash dividend awarded to shareholders.',
        'And in our final news item we ask, will we soon be saying goodbye to coins and notes forever? The nationwide trend of using cashless payment options is increasing. There are a number of reasons for this development. A key reason for this is a growing interest in reducing the number of items people need to leave their homes with. As almost everyone carries a smartphone with them, and many people also have smartwatches, the ability to pay for things using one of these two technologies is particularly appealing. More and more retailers are accepting cashless payments and in some cases they\'ve stopped accepting cash altogether.'
      ]
    }
  ]
};
