/* Inhalte Stellungnahme (rollenbasierte Stellungnahme / comment). Alle Situationen, Firmen und Texte sind erfunden. */
window.STELLUNG = {

  tips: [
    { ico: 'target', t: 'Aufgabe zerlegen', d: 'Markiere Rolle, Adressat, Thema und die verlangte Zahl der Argumente. Du schreibst aus dieser Rolle für genau diese Person – das bestimmt Einleitung und Argumente.' },
    { ico: 'layers', t: 'Ideen nach Perspektiven sammeln', d: 'Geh vier Blickwinkel durch: Beschäftigte, Unternehmen (Kosten, Image), Kundschaft, Umwelt. So kommst du schnell auf je zwei bis drei Pro- und Contra-Argumente.' },
    { ico: 'ladder', t: 'Argument = Behauptung + Begründung', d: 'First of all, … (Behauptung). This is because … (Begründung). As a result / For example, … (Folge oder Beispiel). Eine Behauptung allein bringt kaum Punkte.' },
    { ico: 'list', t: 'Ein Absatz pro Argument', d: 'Jedes Argument beginnt einen neuen Absatz, eingeleitet mit einem Konnektor (Firstly, In addition, On the other hand). So sieht man die Gliederung auf einen Blick.' },
    { ico: 'scale', t: 'Erst neutral, dann Meinung', d: 'Im Hauptteil stellst du beide Seiten sachlich dar. Erst im Schlussteil beziehst du Stellung: Wäge die genannten Argumente gegeneinander ab und sag, welche für dich schwerer wiegen. Neue Argumente gehören nicht in den Schluss.' },
    { ico: 'eye', t: 'Fünf Minuten Kontrolle', d: 'Kurzformen auflösen (don’t → do not), Umgangssprache ersetzen, zu lange Sätze teilen, Rechtschreibung mit dem Wörterbuch prüfen.' }
  ],

  judge: [
    { s: 'Ich beginne mit meiner Meinung, damit sofort klar ist, worum es geht.', good: false, why: 'Die Meinung gehört an den Schluss. Die Einleitung nennt das Thema aus der Situation.' },
    { s: 'Jedes Argument bekommt einen eigenen Absatz.', good: true, why: 'Genau. Ein neues Argument, ein neuer Absatz.' },
    { s: 'Ein Argument ohne Begründung reicht, wenn es überzeugend klingt.', good: false, why: 'Ohne Begründung ist es nur eine Behauptung. Erst Begründung, Beispiel oder Folge machen ein Argument.' },
    { s: 'Ich schreibe die Einleitung passend zur Situation aus der Aufgabe.', good: true, why: 'Richtig. Unternehmen, Anlass und Frage gehören in die Einleitung.' },
    { s: 'Kurzformen wie don’t machen den Text natürlicher.', good: false, why: 'Eine Stellungnahme ist formell: do not, it is, they are.' },
    { s: 'Im Schluss wäge ich die genannten Argumente ab, statt sie nur zu wiederholen.', good: true, why: 'Genau. Du entscheidest, welche Seite schwerer wiegt, und begründest das mit Argumenten aus dem Hauptteil.' },
    { s: 'Im Schluss bringe ich noch ein ganz neues, starkes Argument.', good: false, why: 'Neue Argumente gehören in den Hauptteil. Im Schluss gewichtest du nur, was du schon dargestellt hast.' },
    { s: 'Wenn mir Contra-Argumente fehlen, lasse ich die Gegenseite weg.', good: false, why: 'Ausgewogenheit wird bewertet. Nutze die Perspektiven-Liste, um Gegenargumente zu finden.' },
    { s: 'Vor dem Schreiben sammle ich Pro und Contra in Stichpunkten.', good: true, why: 'Ja. Die Planung spart beim Schreiben Zeit und verhindert Wiederholungen.' }
  ],

  phrases: [
    ['Einleitung', ['As … is considering …, this comment discusses whether …', 'In the following, the advantages and disadvantages of … are discussed.']],
    ['Argumente gliedern', ['First of all, …', 'Secondly, …', 'Another argument is that …', 'The most convincing argument is …', 'Finally, …', 'Last of all, …']],
    ['Begründen', ['This is because …', 'Due to …', 'Because of …', 'As a result, …', 'This means that …']],
    ['Ergänzen', ['In addition, …', 'Furthermore, …', 'Moreover, …']],
    ['Gegensatz', ['On the other hand, …', 'However, …', 'Although …', 'While …']],
    ['Beispiel', ['For example, …', 'For instance, …', '… such as …']],
    ['Fazit und Meinung', ['To sum up, …', 'To conclude, …', 'In my opinion, the advantages / disadvantages outweigh …', 'The most important argument for me is …, because …', 'For these reasons, I believe that …']]
  ],

  connectors: ['first of all', 'firstly', 'secondly', 'thirdly', 'another argument', 'the most convincing argument', 'finally', 'lastly', 'last of all',
    'due to', 'because of', 'as a result', 'this means', 'this is because', 'therefore', 'in addition', 'furthermore', 'moreover', 'although', 'while',
    'on the one hand', 'on the other hand', 'however', 'for example', 'for instance', 'such as', 'to sum up', 'to conclude', 'in conclusion', 'in my opinion', 'in my view'],

  /* ---------- Baustein 1: Aufgabe entschlüsseln */
  aufgabe: [
    { type: 'select', q: 'Lies die Situation und die Aufgabe. Was ist was?',
      context: 'You work as an assistant in the marketing department of FreshBox, a company in Hamburg that delivers meal kits. The company is thinking about stopping all printed advertising and using only social media in the future. Your boss, Mr Brandt, asks you to write a comment for the next team meeting.\n\nAufgabe: Verfassen Sie für Herrn Brandt eine Stellungnahme, in der Sie je zwei Argumente für und gegen den Plan darstellen und abschließend Ihre eigene Meinung begründen.',
      rows: [
        ['Deine Rolle:', ['Kunde/Kundin von FreshBox', 'Assistent/in im Marketing', 'Geschäftsführer/in'], 1],
        ['Für wen schreibst du?', ['für Herrn Brandt / das Team', 'für die Presse', 'für die Kundschaft'], 0],
        ['Um welche Frage geht es?', ['Sollen die Kochboxen billiger werden?', 'Nur noch Social-Media-Werbung statt Printwerbung?', 'Soll FreshBox ins Ausland gehen?'], 1],
        ['Wie viele Argumente?', ['je zwei dafür und dagegen', 'nur Vorteile', 'so viele wie möglich'], 0]
      ], hint: 'Rolle und Adressat stehen in der Situation, die Argumentzahl in der Aufgabe.' },
    { type: 'pick', q: 'Welche Einleitung passt am besten zur FreshBox-Situation?',
      options: [
        ['Social media is very popular today. Everybody uses Instagram and TikTok. In this text I will write about social media.', 'Zu allgemein: Unternehmen und Plan aus der Situation fehlen.'],
        ['As FreshBox is considering replacing its printed advertising with social media campaigns, this comment discusses whether this step would be a good idea for the company.', 'Nennt Unternehmen, Plan und Frage – und bleibt neutral.'],
        ['I think FreshBox should stop printed advertising because it is old-fashioned.', 'Die Meinung gehört an den Schluss, nicht in den ersten Satz.']
      ], answer: 1 },
    { type: 'pick', q: 'Neue Situation: Eine Bank plant, in ihrer Kantine an zwei Tagen pro Woche nur vegetarische Gerichte anzubieten. Du schreibst als Mitglied der Azubi-Vertretung eine Stellungnahme für die Personalabteilung. Welche Einleitung passt?',
      options: [
        ['Vegetarian food is healthy and good for the planet, so the plan is clearly the right choice.', 'Wertet schon im ersten Satz. Die Einleitung soll das Thema neutral einführen.'],
        ['Dear HR department, I am writing to complain about the canteen.', 'Falsche Textsorte: Das ist der Anfang einer Beschwerde, keine Stellungnahme.'],
        ['Our bank is planning to serve only vegetarian dishes in the canteen on two days a week. This comment looks at the advantages and disadvantages of this idea for the staff.', 'Situation aufgegriffen, Frage benannt, neutral formuliert.']
      ], answer: 2 }
  ],

  /* ---------- Baustein 2: Argumente finden */
  argumente: [
    { type: 'sort', q: 'Thema: Soll unser Unternehmen Dienstfahrräder (Leasing-E-Bikes) für die Beschäftigten anbieten? Ordne jede Aussage zu.',
      cats: ['Pro', 'Contra', 'passt nicht'],
      items: [
        ['Cycling to work keeps employees fit, which can lead to fewer sick days.', 0],
        ['Bike leasing is an attractive benefit that helps to find new staff.', 0],
        ['If more people cycle, the company needs fewer parking spaces.', 0],
        ['The company has to organise contracts and insurance, which takes time.', 1],
        ['Employees who live far away from the office cannot profit from the offer.', 1],
        ['Safe bike parking and showers would have to be built first.', 1],
        ['Bicycles were invented in the 19th century.', 2],
        ['Many famous athletes ride expensive racing bikes.', 2]
      ], hint: '„Passt nicht“ sind Aussagen, die stimmen mögen, aber nichts mit der Entscheidung des Unternehmens zu tun haben.' },
    { type: 'pick', q: 'Argument-Duell: Thema „Dienstkleidung für Verkaufspersonal“. Welches Argument ist stärker?',
      options: [['Uniforms look nice.', 'Nur eine Behauptung ohne Begründung – wer findet das, und warum ist es wichtig?'], ['Uniforms help customers to recognise staff quickly, which improves the service in the shop.', 'Konkret und begründet: Es nennt eine Wirkung für Kundschaft und Unternehmen.']], answer: 1 },
    { type: 'pick', q: 'Argument-Duell: Thema „Homeoffice für Auszubildende“. Welches Argument ist stärker?',
      options: [['Apprentices learn a lot by watching experienced colleagues, which is much harder from home.', 'Begründet und auf Auszubildende bezogen.'], ['Many people like working from home.', 'Zu allgemein: Es geht um Auszubildende, und „mögen“ ist keine Begründung.']], answer: 0 },
    { type: 'pick', q: 'Argument-Duell: Thema „Handyverbot in Besprechungen“. Welches Argument ist stärker?',
      options: [['Phones are annoying.', 'Persönliches Empfinden, keine Begründung.'], ['Without phones, people concentrate better, so meetings become shorter and more productive.', 'Nennt Ursache und Folge.']], answer: 1 },
    { type: 'pick', q: 'Perspektivwechsel: Ein Lager soll Samstagsschichten einführen. Welches Argument würde der Betriebsrat (Interessenvertretung der Beschäftigten) am ehesten vorbringen?',
      options: [['Customers would receive their orders one day earlier.', 'Das ist ein Argument aus Sicht der Kundschaft bzw. der Firma.'], ['Employees would have less time for their families and for recovery.', 'Genau: Der Betriebsrat vertritt die Beschäftigten.'], ['The company could increase its turnover.', 'Das interessiert vor allem die Geschäftsleitung.']], answer: 1 },
    { type: 'pick', q: 'Gleiches Thema: Welches Argument überzeugt die Geschäftsleitung am ehesten?',
      options: [['Saturday shifts are unpopular with young employees.', 'Ein Contra-Argument aus Sicht der Beschäftigten.'], ['Many people go shopping on Saturdays.', 'Hat mit dem Lager nichts zu tun.'], ['Faster deliveries would help the company to win customers from its competitors.', 'Genau: Wettbewerb und Umsatz zählen für die Geschäftsleitung.']], answer: 2 }
  ],

  /* ---------- Baustein 3: Argumente ausbauen */
  leiter: [
    { type: 'ladder', q: 'Baue das Argument Stufe für Stufe aus.', claim: 'Paying by smartphone can be risky.',
      steps: [
        { prompt: 'Warum? Wähle die passende Begründung.', options: ['This is because a phone can be stolen or hacked.', 'This is because smartphones are expensive.', 'This is because many people use smartphones.'], why: 'Das erklärt nicht, warum Bezahlen riskant ist.' },
        { prompt: 'Was folgt daraus? Wähle die passende Folge.', options: ['As a result, criminals could use the payment data or create a profile of the user.', 'As a result, people buy a new phone every year.', 'As a result, shops look more modern.'], why: 'Diese Folge hängt nicht mit dem Risiko zusammen.' }
      ] },
    { type: 'ladder', q: 'Baue das Argument Stufe für Stufe aus.', claim: 'A canteen with healthy food is a good investment for a company.',
      steps: [
        { prompt: 'Warum?', options: ['This is because healthy employees are absent less often.', 'This is because the food tastes good.', 'This is because canteens are usually large.'], why: 'Geschmack oder Größe begründen keine „Investition“.' },
        { prompt: 'Beispiel oder Folge?', options: ['For example, fewer sick days save money and keep teams complete.', 'For example, the canteen opens at 12 o’clock.', 'For example, many people like pizza.'], why: 'Das Beispiel muss den wirtschaftlichen Nutzen zeigen.' }
      ] },
    { type: 'ladder', q: 'Baue das Gegenargument Stufe für Stufe aus.', claim: 'On the other hand, online job interviews are not always fair.',
      steps: [
        { prompt: 'Warum?', options: ['This is because a bad internet connection can make a good candidate look nervous or unprepared.', 'This is because online interviews are popular.', 'This is because they take place online.'], why: 'Das ist keine Begründung für „unfair“.' },
        { prompt: 'Was folgt daraus?', options: ['This means that the company might reject the best person for the job.', 'This means that more people buy laptops.', 'This means that interviews start earlier.'], why: 'Die Folge muss zeigen, warum das für das Unternehmen ein Problem ist.' }
      ] },
    { type: 'multi', q: 'In diesem Absatzentwurf stehen einige Argumente ohne Begründung. Tippe genau diese an.',
      context: 'Thema: Sportangebot für Beschäftigte',
      options: [
        ['First of all, a sports programme is good.', true],
        ['It helps employees to reduce stress, because exercise after work is a good way to relax.', false],
        ['Moreover, it is modern.', true],
        ['Furthermore, staff from different departments meet during sports, so they get to know each other and work together better.', false],
        ['On the other hand, it costs money, since the company has to pay trainers and rent a gym.', false],
        ['Another disadvantage is that not everyone likes sport.', true]
      ], hint: 'Suche nach because, since, so – fehlt so ein Teil, ist es meist nur eine Behauptung.', explain: 'Diese drei Sätze behaupten nur etwas. Mit einer Begründung würden sie zu Argumenten.' }
  ],

  /* ---------- Baustein 4: Sprache */
  sprache: [
    { type: 'dgap', title: 'Setze die passenden Konnektoren ein. Thema: Carsharing im Unternehmen.',
      q: '{{0}}, car sharing reduces costs {{1}} the company needs fewer cars. {{2}}, it is better for the environment. {{3}}, employees have to book a car in advance, which can be inconvenient. {{4}}, the advantages seem to be stronger.',
      options: ['First of all', 'because', 'In addition', 'Furthermore', 'On the other hand', 'To sum up', 'For example', 'Although'],
      answers: [['First of all'], ['because'], ['In addition', 'Furthermore'], ['On the other hand'], ['To sum up']],
      hint: 'Lücke 2 verbindet zwei Satzteile ohne Komma – das kann nur because.' },
    { type: 'mc', q: '___ the training is expensive, it pays off in the long term.', options: ['Although', 'However', 'Because of'], answer: 0,
      hint: 'Nach der Lücke folgt ein ganzer Nebensatz mit Komma danach.', explain: 'Although leitet einen Nebensatz ein: Although + Satz, Hauptsatz.' },
    { type: 'mc', q: 'The training is expensive. ___, it pays off in the long term.', options: ['Although', 'However', 'Due to'], answer: 1,
      hint: 'Der Gegensatz bezieht sich auf den vorigen Satz.', explain: 'However steht am Satzanfang mit Komma und bezieht sich auf den Satz davor.' },
    { type: 'mc', q: '___ the new rules, many companies have changed their advertising.', options: ['Because', 'Although', 'Due to'], answer: 2,
      hint: 'Nach der Lücke folgt kein Satz, sondern nur ein Nomen (the new rules).', explain: 'Due to / Because of + Nomen. Because + ganzer Satz.' },
    { type: 'order', q: 'Bring die Sätze in eine logische Reihenfolge, sodass ein vollständiger Argument-Absatz entsteht.',
      items: ['Another important argument against the plan is the cost.', 'The company would have to buy new software and train all employees.', 'For example, the training alone would take two days per person.', 'As a result, the plan might be too expensive for a small business like ours.'],
      hint: 'Behauptung → Begründung → Beispiel → Folge.' },
    { type: 'pick', q: 'Welche Version ist formell genug für eine Stellungnahme?',
      options: [['This idea is gonna cause a lot of problems.', '„gonna“ ist gesprochene Umgangssprache.'], ['This idea is likely to cause considerable problems.', 'Formell und präzise.'], ['Honestly, this idea is a big problem.', '„Honestly“ und „a big problem“ wirken umgangssprachlich.']], answer: 1 },
    { type: 'pick', q: 'Welche Version ist formell genug?',
      options: [['Many colleagues in our team do not support the plan.', 'Formell: keine Kurzform, kein Slang.'], ['Lots of guys in our team don’t like the plan.', '„guys“ und „don’t“ sind zu locker.'], ['Loads of people here hate the plan.', '„loads of“ und „hate“ sind zu umgangssprachlich.']], answer: 0 },
    { type: 'pick', q: 'Welche Version eignet sich als Fazit?',
      options: [['That’s why I think it’s a super idea.', 'Kurzformen und „super idea“ sind zu locker.'], ['So yeah, we should totally do it.', 'Gesprochene Sprache.'], ['For these reasons, I consider the plan a sensible step for our company.', 'Formell, mit Bezug auf die Argumente.']], answer: 2 }
  ],

  /* ---------- Baustein 5: Bewerten */
  rateSituation: 'You work at Pixelfeld, a software company in Cologne. The management wants to introduce a “no-meeting Friday”: on Fridays, no internal meetings would be allowed. You are asked to write a comment for the management.',
  criteria: [
    ['Aufbau', 'Einleitung aus der Situation, ein Absatz pro Argument, Schluss, angemessene Länge'],
    ['Begründung', 'Jedes Argument ist begründet oder mit Beispiel/Folge gestützt'],
    ['Ausgewogenheit', 'Pro und Contra in ähnlichem Umfang, sachlich dargestellt'],
    ['Sprache', 'Konnektoren gliedern den Text, Sätze sind verständlich'],
    ['Ton und Meinung', 'Formell ohne Kurzformen; Meinung erst am Schluss, gewichtet die genannten Argumente']
  ],
  samples: [
    { id: 'A', text: 'Pixelfeld’s management is considering a “no-meeting Friday”, which means that no internal meetings would take place on Fridays. This comment examines the advantages and disadvantages of this idea.\n\nFirst of all, employees would have one day for concentrated work. Developers in particular need long periods without interruptions, so they could finish complex tasks faster. This would also improve the quality of their work.\n\nIn addition, fewer meetings would reduce stress. Many colleagues complain that their calendars are full, and a free Friday would help them to plan their week better and to leave work on time.\n\nOn the other hand, some problems cannot wait until Monday. If a customer reports an urgent bug on a Friday, the team still needs to discuss it quickly. Waiting until Monday could annoy the customer and damage the company’s reputation.\n\nMoreover, the other days could become even more crowded. As a result, Mondays to Thursdays might be full of meetings, which would increase the pressure on those days.\n\nTo sum up, both sides have convincing arguments. In my opinion, however, the advantages outweigh the disadvantages. Concentrated work and less stress help all employees every week, while urgent problems on a Friday can still be solved with a short phone call.',
      ref: [2, 2, 2, 2, 2], notes: ['Situation aufgegriffen, klare Absätze, Schluss vorhanden, gut 200 Wörter.', 'Jedes Argument mit Begründung oder Folge (so they could…, As a result…).', 'Je zwei Pro- und Contra-Argumente, sachlich.', 'Konnektoren am Absatzanfang, klare Sätze.', 'Formell, Meinung erst am Ende – gewichtet die genannten Argumente und begründet die Entscheidung.'] },
    { id: 'B', text: 'In this comment I will talk about the no-meeting Friday at Pixelfeld.\n\nFirst of all, people can work better. There are no meetings and so it is good.\n\nAlso, it is less stress. Furthermore, the employees are happy.\n\nOn the other hand, customers have problems sometimes on Friday and then you need a meeting. Another argument is that the other days have more meetings because the meetings have to take place on another day, so Monday to Thursday are very full.\n\nIn my opinion, the no-meeting Friday is a good idea, because people can work better and they are happy. So Pixelfeld should do it.',
      ref: [1, 1, 1, 1, 1], notes: ['Einleitung nennt das Thema, aber nicht die Situation. Zwei Pro-Argumente in einem Absatz, viel zu kurz (ca. 110 Wörter).', 'Die Pro-Argumente sind nur Behauptungen („people can work better“, „the employees are happy“). Die Contra-Seite ist begründet.', 'Zahlenmäßig ausgeglichen, aber die Pro-Seite ist sehr dünn.', 'Einige Konnektoren, aber auch „Also“ und „So“ am Satzanfang, „you need“ ist umgangssprachlich.', 'Meinung am Schluss, wiederholt aber nur die Pro-Behauptungen statt sie zu gewichten.'] },
    { id: 'C', text: 'Meetings are so annoying!! I think the no-meeting Friday is a great idea and everybody’s gonna love it. Nobody likes meetings, they’re boring and they take ages. On Fridays people wanna finish work early anyway so it doesn’t matter. Some people say that customers need help on Fridays but I don’t think that’s a real problem, the customers can wait. Also the bosses can still send emails. So it’s a super idea and Pixelfeld should do it as soon as possible because then we’re all happier and that’s the most important thing.',
      ref: [0, 0, 0, 0, 0], notes: ['Keine Einleitung aus der Situation, keine Absätze, kein erkennbarer Schluss.', 'Nur Behauptungen und Gefühle („annoying“, „boring“).', 'Das einzige Gegenargument wird sofort abgewertet.', 'Kaum Konnektoren, Ausrufezeichen, Umgangssprache.', 'Meinung im ersten Satz, viele Kurzformen (gonna, wanna, don’t, it’s).'] }
  ],
  fehlerjagd: { type: 'multi', q: 'Welche Probleme hat dieser Text? Tippe alle zutreffenden an.',
    context: 'Our supermarket chain is thinking about stopping the sale of plastic bags. In my opinion this is the right decision and we should do it now. First of all, plastic bags are bad for the environment because they often end up in the sea. Moreover, customers don’t need them, as most people already bring their own bags. Furthermore, it’s good for our image, because many customers like companies that act sustainably. To sum up, there are many reasons for the plan.',
    options: [
      ['Die Meinung steht schon am Anfang', true], ['Es gibt Kurzformen (don’t, it’s)', true], ['Kein eigener Absatz pro Argument', true], ['Es fehlen Gegenargumente', true],
      ['Die Einleitung nennt die Situation nicht', false], ['Die Argumente sind nicht begründet', false], ['Es werden zu viele Konnektoren benutzt', false]
    ], hint: 'Die Argumente selbst sind begründet (because, as). Achte auf Aufbau, Form und Ausgewogenheit.', explain: 'Vier Probleme: Meinung zu früh, Kurzformen, alles in einem Absatz, nur eine Seite. Die Argumente selbst sind ordentlich begründet.' },

  /* ---------- Schreibszenarien */
  rubric: [
    ['intro', 'Die Einleitung greift die Situation auf (Unternehmen, Plan, Frage).'],
    ['pro', 'Zwei bis drei Pro-Argumente, jedes begründet oder mit Beispiel/Folge.'],
    ['contra', 'Zwei bis drei Contra-Argumente, jedes begründet oder mit Beispiel/Folge.'],
    ['para', 'Jedes Argument steht in einem eigenen Absatz und beginnt mit einem Konnektor.'],
    ['neutral', 'Der Hauptteil ist sachlich, ohne Meinung zwischendurch.'],
    ['opinion', 'Die eigene Meinung steht am Schluss und wägt die genannten Argumente ab – ohne neue Argumente.'],
    ['tone', 'Formeller Ton: keine Kurzformen, keine Umgangssprache.'],
    ['length', 'Etwa 200 Wörter oder mehr.']
  ],
  scenarios: [
    {
      id: 's1', num: 1, mode: 'guided', title: 'Vier-Tage-Woche', topic: 'Arbeitszeitmodelle',
      situation: 'You work in the HR department of Rheinwerk Logistics, a logistics company in Cologne with 300 employees. Many employees have asked for a four-day week with the same total working hours. The management is not sure whether this model would work for the company. Your manager, Ms Petersen, asks you to write a comment for the next management meeting.',
      task: 'Verfassen Sie für Frau Petersen eine Stellungnahme auf Englisch, in der Sie je zwei bis drei Argumente für und gegen eine Vier-Tage-Woche bei Rheinwerk Logistics darstellen und abschließend Ihre eigene Meinung begründen.',
      ideasPro: ['attractive for applicants – hard to find staff', 'more time to recover → less stress, fewer sick days', 'fewer trips to work → save money, less CO2', 'better work-life balance → higher motivation'],
      ideasContra: ['logistics runs Mon–Sat → shift planning difficult', 'ten-hour days → tiredness, safety risk in the warehouse', 'customers expect daily service', 'not every job suitable (drivers vs. office) → unfair'],
      model: 'Many of our employees have asked for a four-day week, and the management is currently discussing whether this model could work at Rheinwerk Logistics. This comment looks at the main advantages and disadvantages.\n\nFirst of all, a four-day week could make our company more attractive. As it is becoming harder and harder to find qualified staff, a shorter week would help us to compete with other employers for applicants.\n\nIn addition, employees would have more time to recover. Due to the extra day off, they would probably feel less stressed, which could lead to fewer sick days and higher motivation.\n\nFurthermore, fewer working days mean fewer trips to work. As a result, employees would save money on petrol and tickets, and the company would reduce its CO2 emissions.\n\nOn the other hand, logistics does not stop for a day. Our customers expect deliveries from Monday to Saturday, so shift planning would become much more complicated.\n\nAnother argument against the plan is the length of the working day. If employees work ten hours instead of eight, they might become tired, which is dangerous when they operate forklifts in the warehouse.\n\nLast of all, not every job is suitable for the model. While office staff could switch easily, drivers depend on fixed delivery times. This could create a feeling of unfairness.\n\nTo sum up, there are good arguments on both sides. In my opinion, however, the disadvantages weigh more heavily for a logistics company like ours. Reliable deliveries from Monday to Saturday are the basis of our business, and safety in the warehouse must come first. For these reasons, I would not introduce a four-day week at Rheinwerk Logistics at the moment.'
    },
    {
      id: 's2', num: 2, mode: 'outline', title: 'Influencer für Azubi-Suche', topic: 'Social-Media-Marketing · Ausbildung',
      situation: 'You are doing your apprenticeship at Kaiser Elektrotechnik, a medium-sized company in Bonn. The company has problems finding new apprentices. The marketing team suggests working with a local influencer who would present the company on Instagram and TikTok. Your trainer, Mr Yilmaz, asks you, as a young employee, to write a comment for the management.',
      task: 'Verfassen Sie für die Geschäftsleitung eine Stellungnahme auf Englisch, in der Sie je zwei bis drei Argumente für und gegen die Zusammenarbeit mit einer Influencerin bzw. einem Influencer darstellen und abschließend Ihre eigene Meinung begründen.',
      model: 'Kaiser Elektrotechnik is finding it difficult to attract new apprentices, and the marketing team has suggested working with a local influencer on Instagram and TikTok. In the following, I will discuss whether this would be a good idea for our company.\n\nFirst of all, an influencer reaches young people where they spend their free time. Most school leavers hardly read newspapers, but they use social media every day, so our job offers would finally be seen by the right target group.\n\nMoreover, videos can show what an apprenticeship at our company really looks like. For example, followers could watch an apprentice installing a solar system. This is more authentic than a traditional job advert.\n\nOn the other hand, a cooperation with an influencer is expensive, and the results are uncertain. Thousands of views do not automatically lead to applications.\n\nIn addition, the company would lose some control over its image. If the influencer is involved in a scandal, this could also damage the reputation of Kaiser Elektrotechnik.\n\nFinally, the content has to be clearly labelled as advertising. Many young people do not trust paid posts, so the effect might be smaller than expected.\n\nTo conclude, there are convincing arguments on both sides. In my opinion, the advantages outweigh the disadvantages. Reaching young people on the channels they actually use is the key to solving our problem, and authentic videos are more convincing than traditional adverts. The costs and risks are real, but they can be limited with a clear contract.'
    },
    {
      id: 's3', num: 3, mode: 'sim', title: 'KI-Chatbot im Kundenservice', topic: 'KI am Arbeitsplatz · Kundenservice', minutes: 40,
      situation: 'You work in the customer service department of Urbanrad, an online shop for e-bikes in Cologne. The management plans to replace part of the telephone hotline with an AI chatbot that answers customer questions 24 hours a day. Your team leader, Ms Novak, asks you to write a comment for the management.',
      task: 'Verfassen Sie für die Geschäftsleitung eine Stellungnahme auf Englisch, in der Sie je zwei bis drei Argumente für und gegen die Einführung des KI-Chatbots darstellen und abschließend Ihre eigene Meinung begründen.',
      model: 'The management of Urbanrad is planning to replace part of our telephone hotline with an AI chatbot. As this change would affect both our customers and our team, this comment discusses its advantages and disadvantages.\n\nFirst of all, a chatbot is available 24 hours a day. Many customers have questions in the evening, and they would get an answer immediately instead of waiting until the next morning.\n\nSecondly, the chatbot could answer simple standard questions, for instance about delivery times or returns. As a result, our staff would have more time for complicated cases such as technical problems with e-bikes.\n\nAnother argument is cost. Since fewer phone calls would have to be answered, the company could save money in the long term.\n\nOn the other hand, a chatbot can make mistakes. If it gives wrong information about a repair or a warranty, customers will be annoyed and might not buy from us again.\n\nMoreover, many customers prefer talking to a real person, especially when they want to complain. A machine cannot show understanding in the same way, so customer satisfaction might fall.\n\nLastly, customer data would be processed by the AI system, which raises questions about data protection.\n\nTo sum up, a chatbot has clear advantages for simple questions. In my view, however, the disadvantages weigh more heavily. Wrong information and the lack of personal contact could cost us customers, and for an online shop, the trust of its customers is more important than lower costs.'
    }
  ],

  faq: [
    ['Wie lang soll die Stellungnahme sein?', 'Als Richtwert mindestens 200 Wörter, mit zwei bis drei Argumenten pro Seite. Entscheidend ist, dass jedes Argument begründet ist – ein langer Text mit Behauptungen bringt weniger als ein kürzerer mit guten Begründungen.'],
    ['Erst alle Pro-, dann alle Contra-Argumente – oder abwechselnd?', 'Beides ist möglich. Am übersichtlichsten ist: erst eine Seite, dann die andere, jeweils eingeleitet mit einem Konnektor (On the other hand, …). Richte dich nach dem, was deine Lehrkraft im Unterricht vorgegeben hat.'],
    ['Darf ich im Hauptteil „I“ schreiben?', 'Besser nicht. Im Argumentationsteil stellst du beide Seiten sachlich dar. „I“ gehört in den Schluss (In my opinion, …).'],
    ['Was gehört in den Schluss?', 'Kurz zusammenfassen, dann Stellung beziehen: Welche Seite wiegt für dich schwerer – und warum? Begründe mit Argumenten, die du im Hauptteil schon genannt hast. Neue Argumente gehören nicht in den Schluss.'],
    ['Brauche ich Anrede und Grußformel?', 'Nein. Eine Stellungnahme ist kein Brief. Es sei denn, die Aufgabe verlangt ausdrücklich eine E-Mail.'],
    ['Mir fallen keine Argumente ein. Was tun?', 'Geh die vier Perspektiven durch: Beschäftigte, Unternehmen (Kosten, Image, Organisation), Kundschaft, Umwelt. Frag jeweils: Was gewinnt diese Gruppe, was verliert sie?'],
    ['Wie teile ich die Zeit ein?', 'Etwa ein Viertel der Zeit für die Planung in Stichpunkten, den Großteil zum Schreiben und fünf Minuten am Ende zur Kontrolle von Kurzformen, Rechtschreibung und Absätzen.'],
    ['Wie prüft die Seite meinen Text?', 'Der Text-Check zählt Wörter und Absätze, erkennt Konnektoren, Kurzformen und typische Umgangssprache und schaut, ob die Meinung am Schluss steht. Ob deine Argumente inhaltlich gut sind, prüfst du selbst mit der Checkliste und der Musterlösung – oder mit dem Feedback-Prompt für deine KI.'],
    ['Geht mein Text verloren, wenn ich die Seite schließe?', 'Nein, er wird in diesem Browser gespeichert. Auf einem anderen Gerät ist er nicht da. Kopiere ihn bei Bedarf über „Text kopieren“.']
  ],

  aiThemes: [
    'Four-day week', 'Flexible working hours', 'Remote work for apprentices', 'Equal pay and salary transparency', 'Recruiting staff from abroad',
    'Work-life balance and stress', 'Diversity and inclusion at work', 'Green office and sustainability', 'AI and automation at the workplace',
    'Social media marketing', 'Influencer marketing', 'Online shopping and returns', 'Live shopping', 'Product launch', 'Fair trade products',
    'Delivery and logistics', 'Customer service', 'Company sports and health offers', 'Apprenticeship vs. university', 'Working abroad in the EU'
  ]
};
