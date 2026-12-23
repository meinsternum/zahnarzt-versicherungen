// Erklärende Grafiken je Ratgeberseite (1 bis 2), als echtes HTML (für Suchmaschinen und KI lesbar).
// Regeln (claude/regelwerk-inhalte.md): nur Fakten, die auf der Seite selbst mit Quelle stehen,
// fiktive Beispiele gekennzeichnet, Fußzeile mit Stand und Quelle, keine neuen Zahlen.
// Typen: tabelle (Vergleichstabelle), karten (Karten-Infografik), ablauf (Schritte/Zeitachse).
// Platzierung: `nach` = Text der H2, an deren Abschnittsende die Grafik steht; 'start' = vor dem ersten H2.
// Status: alle Grafiken geprüft am 16.11.2026 (Regelwerk Fassung 5).

export const grafiken = {
  'berufsstart-zahnaerzt-innen-was-wann-erledigen': [
    {
      typ: 'tabelle', nach: 'start',
      titel: 'Berufsstart auf einen Blick',
      spalten: ['Wann', 'Was', 'Wer'],
      zeilen: [
        ['Vor der Prüfung', 'Unterlagen für die Approbation und Impfpass prüfen', 'Du'],
        ['Nach der Prüfung', 'Approbation abschließen, Meldefrist der Zahnärztekammer erfragen, Krankenversicherung bis zum Start klären', 'Du'],
        ['Vor dem ersten Arbeitstag', 'Masernnachweis vorlegen', 'Du'],
        ['Vor dem ersten Arbeitstag', 'Haftpflicht schriftlich klären', 'Du und die Praxis'],
        ['Vor dem ersten Arbeitstag', 'Genehmigung der KZV für die Assistenz', 'Die Praxis, du fragst nach'],
        ['Erste Wochen', 'Krankenkasse nennen, bei Kammer und Versorgungswerk anmelden', 'Du'],
        ['Erste drei Monate', 'Befreiung von der Rentenversicherung beantragen', 'Du, über das Versorgungswerk'],
      ],
    },
  ],
  'befreiung-rentenversicherung-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Wie stellst du den Antrag?',
      titel: 'So läuft die Befreiung',
      schritte: [
        { titel: 'Kammer und Versorgungswerk', text: 'Du meldest dich bei beiden an. Beide Pflichtmitgliedschaften sind Voraussetzung.' },
        { titel: 'Antrag', text: 'Du stellst ihn elektronisch über dein Versorgungswerk, innerhalb von drei Monaten.' },
        { titel: 'Weiterleitung', text: 'Das Versorgungswerk bestätigt deine Mitgliedschaften und schickt den Antrag weiter.' },
        { titel: 'Entscheidung', text: 'Die Deutsche Rentenversicherung Bund entscheidet und informiert dich und deinen Arbeitgeber.' },
        { titel: 'Zuschuss', text: 'Dein Arbeitgeber zahlt seinen Anteil als Zuschuss zum Versorgungswerk.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Bis wann muss der Antrag da sein?',
      titel: 'Fiktives Beispiel: erste Stelle ab 1. Februar',
      spalten: ['', 'Antrag am 20. März', 'Antrag am 10. Juni'],
      zeilen: [
        ['Innerhalb von drei Monaten?', 'Ja', 'Nein'],
        ['Befreit ab', '1. Februar', '10. Juni'],
        ['Zeit davor', 'Keine Lücke', 'Gesetzliche Rentenversicherung vom 1. Februar bis 9. Juni'],
      ],
    },
  ],
  'vorbereitungsassistenz-kzv-genehmigung-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Welche Zeiten zählen für die zwei Jahre?',
      titel: 'Fiktives Beispiel: drei Wege zu 24 Monaten',
      spalten: ['', 'Kassenpraxis', 'Universitätszahnklinik', 'Vorgabe erfüllt?'],
      zeilen: [
        ['Zahnärztin A.', '24 Monate', 'keine', 'Ja'],
        ['Zahnärztin B.', '6 Monate', '18 Monate', 'Ja'],
        ['Zahnärztin C.', '3 Monate', '21 Monate', 'Ja, 3 Klinikmonate ersetzen Praxismonate'],
      ],
    },
    {
      typ: 'karten', nach: 'Was klärst du vor dem ersten Tag als Assistenz?',
      titel: 'Wer kümmert sich worum?',
      karten: [
        { kopf: 'Die Praxis', punkte: ['Beantragt die Genehmigung bei der KZV', 'Befristet die Beschäftigung', 'Bestätigt dir den Haftpflichtschutz'] },
        { kopf: 'Du', punkte: ['Fragst vor dem Start nach der Genehmigung', 'Bewahrst Genehmigung, Verträge und Zeugnisse auf', 'Beantragst nach der Vorbereitungszeit die Eintragung ins Zahnarztregister'] },
      ],
    },
  ],
  'versorgungswerk-rentenhoehe-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Wie wird die Rente berechnet?',
      titel: 'So wird aus Beiträgen eine Rente, zum Beispiel in Sachsen',
      schritte: [
        { titel: 'Jahreszahl', text: 'Dein Jahresbeitrag geteilt durch den Durchschnittsbeitrag. Genau Durchschnitt ergibt 1,0.' },
        { titel: 'Summe', text: 'Die Zahlen aller Beitragsjahre werden zusammengezählt.' },
        { titel: 'Rentenbeginn', text: 'Früher in Rente: 0,4 Prozent weniger je Monat. Später: 0,5 Prozent mehr je Monat.' },
        { titel: 'Umrechnung in Euro', text: 'Die Summe wird mit dem Punktwert malgenommen, im Frühjahr 2025 waren das 68,02 Euro. Das Ergebnis ist die Monatsrente.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wie viel weniger ist es mit 62?',
      titel: 'Fiktives Beispiel: Dr. K. geht mit 67 oder mit 62',
      spalten: ['', 'Rente mit 67', 'Rente mit 62'],
      zeilen: [
        ['Beitragsjahre', '40', '35'],
        ['Summe der Jahreszahlen', '47,0', '40,5'],
        ['Abschlag', 'keiner', '24 Prozent'],
        ['Summe nach Abschlag', '47,0', '30,78'],
        ['Rente im Monat', 'rund 3.197 Euro', 'rund 2.094 Euro'],
      ],
    },
  ],
  'berufsunfaehigkeit-versorgungswerk-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Was bedeutet „Praxis aufgeben“ für die Rente?',
      titel: 'Was „Praxis aufgeben“ in zwei Satzungen bedeutet',
      karten: [
        { kopf: 'Beispiel Westfalen-Lippe', punkte: ['Rente bei dauerhafter Berufsunfähigkeit und aufgegebenem Beruf, befristet auch bei vorübergehender nach 26 Wochen und eingestellter Tätigkeit', 'Kein Anspruch, solange eine Vertretung oder Assistenz die Praxis weiterführt'] },
        { kopf: 'Beispiel Niedersachsen', punkte: ['Bei dauerhafter Berufsunfähigkeit: Aufgabe nachweisen und jedes Jahr bis 31. März erklären, sonst entfällt die Rente ab Mai; bei vorübergehender eine befristete Rente', 'Gutachten durch nicht behandelnde Fachärzt*innen, die Kosten trägst du, Nachuntersuchungen möglich'] },
      ],
      fuss: 'Deine Satzung kann anders regeln.',
    },
    {
      typ: 'tabelle', nach: 'Was regelt die private Berufsunfähigkeitsversicherung anders?',
      titel: 'Zwei Maßstäbe im Vergleich',
      spalten: ['', 'Versorgungswerk (zwei Beispiele)', 'Private BU'],
      zeilen: [
        ['Maßstab', 'Zahnärztliche Tätigkeit insgesamt', 'Zuletzt ausgeübter Beruf, ganz oder teilweise'],
        ['Andere Tätigkeit', 'Westfalen-Lippe: auch Nutzung außerhalb der Praxis zählt', 'Verweisung nur, wenn der Vertrag sie vorsieht'],
        ['Teilweise Berufsunfähigkeit', 'Keine Teilrente in den beiden Beispielen', 'Möglich, die Schwelle steht in den Bedingungen'],
        ['Gesundheitsprüfung beim Eintritt', 'In beiden Satzungen keine vorgesehen', 'Gesundheitsfragen im Antrag, die du vollständig beantworten musst'],
      ],
    },
  ],
  'berufsunfaehigkeit-zahnaerztin-berufsstart': [
    {
      typ: 'karten', nach: 'start',
      titel: 'Drei Dinge, die über den Zeitpunkt entscheiden',
      karten: [
        { kopf: 'Vertragsbeginn', punkte: ['Der Versicherer leistet für eine Berufsunfähigkeit, die nach Beginn der Versicherung eintritt'] },
        { kopf: 'Gesundheitsfragen', punkte: ['Anzugeben ist, was dir bis zum Antrag bekannt ist und wonach der Versicherer in Textform fragt'] },
        { kopf: 'Bedingungen', punkte: ['Wechsel in den Beruf, Startphase, Nachversicherung: steht im Vertrag', 'Die Bedingungen bekommst du vor dem Antrag zum Nachlesen'] },
      ],
    },
    {
      typ: 'tabelle', nach: 'Warum sind die Gesundheitsfragen so wichtig?',
      titel: 'Falsche Angaben: Was der Versicherer tun kann',
      spalten: ['Situation', 'Folge nach dem Gesetz'],
      zeilen: [
        ['Anzeigepflicht vorsätzlich oder grob fahrlässig verletzt', 'Rücktritt möglich'],
        ['Weder vorsätzlich noch grob fahrlässig', 'Kein Rücktritt, Kündigung mit einem Monat Frist möglich'],
        ['Versicherer hätte zu anderen Bedingungen geschlossen', 'Kein Rücktritt wegen grober Fahrlässigkeit, keine Kündigung, andere Bedingungen auf Verlangen des Versicherers'],
        ['Keine gesonderte Belehrung in Textform', 'Diese Rechte hat der Versicherer nicht'],
        ['Frist für den Versicherer', 'Ein Monat ab Kenntnis, schriftlich'],
        ['Erlöschen der Rechte', 'Fünf Jahre nach Vertragsschluss, bei Vorsatz oder Arglist zehn Jahre; nicht für Leistungsfälle, die vorher eingetreten sind'],
      ],
    },
  ],
  'berufsunfaehigkeit-rentenhoehe-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Wie rechnest du deine BU-Rente?',
      titel: 'Ein möglicher Rechenweg',
      schritte: [
        { titel: 'Laufende Ausgaben', text: 'Was bei Berufsunfähigkeit weiterläuft: Wohnen, Lebenshaltung, Kranken- und Pflegeversicherung, Altersvorsorge' },
        { titel: '+ Verpflichtungen', text: 'Darlehen für Wohnung oder Praxis, Unterhalt' },
        { titel: '− Leistung des Versorgungswerks', text: 'Nur soweit sie dir im Leistungsfall tatsächlich zusteht' },
        { titel: '= Lücke', text: 'Rechengröße vor Steuern, einmal mit und einmal ohne Versorgungswerk' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wie sieht das in Zahlen aus?',
      titel: 'Fiktives Beispiel: Warum zwei Fälle?',
      spalten: ['', 'Fall A: Versorgungswerk zahlt', 'Fall B: Versorgungswerk zahlt nicht'],
      zeilen: [
        ['Laufende Ausgaben', '4.000 €', '4.000 €'],
        ['Leistung Versorgungswerk', '− 1.700 €', '− 0 €'],
        ['Lücke pro Monat, vor Steuern', '2.300 €', '4.000 €'],
      ],
    },
  ],
  'berufsunfaehigkeit-teilweise-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was verlangt das Versorgungswerk?',
      titel: 'Teilweise berufsunfähig: drei Regelwerke im Vergleich',
      spalten: ['', 'Private BU', 'Beispiel Westfalen-Lippe', 'Beispiel Niedersachsen'],
      zeilen: [
        ['Maßstab', 'Zuletzt ausgeübter Beruf, ganz oder teilweise', 'Fähigkeiten auch außerhalb der Praxis in keiner Weise mehr wirtschaftlich nutzbar, Beruf aufgegeben', '„Völlig berufsunfähig“'],
        ['Schwelle', 'Nicht im Gesetz, steht in den Bedingungen; in denen, die wir in der Beratung sehen, meist 50 Prozent', 'Keine Teilrente vorgesehen', 'Keine Teilrente vorgesehen'],
      ],
      fuss: 'Dein Vertrag und deine Satzung können abweichen.',
    },
  ],
  // BU-Bedingungen und Umorganisation (23.12.2026)
  'berufsunfaehigkeit-bedingungen-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Darf dich der Versicherer auf einen anderen Beruf verweisen?',
      titel: 'Rente trotz neuem Beruf? Zwei Verträge im Vergleich',
      spalten: ['', 'Vertrag A', 'Vertrag B'],
      zeilen: [
        ['Du könntest etwas anderes arbeiten', 'Rente möglich, Verzicht auf abstrakte Verweisung', 'Rente möglich, Verzicht auf abstrakte Verweisung'],
        ['Du arbeitest in einem vergleichbaren anderen Beruf', 'Keine Rente, wenn Ausbildung und Lebensstellung entsprechen', 'Rente möglich, Verzicht auch auf konkrete Verweisung'],
        ['Zumutbarer Einkommensverlust', 'Höchstens 20 Prozent brutto', 'Spielt für den neuen Beruf keine Rolle'],
      ],
    },
    {
      typ: 'tabelle', nach: 'Zahlt die BU schon bei langer Krankschreibung?',
      titel: 'Rente bei Krankschreibung: Zwei Verträge im Vergleich',
      spalten: ['', 'Vertrag A', 'Vertrag B'],
      zeilen: [
        ['Wann wird gezahlt?', 'Seit sechs Monaten krankgeschrieben oder seit drei Monaten und voraussichtlich drei weitere', 'Mindestens sechs Monate krankgeschrieben, anfangs genügt eine fachärztliche Prognose über mindestens sechs Monate'],
        ['Wie lange höchstens?', '36 Monate für alle Krankschreibungen zusammen, eine vereinbarte Karenzzeit (Wartezeit bis zur ersten Zahlung) wird abgezogen', '36 Monate für alle Krankschreibungen zusammen'],
        ['Zusammen mit der BU-Rente?', 'Nein, nicht für denselben Zeitraum', 'Nein, nicht für denselben Zeitraum'],
      ],
    },
  ],
  'berufsunfaehigkeit-praxisinhaber-umorganisation-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Was bedeutet Umorganisation in der BU?',
      titel: 'So läuft die Prüfung mit eigener Praxis',
      schritte: [
        { titel: 'Dein Beruf', text: 'Kannst du deine bisherige Arbeit gesundheitlich noch ausreichend ausüben?' },
        { titel: 'Verzicht', text: 'Falls nein: Verzichtet dein Vertrag bei dir auf die Prüfung der Umorganisation? Dann entfällt der nächste Schritt.' },
        { titel: 'Umorganisation', text: 'Ohne Verzicht: Könntest du die Aufgaben in der Praxis zumutbar so verteilen, dass du weiterarbeiten kannst?' },
        { titel: 'Ergebnis', text: 'Gilt der Verzicht oder ist eine Umorganisation nicht zumutbar, bist du nach dem Vertrag berufsunfähig, wenn auch die übrigen Voraussetzungen erfüllt sind.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Was ändert sich, wenn du Zahnärzt*innen anstellst?',
      titel: 'Wird die Umorganisation geprüft?',
      spalten: ['Deine Praxis', 'Vertrag A', 'Vertrag B'],
      zeilen: [
        ['Weniger als fünf Mitarbeiter*innen', 'Nein', 'Nein, wenn du das nachweist'],
        ['Fünf oder mehr, du bist die einzige Zahnärztin oder der einzige Zahnarzt', 'Nein', 'Nein, wenn du das nachweist'],
        ['Fünf oder mehr, darunter angestellte Zahnärzt*innen', 'Nein', 'Nur dann nicht, wenn und solange du nachweist, dass keine Umorganisation stattgefunden hat'],
      ],
    },
  ],
  'altersvorsorge-versorgungswerk-im-alter-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Wie entsteht eine Rentenlücke?',
      titel: 'Drei Punkte bestimmen die Lücke',
      karten: [
        { kopf: 'Dein Bedarf', punkte: ['Lebensstil, Verpflichtungen, Wohnsituation', 'Eine allgemeine Zahl gibt es nicht'] },
        { kopf: 'Die Beitragsgrenze', punkte: ['Beitragsbemessungsgrenze 2026: 101.400 € im Jahr', 'Beitragssatz 2026: 18,6 Prozent', 'Darüber wächst der Pflichtbeitrag nicht mit'] },
        { kopf: 'Die Preisentwicklung', punkte: ['Inflationsrate 2025: 2,2 Prozent', 'Oktober 2026: 2,8 Prozent', 'Gemessene Werte der Vergangenheit'] },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wie sieht das in Zahlen aus?',
      titel: 'Fiktives Beispiel: Kaufkraft nach 30 Jahren bei 2 Prozent Preissteigerung im Jahr',
      spalten: ['', 'Fall A: keine Anpassung', 'Fall B: Anpassung wie die Preise'],
      zeilen: [
        ['Rente in Euro bei Rentenbeginn', '2.000 €', 'rund 3.623 €'],
        ['Kaufkraft in heutigen Preisen', 'rund 1.104 €', '2.000 €'],
        ['Bedarf in heutigen Preisen', '4.000 €', '4.000 €'],
        ['Lücke pro Monat, vor Steuern', '2.896 €', '2.000 €'],
      ],
    },
  ],
  'altersvorsorgedepot-2027-ueberblick-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was ändert sich ab 2027 beim Altersvorsorgedepot?',
      titel: 'Altersvorsorgedepot ab 2027 auf einen Blick',
      spalten: ['Frage', 'Kurzantwort', 'Mehr dazu im Beitrag'],
      zeilen: [
        ['Wer wird gefördert?', 'Unter 67: mit eigener Praxis über Einkünfte aus selbständiger Arbeit und Steuererklärung, angestellt über Versorgungsabgabe und Einwilligung beim Versorgungswerk', 'Altersvorsorgedepot: Förderung für Zahnärzt*innen'],
        ['Wie hoch ist die Zulage?', 'Grundzulage höchstens 540 € im Jahr, einmalig 200 € mehr bei Beginn des Beitragsjahres vor dem 25. Geburtstag, Kinderzulage bis 300 € je Kind, Mindesteigenbeitrag 120 €', 'Altersvorsorgedepot: Förderung für Zahnärzt*innen'],
        ['Was ist mit dem Versorgungswerk?', 'Es bleibt. Beiträge dorthin kommen in den Regeln zur Zulage nach dem Gesetzestext nicht vor', 'Depot neben dem Versorgungswerk: Was begrenzt die Satzung?'],
        ['Wie wird ausgezahlt?', 'Monatlich: lebenslange Leibrente, Leibrente aus 80 % mit lebenslang veränderlichem Rest oder Auszahlungsplan bis mindestens 85. Beginn nicht vor 65 und spätestens mit 70, früher nur ab einer vor 65 beginnenden Leistung aus einem gesetzlichen Alterssicherungssystem', 'Altersvorsorgedepot: Auszahlungsplan oder lebenslange Rente?'],
        ['Was gilt im Todesfall?', 'Auszahlung kann Zulagen kosten. Bei Verträgen ab 2027 ausgenommen unter anderem Leistungen an Hinterbliebene und die Übertragung auf einen Vertrag des Ehepartners, für ältere Verträge gelten die bisherigen Regeln', 'Altersvorsorge im Todesfall bei Zahnärzt*innen'],
        ['Reicht das Versorgungswerk im Alter?', 'Das rechnest du mit deinem Bedarf und der Renteninformation deines Versorgungswerks nach', 'Reicht das Versorgungswerk im Alter für Zahnärzt*innen?'],
      ],
    },
  ],
  'altersvorsorgedepot-foerderung-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Wer bekommt die Förderung beim Altersvorsorgedepot ab 2027?',
      titel: 'Zwei Wege zur Förderung ab 2027',
      spalten: ['', 'Angestellt mit Versorgungswerk', 'Mit eigener Praxis (selbstständig)'],
      zeilen: [
        ['Einkünfte', 'Gehalt aus der Anstellung', 'Einkünfte aus der eigenen Praxis'],
        ['Voraussetzung', 'Pflichtbeitrag ans Versorgungswerk und Einwilligung', 'Steuererklärung für das Jahr'],
        ['Was du tun musst', 'Einmal einwilligen beim Versorgungswerk, spätestens bis 31.12. des Jahres', 'Steuererklärung abgeben'],
        ['Alter', 'Bis zum 67. Geburtstag', 'Bis zum 67. Geburtstag'],
      ],
    },
    {
      typ: 'tabelle', nach: 'Wie hoch ist die Zulage?',
      titel: 'Fiktives Beispiel: Grundzulage je Jahresbeitrag',
      spalten: ['Dein Beitrag', 'Rechnung', 'Grundzulage'],
      zeilen: [
        ['10 € im Monat (120 € im Jahr)', 'Hälfte von 120 €', '60 €'],
        ['50 € im Monat (600 € im Jahr)', 'Hälfte von 360 € plus ein Viertel von 240 €', '240 €'],
        ['150 € im Monat (1.800 € im Jahr)', 'Hälfte von 360 € plus ein Viertel von 1.440 €', '540 €'],
      ],
      fuss: 'Fiktives Beispiel ohne Kinderzulage, älter als 25. Über 1.800 € im Jahr steigt die Zulage nicht weiter.',
    },
  ],
  'altersvorsorgedepot-neben-versorgungswerk-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Ab wann zahlen Versorgungswerk und Altersvorsorgedepot?',
      titel: 'Versorgungswerk und Altersvorsorgedepot: zwei Regelwerke',
      spalten: ['', 'Versorgungswerk (Beispiel Sachsen-Anhalt)', 'Altersvorsorgedepot (ab 2027)'],
      zeilen: [
        ['Wer regelt', 'Satzung der Kammer', 'Gesetz und dein Vertrag'],
        ['Zusätzlich einzahlen', 'Bis zum 1,5-Fachen des Regelbeitrags im Jahr, ab 57 nur halbe Punkte', 'Höchstens 6.840 € im Jahr pro Vertrag, höchstens zwei geförderte Verträge ab 2027'],
        ['Altersgrenze', 'Pflichtmitglied, wer bei Eintritt in die Kammer jünger als 67 ist', 'Förderung bis zum 67. Geburtstag'],
        ['Beginn der Rente', 'Ab 67, bis zu fünf Jahre früher mit 4 % Abzug je Jahr, bis 72 später mit 4,5 % Plus je Jahr', 'Frühestens ab 65, spätestens ab 70'],
        ['Was ausgezahlt wird', 'Nur Renten: Alters-, BU-, Witwen- oder Witwer- und Waisenrente', 'Lebenslange Rente oder Auszahlungsplan bis mindestens 85, bis 30 % auf einmal'],
      ],
      fuss: 'Die Satzung deines Versorgungswerks kann abweichen.',
    },
    {
      typ: 'karten', nach: 'Was steht nicht in der Satzung?',
      titel: 'Was die Satzung begrenzt und was nicht',
      karten: [
        { kopf: 'Begrenzt die Satzung', punkte: ['Deinen Pflichtbeitrag', 'Freiwillige Zahlungen ins Versorgungswerk', 'Beginn und Art der Renten'] },
        { kopf: 'Regelt die Satzung nicht', punkte: ['Private Vorsorgeverträge und das Altersvorsorgedepot', 'Anrechnung oder Meldepflicht', 'Wie die Einwilligung zur Förderung abläuft'] },
        { kopf: 'Regelt das Gesetz', punkte: ['Wer gefördert wird und bis zu welchem Alter', 'Zulage und Mindesteigenbeitrag von 120 €', 'Grenzen und Auszahlung des Altersvorsorgedepots'] },
      ],
    },
  ],
  'altersvorsorgedepot-auszahlplan-oder-rente-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was ist der Unterschied zwischen Leibrente und Auszahlungsplan?',
      titel: 'Leibrente und Auszahlungsplan im Vergleich',
      spalten: ['', 'Lebenslange Leibrente', 'Leibrente aus 80 % mit Rest', 'Auszahlungsplan'],
      zeilen: [
        ['Laufzeit', 'Lebenslang', 'Lebenslang, beide Teile', 'Endet frühestens mit dem 85. Geburtstag'],
        ['Monatliche Höhe', 'Bleibt gleich oder steigt', '80-%-Teil bleibt gleich oder steigt, Rest in veränderlicher Höhe', 'Mindestens 80 % des verbleibenden Kapitals geteilt durch die restlichen Monate, neu festgelegt alle bis zu drei Jahre'],
        ['Restkapital', 'Ganzes Kapital wird in die Rente umgewandelt', 'Rest bleibt angelegt, auf deine Rechnung und dein Risiko', 'Wird am Ende mit der letzten Auszahlung ausgezahlt'],
        ['Rentengarantiezeit', '10 oder 20 Jahre vereinbar', 'Im Gesetz für eine lebenslange Leibrente genannt, für diese Mischform nicht gesondert geregelt', 'Im Gesetz nicht vorgesehen'],
      ],
    },
    {
      typ: 'tabelle', nach: 'Was gilt beim Auszahlungsplan bis 85 und danach?',
      titel: 'Fiktives Beispiel: So rechnet der Auszahlungsplan',
      spalten: ['Zeitpunkt', 'Kapital', 'Rechnung mit 80 %', 'Monatliche Auszahlung'],
      zeilen: [
        ['Beginn mit 65, Ende mit 85, ohne Teilauszahlung', '100.000 €', '80.000 € geteilt durch 240 Monate', '333,33 €'],
        ['Stichtag nach drei Jahren, Fall A, ohne Teilauszahlung', '90.000 €', '72.000 € geteilt durch 204 Monate', '352,94 €'],
        ['Stichtag nach drei Jahren, Fall B, ohne Teilauszahlung', '70.000 €', '56.000 € geteilt durch 204 Monate', '274,51 €'],
        ['Beginn mit 65, 30 % gesondert ausgezahlt (von 100.000 €)', '70.000 €', '56.000 € geteilt durch 240 Monate', '233,33 €'],
      ],
      fuss: 'Anrechnung der Teilauszahlung nach unserem Verständnis des Gesetzes.',
    },
  ],
  'altersvorsorge-todesfall-versorgungswerk-depot-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was bekommen Hinterbliebene aus dem Versorgungswerk?',
      titel: 'Hinterbliebenenrenten: zwei Beispiele',
      spalten: ['', 'Beispiel Westfalen-Lippe', 'Beispiel Niedersachsen'],
      zeilen: [
        ['Witwen- oder Witwerrente', '60 Prozent deiner Rente, bei großem Altersabstand weniger (nicht bei Ehen vor 2010)', '60 Prozent, bei älteren Ehen und Mitgliedschaften zwei Drittel'],
        ['Waisenrente', '15 Prozent, Vollwaisen 30 Prozent', 'Ein Sechstel, Vollwaisen ein Drittel'],
        ['Waisenrente bis', '18, in Ausbildung längstens 27', '18, in Ausbildung auf Antrag 25'],
        ['Späte Ehe', 'Heirat nach BU-Antrag oder ab möglichem Rentenbeginn: Ehe muss drei Jahre bestehen', 'Heirat weniger als 36 Monate vor Tod oder Rentenbeginn: keine Rente, außer bei Unfalltod'],
      ],
      fuss: 'Die Satzung deines Versorgungswerks kann abweichen.',
    },
    {
      typ: 'karten', nach: 'Was passiert beim Altersvorsorgedepot im Todesfall?',
      titel: 'Altersvorsorgedepot: Was im Todesfall zählt',
      karten: [
        { kopf: 'Grundregel', punkte: ['Wird das Geld nach dem Tod einfach ausgezahlt, gehen die Zulagen verloren', 'Ein zusätzlicher Steuervorteil ebenso'] },
        { kopf: 'Ausnahmen', punkte: ['Leistungen an Hinterbliebene, etwa aus der Rentengarantiezeit', 'Übertragung auf einen Vertrag des Ehepartners (nicht dauerhaft getrennt, EU oder EWR)'] },
        { kopf: 'Absicherung', punkte: ['Als Zusatz nur eine Rentengarantiezeit von zehn oder zwanzig Jahren', 'Gilt auch für das Altersvorsorgedepot'] },
      ],
    },
  ],
  'berufshaftpflicht-pflicht-mindestsumme-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'start',
      titel: 'Woher die Pflicht kommt',
      karten: [
        { kopf: 'Berufsordnung der Kammer', punkte: ['Gilt für alle Zahnärzt*innen, jede Kammer hat ihre eigene', 'Beispiele Westfalen-Lippe und Sachsen: keine Summe genannt', 'Beispiel Bayern: gesetzliche Mindestsummen, 250.000 € je Fall und 1 Mio. € im Jahr'] },
        { kopf: 'Mit Kassenzulassung', punkte: ['Zusätzlich gesetzliche Pflicht aus dem Sozialgesetzbuch', '3 Mio. € je Versicherungsfall', 'Mit angestellten Zahnärzt*innen oder im MVZ: 5 Mio. €'] },
      ],
    },
    {
      typ: 'ablauf', nach: 'Was passiert, wenn der Nachweis fehlt?',
      titel: 'Nachweis beim Zulassungsausschuss',
      schritte: [
        { titel: 'Antrag', text: 'Du legst die Versicherungsbescheinigung mit dem Antrag vor, später auf Verlangen' },
        { titel: 'Fehlender Schutz', text: 'Der Ausschuss fordert dich auf, den Nachweis vorzulegen' },
        { titel: 'Keine Vorlage', text: 'Legst du ihn nicht unverzüglich vor, ruht die Zulassung mit sofortiger Wirkung' },
        { titel: 'Nach zwei Jahren', text: 'Endet das Ruhen nicht, wird die Zulassung entzogen' },
      ],
      fuss: 'Gilt mit Kassenzulassung.',
    },
  ],
  'berufshaftpflicht-angestellt-assistenzzeit-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was deckt der Vertrag der Praxis nicht ab?',
      titel: 'Welcher Vertrag gilt für welche Tätigkeit?',
      spalten: ['Deine Tätigkeit', 'Vertrag der Praxis', 'Eigener Vertrag'],
      zeilen: [
        ['Behandlung in deiner Praxis', 'Assistenz in der Regel, fest angestellt je nach Vertrag', 'Je nach Vertrag nur nachrangig'],
        ['Vertretung in einer anderen Praxis auf eigene Rechnung', 'Über den Vertrag deines Arbeitgebers nicht versichert', 'Je nach Vertrag, zum Teil mit Höchstzahl an Tagen'],
        ['Gutachten auf eigene Rechnung', 'Nicht versichert', 'Kann eingeschlossen sein, wenn du es gelegentlich übernimmst'],
        ['Notfälle und Freundschaftsdienste außerhalb der Arbeit', 'Es gibt Verträge, die das einschließen', 'Kann eingeschlossen sein'],
      ],
    },
    {
      typ: 'ablauf', nach: 'Was klärst du vor dem ersten Arbeitstag?',
      titel: 'So klärst du deinen Schutz in der neuen Praxis',
      schritte: [
        { titel: 'Praxis fragen', text: 'Bist du mitversichert, mit deiner Funktion und deiner persönlichen Haftpflicht?' },
        { titel: 'Schriftlich geben lassen', text: 'Bitte um die Bestätigung des Versicherers, zum Beispiel per E-Mail.' },
        { titel: 'Kammer fragen', text: 'Genügt die Bestätigung der Praxis als Nachweis?' },
        { titel: 'Eigene Tätigkeiten prüfen', text: 'Für Vertretungen oder Gutachten auf eigene Rechnung gilt der Vertrag deines Arbeitgebers nicht. Klär deinen eigenen Schutz.' },
      ],
    },
  ],
  'berufshaftpflicht-implantologie-lachgas-sedierung-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was gilt für Bleaching, Veneers und Botox?',
      titel: 'Behandlungen und was im Vertrag stehen kann',
      spalten: ['Behandlung', 'Kann eingeschlossen sein', 'Darauf achten'],
      zeilen: [
        ['Implantate', 'Ja, ausdrücklich', 'Ausschluss im Versicherungsschein möglich'],
        ['Laser', 'Ja, ausdrücklich', 'Grenzen bei operativen oder kosmetischen Eingriffen möglich'],
        ['Lachgas, leichte Sedierung', 'Ja, namentlich oder allgemein', 'Bei Medikamenten statt Lachgas genau nachfragen'],
        ['Vollnarkose', 'Deine Behandlung während der Narkose', 'Narkose durch dich selbst kann ausgeschlossen sein'],
        ['Bleaching, Veneers, Kronen aus ästhetischen Gründen', 'Ja, ausdrücklich', 'Neue kosmetische Behandlungen vorher vereinbaren'],
        ['Botox und andere Injektionen ohne medizinischen Grund', 'Nicht davon ausgehen, schriftlich klären', 'Ausschluss möglich, Zulässigkeit vorab klären'],
      ],
    },
    {
      typ: 'ablauf', nach: 'Musst du neue Behandlungen dem Versicherer melden?',
      titel: 'Neue Behandlung: vom Plan zum Versicherungsschutz',
      schritte: [
        { titel: 'Zulässigkeit klären', text: 'Darfst du die Behandlung als Zahnärztin oder Zahnarzt anbieten?' },
        { titel: 'Vertrag lesen', text: 'Ist sie genannt, ausgeschlossen oder gar nicht erwähnt?' },
        { titel: 'Versicherer melden', text: 'Am besten von dir aus und vor der ersten Behandlung.' },
        { titel: 'Bestätigung ablegen', text: 'Lass dir den Einschluss schriftlich geben.' },
      ],
    },
  ],
  'berufshaftpflicht-behandlungsfehler-vorwurf-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Was tust du in den ersten Tagen?',
      titel: 'Vorwurf Behandlungsfehler: deine Reihenfolge',
      schritte: [
        { titel: 'Gesundheit zuerst', text: 'Kontrolle oder Überweisung anbieten, wenn sie nötig ist.' },
        { titel: 'Festhalten und sichern', text: 'Gespräch notieren, Akte, Röntgenbilder und Aufklärungsbogen zusammenlegen.' },
        { titel: 'Berufshaftpflicht informieren', text: 'Am besten am selben Tag, sachlich und ohne rechtliche Bewertung.' },
        { titel: 'Abstimmen, dann antworten', text: 'Keine Zusage und keine Zahlung ohne Absprache mit dem Versicherer.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wer führt den Streit: du oder die Versicherung?',
      titel: 'Wer macht was nach einem Vorwurf?',
      spalten: ['Aufgabe', 'Du', 'Dein Versicherer'],
      zeilen: [
        ['Forderung prüfen', 'Unterlagen und Auskunft geben', 'Prüft, ob du haftest'],
        ['Antwort zur Haftung', 'Vorher abstimmen', 'Gibt Erklärungen in deinem Namen ab'],
        ['Einsicht in die Akte', 'Unverzüglich gewähren', 'Sagt dir, welche Unterlagen er braucht'],
        ['Mahnbescheid', 'Fristgerecht Widerspruch einlegen und melden', 'Übernimmt danach die Abwehr'],
        ['Klage', 'Unverzüglich melden, Vollmacht erteilen', 'Führt den Prozess auf seine Kosten'],
      ],
    },
  ],
  'berufshaftpflicht-wechseln-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'In welcher Reihenfolge wechselst du?',
      titel: 'Berufshaftpflicht wechseln in vier Schritten',
      schritte: [
        { titel: 'Bestand aufschreiben', text: 'Tätigkeit, Behandlungen, Team, Vertretungen und bisherige Schäden.' },
        { titel: 'Neuen Vertrag beantragen', text: 'Fragen vollständig beantworten, Versicherungsschein lesen.' },
        { titel: 'Alten Vertrag kündigen', text: 'Erst mit der neuen Bestätigung, nahtlos zum selben Tag.' },
        { titel: 'Nachweise verschicken', text: 'Mit Kassenzulassung an den Zulassungsausschuss.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Welcher Vertrag zahlt für Behandlungen vor dem Wechsel?',
      titel: 'Fiktives Beispiel: Wechsel zum 1. Januar 2027',
      spalten: ['Fall', 'Behandlung', 'Schaden tritt ein', 'Zuständig'],
      zeilen: [
        ['Nerv bei Implantation verletzt', 'November 2026', 'November 2026', 'Alter Vertrag'],
        ['Krone löst sich und wird eingeatmet', 'November 2026', 'März 2027', 'Neuer Vertrag'],
      ],
      fuss: 'Gilt, wenn beide Verträge auf das Schadenereignis abstellen.',
    },
  ],
  'berufshaftpflicht-praxisabgabe-ruhestand-vertretung-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Wie lange gilt die Nachhaftung?',
      titel: 'So unterschiedlich kann die Nachhaftung sein',
      karten: [
        { kopf: 'Feste Dauer', punkte: ['Zum Beispiel zehn Jahre nach Vertragsende'] },
        { kopf: 'Nach Laufzeit', punkte: ['So lange, wie der Vertrag vorher lief', 'Zum Beispiel ab fünf Jahren Laufzeit unbefristet'] },
        { kopf: 'Unbegrenzt', punkte: ['Von vornherein ohne zeitliche Grenze', 'Die Summe kann trotzdem begrenzt sein'] },
      ],
    },
    {
      typ: 'tabelle', nach: 'Bist du im Ruhestand für Vertretungen versichert?',
      titel: 'Welcher Schutz gilt nach der Praxisabgabe?',
      spalten: ['Situation', 'Nachhaftung', 'Vertrag für den Ruhestand'],
      zeilen: [
        ['Späterer Schaden aus deiner Zeit in der Praxis', 'Ja, wenn vereinbart und die Tätigkeit ganz endet', 'Kann eingeschlossen sein'],
        ['Gelegentliche Vertretung', 'Nein', 'Kann eingeschlossen sein'],
        ['Gutachten, Notfälle, Freundschaftsdienste', 'Nein', 'Kann eingeschlossen sein'],
        ['Behandlung in eigener Praxis', 'Nein', 'Kann ausgeschlossen sein'],
      ],
    },
  ],
  'berufshaftpflicht-studium-famulatur-zahnmedizin': [
    {
      typ: 'tabelle', nach: 'Was ändert sich mit der Approbation?',
      titel: 'Vom Studium zur ersten Stelle: wer dich absichern kann',
      spalten: ['Phase', 'Möglicher Schutz', 'Das klärst du'],
      zeilen: [
        ['Kurse an der Universität', 'Bei der Universität erfragen, sonst eigener Vertrag', 'Ist deine persönliche Haftpflicht mitversichert?'],
        ['Famulatur', 'Über die Praxis oder eigener Vertrag', 'Bestätigung des Versicherers der Praxis'],
        ['Assistenzzeit', 'In der Regel über die Praxis', 'Nachweis für die Kammer, Tätigkeiten auf eigene Rechnung'],
      ],
    },
    {
      typ: 'ablauf', nach: 'Bist du in der Famulatur über die Praxis versichert?',
      titel: 'So klärst du deinen Schutz vor der Famulatur',
      schritte: [
        { titel: 'Universität fragen', text: 'Bist du in der Famulatur persönlich mitversichert?' },
        { titel: 'Praxis fragen', text: 'Sie erkundigt sich bei ihrem Versicherer.' },
        { titel: 'Antworten aufheben', text: 'Schriftlich, zum Beispiel per E-Mail.' },
        { titel: 'Lücke schließen', text: 'Fehlt eine klare Zusage, kommt ein eigener Vertrag infrage, der Zahnmedizin nennt.' },
      ],
    },
  ],
  'krankengeld-luecke-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Was leistet das gesetzliche Krankengeld?',
      titel: 'Zeitachse bei Krankheit (angestellt, gesetzlich versichert)',
      schritte: [
        { titel: 'Woche 1 bis 6', text: 'Dein Arbeitgeber zahlt das Gehalt weiter' },
        { titel: 'Ab Woche 7', text: 'Krankengeld: 70 Prozent des Bruttos, höchstens 90 Prozent des Nettos, 2026 höchstens 4.068,75 € im Monat' },
        { titel: 'Längstens 78 Wochen', text: 'Für dieselbe Krankheit innerhalb von drei Jahren, die Entgeltfortzahlung zählt mit' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wo entsteht bei gutem Gehalt die Lücke?',
      titel: 'Fiktives Beispiel: Gehalt und Krankengeld',
      spalten: ['Brutto im Monat', 'Krankengeld höchstens', 'Abstand zum Brutto'],
      zeilen: [
        ['7.000 €', '4.068,75 €', '2.931,25 €'],
        ['5.000 €', '3.500 €', '1.500 €'],
      ],
      fuss: 'Ohne Steuern und Abzüge. Die Grenze von 90 Prozent des Nettos kann das Krankengeld weiter senken.',
    },
  ],
  'praxisinhalt-was-gehoert-hinein-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Benannte Gefahren oder Allgefahren: Was ist der Unterschied?',
      titel: 'Zwei Bauweisen der Praxisinhaltsversicherung',
      karten: [
        { kopf: 'Benannte Gefahren', punkte: ['Versichert ist nur, was im Vertrag steht', 'Typisch: Feuer, Einbruchdiebstahl, Leitungswasser, Sturm und Hagel, Glasbruch', 'Passt der Schaden in keinen Baustein, gibt es nichts'] },
        { kopf: 'Allgefahren', punkte: ['Versichert sind alle unvorhergesehenen Schäden', 'Nicht versichert ist nur, was ausdrücklich ausgeschlossen ist', 'Den Schaden selbst belegst du weiterhin', 'Aus unserer Sicht der robustere Schutz für viel Technik'] },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'praxisinhalt-versicherungssumme-unterversicherung-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Gibt es Verträge ohne Unterversicherung?',
      titel: 'Drei Wege, wie Verträge mit Unterversicherung umgehen',
      karten: [
        { kopf: 'Summe ohne Verzicht', punkte: ['Gekürzt wird bei jedem Schaden im Verhältnis Summe zu Wert', 'Summe muss regelmäßig angepasst werden'] },
        { kopf: 'Summe mit Verzicht auf Kürzung', punkte: ['Keine Kürzung bis zu vereinbarten Grenzen', 'Darüber wird der ganze Schaden im Verhältnis gekürzt'] },
        { kopf: 'Höchstgrenze statt Summe', punkte: ['Keine Unterversicherung im Vertrag', 'Beitrag zum Beispiel nach Behandlungsstühlen', 'Deine Angaben, etwa in einer Jahresmeldung, müssen stimmen'] },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'praxisausfall-wann-zahlt-karenzzeit-leistungsdauer-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Was bedeutet Haftzeit oder Leistungsdauer?',
      titel: 'So laufen Karenzzeit und Haftzeit',
      schritte: [
        { titel: 'Erster Tag der Arbeitsunfähigkeit', text: 'Eine Ärztin oder ein Arzt stellt fest, dass du nicht behandeln kannst. Die Karenzzeit beginnt, je nach Vertrag auch schon die Haftzeit.' },
        { titel: 'Karenzzeit', text: 'Wartezeit ohne Leistung, die Praxis trägt die Kosten selbst.' },
        { titel: 'Leistung', text: 'Nach Ablauf der Karenzzeit, längstens bis zum Ende der vereinbarten Haftzeit.' },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'karten', nach: 'Welche Pflichten hast du im Schadenfall?',
      titel: 'Deine Pflichten nach dem Versicherungsfall',
      karten: [
        { kopf: 'Melden', punkte: ['Den Ausfall ohne Verzögerung anzeigen'] },
        { kopf: 'Auskunft geben', punkte: ['Wenn der Versicherer fragt, Belege soweit zumutbar'] },
        { kopf: 'Schaden gering halten', punkte: ['Soweit es dir möglich ist'] },
      ],
      fuss: 'Weitere Pflichten kann dein Vertrag nennen.',
    },
  ],
  'praxisausfall-tagessatz-fixkosten-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Welche Kosten laufen weiter?',
      titel: 'Welche Kosten das fiktive Beispiel ansetzt',
      karten: [
        { kopf: 'Im Beispiel enthalten', punkte: ['Personal', 'Raumkosten', 'Leasing, Zinsen, Abschreibungen', 'Übrige laufende Kosten'] },
        { kopf: 'Im Beispiel nicht enthalten', punkte: ['Material', 'Fremdlabor', 'Hängen an der Behandlung (unsere Einschätzung)'] },
      ],
    },
  ],
  'praxisausfall-oder-krankentagegeld-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'start',
      titel: 'Zwei Fragen, zwei Absicherungen',
      karten: [
        { kopf: 'Was fehlt mir persönlich?', punkte: ['Krankentagegeld: ersetzt dein Einkommen', 'Höchstens so viel, wie du netto verdienst'] },
        { kopf: 'Was fehlt der Praxis?', punkte: ['Praxisausfallversicherung: laufende Kosten, je nach Vertrag auch der entgehende Gewinn', 'Zahlt, wenn du als Inhaberin oder Inhaber krank bist'] },
      ],
    },
  ],
  // Rechtsschutz (17.11.2026, Entwurf, Prüfung siehe quellen/rechtsschutz-bedingungswerke.md)
  'rechtsschutz-welche-bausteine-zahnaerzt-innen': [
  {
    typ: 'tabelle', nach: 'Welche Bausteine passen in welcher Berufsphase?',
    titel: 'Welche Bausteine in welcher Berufsphase',
    spalten: ['', 'Assistenzzeit und Anstellung', 'Gründung und Übernahme', 'Eigene Praxis'],
    zeilen: [
      ['Passende Bereiche', 'Privat- und Berufs-Rechtsschutz', 'Baustein, der die geplante Selbstständigkeit einschließt', 'Rechtsschutz für Selbstständige, je nach Vertrag kombiniert mit Privat und Verkehr'],
      ['Worum es geht', 'Streit aus dem Arbeitsverhältnis, etwa mit der Praxis oder dem MVZ', 'Praxismiete, Kaufvertrag; Wartezeiten beachten', 'Team, Verträge der Praxis, Sozialgericht, berufsrechtliche Verfahren, Strafverfahren'],
      ['Gut zu wissen', 'Es gibt Verträge, die angestellte Zahnärzt*innen ausdrücklich nennen', 'Privat- und Berufs-Rechtsschutz decken in den Musterbedingungen nichts zur geplanten Selbstständigkeit', 'Spezial-Straf-Rechtsschutz je nach Vertrag als eigener Baustein'],
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  'rechtsschutz-oder-berufshaftpflicht-zahnaerzt-innen': [
  {
    typ: 'karten', nach: 'Fiktives Beispiel: ein Vorwurf, drei Verfahren',
    titel: 'Ein Behandlungsfehlervorwurf, drei Zuständigkeiten',
    karten: [
      { kopf: 'Schadenersatz und Schmerzensgeld', punkte: ['Zuständig: Berufshaftpflicht', 'Prüft, wehrt unberechtigte Ansprüche ab, zahlt berechtigte', 'Rechtsschutz: Abwehr in der Regel ausgeschlossen, Ausnahme Vertragsverletzung, einige Verträge regeln den Vorrang der Berufshaftpflicht'] },
      { kopf: 'Strafanzeige', punkte: ['Fahrlässigkeit vorgeworfen: Straf-Rechtsschutz', 'Vorsatz vorgeworfen: je nach Vertrag erweiterter oder Spezial-Straf-Rechtsschutz'] },
      { kopf: 'Offene Rechnung', punkte: ['Vertrags-Rechtsschutz der Praxis, wenn vereinbart', 'In der Regel nur vor Gericht'] },
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  'rechtsschutz-strafverfahren-zahnaerzt-innen': [
  {
    typ: 'tabelle', nach: 'Was deckt ein Spezial-Straf-Rechtsschutz zusätzlich?',
    titel: 'Straf-Rechtsschutz und Spezial-Straf-Rechtsschutz im Vergleich',
    spalten: ['', 'Normaler Straf-Rechtsschutz', 'Spezial-Straf-Rechtsschutz'],
    zeilen: [
      ['Vorwurf eines fahrlässigen Vergehens (z. B. fahrlässige Körperverletzung)', 'Versichert', 'Versichert'],
      ['Vorwurf eines nur vorsätzlich begehbaren Vergehens (z. B. Betrug)', 'Nicht versichert, auch nicht bei Freispruch', 'Versichert, Rückzahlung bei rechtskräftiger Verurteilung wegen Vorsatz'],
      ['Verbrechen (z. B. gewerbsmäßiger Bandenbetrug)', 'Nicht versichert', 'Je nach Vertrag: ausgeschlossen, teilweise oder mitversichert'],
      ['Versicherungsfall', 'Zeitpunkt der vorgeworfenen Tat', 'Einleitung des Ermittlungsverfahrens'],
      ['Zeugenbeistand, Firmenstellungnahme', 'Im normalen Baustein nicht vorgesehen', 'Versichert, Zeugenbeistand bei Gefahr der Selbstbelastung'],
      ['Anwaltshonorar', 'Gesetzliche Vergütung', 'Angemessenes vereinbartes Honorar, je nach Vertrag mit Höchstbeträgen'],
    ],
    fuss: 'Zwischenstufe in einzelnen Verträgen: erweiterter Straf-Rechtsschutz, auch für nur vorsätzlich begehbare Vergehen, aber nicht für Verbrechen.',
  },
],
  'rechtsschutz-kzv-wirtschaftlichkeitspruefung-zahnaerzt-innen': [
  {
    typ: 'ablauf', nach: 'Ab welcher Stufe zahlt die Rechtsschutzversicherung?',
    titel: 'Wirtschaftlichkeitsprüfung: Wo Rechtsschutzverträge ansetzen',
    schritte: [
      { titel: 'Prüfungsstelle', text: 'Stellungnahme oder persönliches Erscheinen, danach Bescheid. In den verglichenen Bedingungen nicht ausdrücklich geregelt: vorher klären.' },
      { titel: 'Beschwerdeausschuss', text: 'Widerspruch mit aufschiebender Wirkung, gilt als Vorverfahren vor der Klage. Versichert nur, wenn dein Vertrag Widerspruchs- oder Vorverfahren einschließt.' },
      { titel: 'Sozialgericht', text: 'Klage ohne aufschiebende Wirkung. Ab hier greift der Sozial-Rechtsschutz in der Regel, in den Musterbedingungen erst ab dieser Stufe.' },
    ],
    fuss: 'Prüfpunkt: Die Bedingungen nennen die Kassenärztliche Vereinigung, nicht die KZV.',
  },
],
  'rechtsschutz-zahnarztpraxis-team-vermieter-vertraege': [
  {
    typ: 'karten', nach: 'start',
    titel: 'Drei Streitfelder der Zahnarztpraxis',
    karten: [
      { kopf: 'Team', punkte: ['Arbeits-Rechtsschutz auf Arbeitgeberseite: in der Regel enthalten', 'Wartezeit in den Bedingungen, die wir vergleichen, drei bis sechs Monate', 'Beratung vor Kündigung oder Aufhebungsvertrag nur in einzelnen Verträgen'] },
      { kopf: 'Praxisräume', punkte: ['Wohnungs- und Grundstücks-Rechtsschutz', 'Je nach Vertrag alle selbst genutzten Gewerbeeinheiten, nur das Objekt im Versicherungsschein oder ein eigener Baustein', 'Umbau mit Genehmigungs- oder Anzeigepflicht ausgeschlossen'] },
      { kopf: 'Labor, Depot, Lieferanten', punkte: ['Hilfsgeschäfte rund um Räume und Einrichtung: in Verträgen für Selbstständige und Heilberufe in der Regel versichert', 'Verträge der Berufsausübung: je nach Vertrag gar nicht oder nur vor Gericht'] },
    ],
  },
  {
    typ: 'tabelle', nach: 'Was gilt bei Streit mit Labor, Dentaldepot oder Lieferanten?',
    titel: 'Verträge der Berufsausübung: fünf Regelungen im Vergleich',
    spalten: ['Vertrag', 'Was versichert ist'],
    zeilen: [
      ['Vertrag 1', 'Hilfsgeschäfte sowie selbst genutzte technische Anlagen und Software bis 10.000 Euro je Fall; übrige Verträge nur als Zusatz, vor Gericht, ab Mindeststreitwert'],
      ['Vertrag 2', 'Als Zusatz für Heilberufe: nur vor Gericht, 300.000 Euro im Jahr, 250 Euro Selbstbeteiligung je Fall'],
      ['Vertrag 3', 'Nur vor Gericht, bis eine Million Euro je Fall'],
      ['Vertrag 4', 'Nur vor Gericht, ab 100 Euro Streitwert'],
      ['Vertrag 5', 'Gerichtsverfahren und außergerichtlicher Vergleich'],
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  'rechtsschutz-praxisgruendung-uebernahme-bag-zahnaerzt-innen': [
  {
    typ: 'ablauf', nach: 'Warum zählt der Zeitpunkt des Abschlusses?',
    titel: 'Wann ein Streit aus der Gründung versichert ist',
    schritte: [
      { titel: 'Vertragsbeginn', text: 'Nur Streit, dessen erster Verstoß nach Vertragsbeginn liegt, kann versichert sein' },
      { titel: 'Wartezeit', text: 'Für Arbeits- und Mietstreit in den Bedingungen, die wir vergleichen, drei bis sechs Monate ab Vertragsbeginn; in einigen Verträgen auch für den Vertrags-Rechtsschutz von Selbstständigen' },
      { titel: 'Erster Verstoß', text: 'Maßgeblich ist in der Regel, wann zum ersten Mal gegen eine Pflicht verstoßen wird oder verstoßen worden sein soll. Je nach Vertrag können eine Erklärung oder ein Behördenantrag vor Vertragsbeginn den Schutz ausschließen' },
      { titel: 'Unsere Folgerung', text: 'Praxis-Rechtsschutz so früh, dass die Wartezeit abgelaufen ist, bevor die Verträge der neuen Praxis laufen' },
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
  {
    typ: 'karten', nach: 'Gibt es Schutz schon in der Vorbereitungszeit?',
    titel: 'Drei Regeln für die Zeit vor der Eröffnung, je nach Vertrag',
    karten: [
      { kopf: 'Vorbereitungszeit', punkte: ['Zum Beispiel ein Vertrag für angestellte Ärzt*innen und Zahnärzt*innen: bis zu 24 Monate, einschließlich Praxiskauf (nur vor Gericht)', 'Scheitert die Niederlassung endgültig: nur gerichtlich, nach Mediationsversuch, bis 10.000 Euro je Niederlassungsversuch', 'Prüfpunkt: Wortlaut „als Arzt“, zahnärztliche Niederlassung bestätigen lassen'] },
      { kopf: 'Vorbereitende Tätigkeiten', punkte: ['Zum Beispiel ein Vertrag in seiner höchsten Privatvariante: Anmietung der Räume, erste Anschaffung der Einrichtung', 'Nur, wenn die neue Tätigkeit ab Beginn beim selben Versicherer versichert wird'] },
      { kopf: 'Vorsorgeversicherung', punkte: ['Neue selbstständige Tätigkeit ohne Wartezeit mitversichert', 'Meldefrist zwischen drei und zwölf Monaten'] },
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  'rechtsschutz-angestellte-zahnaerzt-innen': [
  {
    typ: 'tabelle', nach: 'Bist du über den Praxis-Rechtsschutz deines Arbeitgebers versichert?',
    titel: 'Praxisvertrag des Arbeitgebers oder eigener Vertrag',
    spalten: ['', 'Praxisvertrag des Arbeitgebers', 'Eigener Berufs-Rechtsschutz'],
    zeilen: [
      ['Wann du versichert bist', 'Nur bei der Tätigkeit im versicherten Betrieb und in Ausübung dieser Tätigkeit', 'Für deine nichtselbstständige Tätigkeit'],
      ['Streit mit dem Arbeitgeber', 'Ausgeschlossen, du bist nur mitversichert', 'Arbeits-Rechtsschutz, nach drei bis sechs Monaten Wartezeit'],
      ['Mitsprache des Arbeitgebers', 'Je nach Vertrag kann er einer Leistung für dich widersprechen', '–'],
      ['Standes-Rechtsschutz', 'Nur bei der Tätigkeit im versicherten Betrieb, Arbeitgeber kann je nach Vertrag widersprechen', 'In der Regel enthalten'],
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
  {
    typ: 'karten', nach: 'Ist eine selbstständige Nebentätigkeit mitversichert?',
    titel: 'Nebentätigkeit auf Honorarbasis',
    karten: [
      { kopf: 'Grundregel', punkte: ['Berufs-Bausteine für Angestellte schließen selbstständige Tätigkeiten aus', 'Selbstständig ist, was kein Lohn, Gehalt oder Rente ist'] },
      { kopf: 'Ausnahme, zum Beispiel in einem Vertrag', punkte: ['Gelegentliche Nebentätigkeiten, etwa nicht operative Praxisvertretungen oder Gutachten', 'Gutachten an höchstens 60, übrige Tätigkeiten an höchstens 90 Tagen im Jahr', 'Prüfpunkt: Wortlaut „als Arzt“, zahnärztliche Tätigkeit schriftlich bestätigen lassen'] },
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  'rechtsschutz-kammer-berufsrecht-approbation-zahnaerzt-innen': [
  {
    typ: 'karten', nach: 'Was hat ein Strafverfahren mit Kammer und Approbation zu tun?',
    titel: 'Drei Verfahren, drei Bausteine',
    karten: [
      { kopf: 'Strafverfahren', punkte: ['Verteidigung über Straf- oder Spezial-Straf-Rechtsschutz', 'Ergebnis kann Berufsgericht und Approbation berühren'] },
      { kopf: 'Zahnärztekammer und Berufsgericht', punkte: ['Rüge der Kammer oder Verfahren vor dem Berufsgericht (Beispiel Nordrhein-Westfalen)', 'Ausgesetzt, sobald im Strafverfahren Anklage erhoben ist', 'Verteidigung über Disziplinar- und Standes-Rechtsschutz, in der Regel enthalten'] },
      { kopf: 'Approbation', punkte: ['Ruhen schon während eines Strafverfahrens möglich, Widerruf bei Unwürdigkeit oder Unzuverlässigkeit', 'Kein Standesverfahren: je nach Vertrag beruflicher Verwaltungs-Rechtsschutz, vorher schriftlich klären'] },
    ],
    fuss: 'Dein Landesrecht und dein Vertrag können abweichen.',
  },
],
  'rechtsschutz-wartezeit-wechsel-nachhaftung-zahnaerzt-innen': [
  {
    typ: 'ablauf', nach: 'Was gilt nach der Praxisabgabe?',
    titel: 'Vom Vertragsbeginn bis zur Nachhaftung',
    schritte: [
      { titel: 'Vor Vertragsbeginn', text: 'Kein Schutz, wenn der erste Verstoß hier liegt. Verstöße, die länger als ein Jahr vor Beginn liegen, bleiben in der Regel außer Betracht.' },
      { titel: 'Wartezeit', text: 'In den Bedingungen, die wir vergleichen, drei bis sechs Monate je nach Leistungsart, im Straf-Rechtsschutz in der Regel keine. Bei lückenlosem Wechsel nur angerechnet oder entfallen, wenn der Vertrag das vorsieht.' },
      { titel: 'Laufzeit', text: 'Versichert sind Rechtsschutzfälle, deren erster Verstoß in diese Zeit fällt. Melden kannst du sie in der Regel bis drei Jahre nach Vertragsende.' },
      { titel: 'Nach Praxisabgabe', text: 'Endet der Vertrag durch Berufsaufgabe: Nachhaftung je nach Vertrag ein bis drei Jahre für neue Fälle aus der versicherten Tätigkeit, in einem Vertrag zum Beispiel vier Jahre nur für Verfahren mit der Kassenärztlichen Vereinigung. Nicht jeder Vertrag hat eine.' },
    ],
    fuss: 'Dein Vertrag kann abweichen.',
  },
],
  // Cyber (18.11.2026, freigegeben 19.11.2026)
  'cyber-betriebsunterbrechung-zahnarztpraxis-praxisausfall': [
    {
      typ: 'ablauf', nach: 'Ab wann und wie lange zahlt die Versicherung?',
      titel: 'Stillstand nach Cyberangriff: So läuft die Zeit',
      schritte: [
        { titel: 'Unterbrechung beginnt', text: 'Daten oder IT-Systeme stehen nach einer Sicherheitsverletzung nicht zur Verfügung.' },
        { titel: 'Zeitlicher Selbstbehalt', text: 'Je nach Vertrag keine Entschädigung für den Ertragsausfall. Die Dauer steht im Versicherungsschein.' },
        { titel: 'Haftzeit', text: 'Ertragsausfall oder Tagessatz. Je nach Vertrag beginnt sie mit der Unterbrechung oder erst nach dem Selbstbehalt.' },
        { titel: 'Ende', text: 'Wenn kein Ertragsausfall mehr entsteht, spätestens mit Ablauf der Haftzeit.' },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'tabelle', nach: 'Springt der Ertragsausfall aus der Inhaltsversicherung ein?',
      titel: 'Drei Verträge, drei Auslöser',
      spalten: ['Vertrag', 'Auslöser', 'Bei Cyberangriff'],
      zeilen: [
        ['Cyber-Betriebsunterbrechung', 'Sicherheitsverletzung der IT, etwa ein Angriff', 'Zahlt, wenn vereinbart, nach dem zeitlichen Selbstbehalt'],
        ['Praxisausfallversicherung', 'Deine Arbeitsunfähigkeit als Inhaberin oder Inhaber', 'Ein Angriff allein löst sie nicht aus'],
        ['Ertragsausfall zur Inhaltsversicherung', 'Sachschaden, etwa durch Brand oder Leitungswasser', 'Nicht für den Angriff allein, Daten sind keine Sachen'],
      ],
    },
  ],
  'cyber-datenleck-haftung-patienten-zahnarztpraxis': [
    {
      typ: 'karten', nach: 'Wo endet die Cyberversicherung, und wann zahlt die Berufshaftpflicht?',
      titel: 'Datenleck: Welcher Vertrag für welche Forderung?',
      karten: [
        { kopf: 'Cyberversicherung', punkte: ['Schadenersatz wegen Datenschutzverstoß, immaterielle Schäden je nach Vertrag', 'Prüft, wehrt unberechtigte Ansprüche ab, zahlt berechtigte'] },
        { kopf: 'Berufshaftpflicht', punkte: ['Gesundheitsschäden von Patient*innen, etwa nach Behandlung mit veränderten Daten', 'Reiner Datenschutzverstoß: in den eigenen Bedingungen prüfen'] },
        { kopf: 'Je nach Vertrag', punkte: ['Kosten eines Verfahrens der Datenschutzaufsicht', 'Freistellung externer Datenverarbeiter'] },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'cyber-hackerangriff-zahnarztpraxis-erste-schritte-meldepflicht': [
    {
      typ: 'ablauf', nach: 'Wen rufst du nach einem Hackerangriff zuerst an?',
      titel: 'Die ersten Schritte nach einem Angriff',
      schritte: [
        { titel: 'Versicherer anrufen', text: 'Über den Meldeweg aus dem Versicherungsschein, parallel den IT-Dienstleister. Den Schaden unverzüglich melden.' },
        { titel: 'Weisungen befolgen', text: 'Weisungen des Versicherers befolgen; je nach Vertrag das Schadenbild unverändert lassen oder nachvollziehbar dokumentieren.' },
        { titel: 'Aufsicht informieren', text: 'Sind personenbezogene Daten betroffen: unverzüglich und möglichst binnen 72 Stunden, außer bei voraussichtlich keinem Risiko.' },
        { titel: 'Patient*innen informieren', text: 'Nur bei voraussichtlich hohem Risiko, dann unverzüglich.' },
        { titel: 'Dokumentieren', text: 'Jede Verletzung mit Fakten, Auswirkungen und Abhilfemaßnahmen festhalten.' },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wann musst du deine Patient*innen informieren?',
      titel: 'Aufsicht oder Patient*innen: Wen du wann informierst',
      spalten: ['', 'Datenschutzaufsicht', 'Patient*innen'],
      zeilen: [
        ['Wann?', 'Außer bei voraussichtlich keinem Risiko für die Betroffenen', 'Nur bei voraussichtlich hohem Risiko'],
        ['Frist', 'Unverzüglich, möglichst binnen 72 Stunden', 'Unverzüglich, ohne feste Stundenfrist'],
        ['Entfällt auch', '–', 'Daten vorher für Unbefugte unzugänglich gemacht, Risiko beseitigt oder unverhältnismäßiger Aufwand (dann öffentliche Bekanntmachung)'],
      ],
    },
  ],
  'cyber-obliegenheiten-it-sicherheitsrichtlinie-zahnarztpraxis': [
    {
      typ: 'karten', nach: 'Was verlangt die IT-Sicherheitsrichtlinie der KZBV?',
      titel: 'Welche Teile der KZBV-Richtlinie gelten',
      karten: [
        { kopf: 'Praxis: bis 5 Personen', punkte: ['Grundanforderungen', 'Anforderungen an die Telematikinfrastruktur'] },
        { kopf: 'Mittlere Praxis: 6 bis 20', punkte: ['Wie bis 5 Personen', 'Zusätzlich Anforderungen für mittlere Praxen'] },
        { kopf: 'Großpraxis: über 20', punkte: ['Wie mittlere Praxis', 'Zusätzlich Anforderungen für Großpraxen', 'Auch bei Datenverarbeitung in erheblichem Umfang, zum Beispiel Groß-MVZ mit krankenhausähnlichen Strukturen'] },
        { kopf: 'Medizinische Großgeräte', punkte: ['Zusätzlich eigene Anforderungen, zum Beispiel bei einem Dental-MRT'] },
      ],
    },
    {
      typ: 'tabelle', nach: 'Wo unterscheiden sich Richtlinie und Versicherungsbedingungen?',
      titel: 'KZBV-Richtlinie und Cyber-Bedingungen im Vergleich',
      spalten: ['', 'KZBV-Richtlinie', 'Cyber-Bedingungen'],
      zeilen: [
        ['Datensicherung', 'Regelmäßig (muss)', 'Mindestens wöchentlich'],
        ['Test der Sicherung', 'Soll', 'Je nach Vertrag Pflicht'],
        ['Sicherheitsupdates', 'Zeitnah (muss)', 'Je nach Vertrag unverzüglich, zeitnah oder in 14 bzw. 30 Tagen'],
        ['Systeme ohne Updates', 'Ausmustern oder separieren (muss)', 'In der Regel nur mit Zusatzschutz oder abgeschottet'],
        ['2-Faktor-Authentifizierung', 'In den Grundanforderungen nicht ausdrücklich gefordert', 'Je nach Vertrag Beispiel bei erhöhtem Risiko'],
        ['Firewall', 'Am Übergang ins Internet (muss)', 'Je nach Vertrag Beispiel oder Pflicht'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'cyber-was-zahlt-nicht-loesegeld-bussgeld-zahnarztpraxis': [
    {
      typ: 'tabelle', nach: 'start',
      titel: 'Ausschlüsse: in der Regel oder je nach Vertrag',
      spalten: ['Thema', 'Regelung'],
      zeilen: [
        ['Krieg, staatliche Angriffe', 'In der Regel ausgeschlossen'],
        ['Ausfall von öffentlichem Strom, Internet, Telefonnetz', 'In der Regel ausgeschlossen'],
        ['Vorsatz', 'In der Regel ausgeschlossen'],
        ['Personenschäden', 'In der Regel nicht versichert'],
        ['Lösegeld', 'Je nach Vertrag: ausgeschlossen, mit Zusatz oder Zustimmung, mitversichert'],
        ['Bußgelder', 'Je nach Vertrag: ausgeschlossen, nur im Ausland oder unter Vorbehalt'],
        ['Gefälschte Zahlungsanweisungen', 'Je nach Vertrag: ausgeschlossen, Zusatzbaustein oder Grunddeckung mit Grenzen'],
        ['Ausfall von IT-Dienstleister oder Cloud', 'Je nach Vertrag: eingeschlossen, Zusatzbaustein oder ausgeschlossen'],
        ['Bedienfehler', 'Je nach Vertrag'],
        ['Technische Störung ohne Angriff', 'Nur über Zusatzbausteine'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'cyberversicherung-zahnarztpraxis-braucht-man-das': [
    {
      typ: 'karten', nach: 'Was ist eine Cyberversicherung?',
      titel: 'Die drei Bereiche einer Cyberversicherung',
      karten: [
        { kopf: 'Eigenschäden', punkte: ['Kosten, um Daten und Programme wiederherzustellen', 'Hardware nur je nach Vertrag', 'Ertragsausfall je nach Vertrag in der Grunddeckung oder nur bei Vereinbarung'] },
        { kopf: 'Drittschäden', punkte: ['Schadenersatzansprüche anderer wegen eines Vermögensschadens, etwa von Patient*innen', 'Personenschäden in der Regel ausgeschlossen'] },
        { kopf: 'Service und Kosten', punkte: ['IT-Forensik', 'Meldepflichten prüfen, Betroffene benachrichtigen', 'Je nach Vertrag Notfallnummer, Krisendienstleister, Krisenkommunikation'] },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'tabelle', nach: 'Zahlt nicht schon die Inhalts- oder Elektronikversicherung?',
      titel: 'Daten nach einem Angriff: Welcher Vertrag zahlt?',
      spalten: ['Vertrag', 'Verschlüsselte oder gelöschte Daten'],
      zeilen: [
        ['Inhaltsversicherung', 'Daten sind keine Sachen; Daten nur nach einem versicherten Schaden am Datenträger, Schadprogramme ausgeschlossen'],
        ['Elektronikversicherung', 'Daten sind keine Sachen; Wiederherstellung nur nach einem versicherten Schaden am Datenträger oder an der Anlage'],
        ['Cyberversicherung', 'Kosten der Wiederherstellung in der Regel versichert'],
      ],
    },
  ],


  'pkv-oder-gkv-wechsel-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Wer darf als Zahnärztin oder Zahnarzt in die private Krankenversicherung?',
      titel: 'Wer kann zwischen PKV und GKV wählen?',
      spalten: ['Situation', 'Krankenversicherung'],
      zeilen: [
        ['Angestellt, auch in der Vorbereitungsassistenz, Gehalt bis zur Grenze', 'Versicherungspflicht in der gesetzlichen Kasse'],
        ['Angestellt, regelmäßiges Jahresgehalt über der Grenze (2026: 77.400 Euro)', 'versicherungsfrei: freiwillig gesetzlich oder privat'],
        ['Eigene Zahnarztpraxis, hauptberuflich selbstständig', 'nicht versicherungspflichtig: privat oder, nach ausreichender Vorversicherung, freiwillig gesetzlich'],
        ['Ab 55 eigentlich wieder versicherungspflichtig, vorher fünf Jahre nicht gesetzlich versichert', 'trotzdem versicherungsfrei, wenn du mindestens die Hälfte dieser Zeit versicherungsfrei, befreit oder selbstständig warst'],
      ],
    },
    {
      typ: 'ablauf', nach: 'Wie läuft der Wechsel als angestellte Zahnärztin oder angestellter Zahnarzt?',
      titel: 'Fiktives Beispiel: Wechsel bei 7.000 Euro Monatsgehalt',
      schritte: [
        { titel: 'Gehalt 2026', text: '12 × 7.000 Euro = 84.000 Euro, über der Grenze von 77.400 Euro' },
        { titel: 'Prüfung Folgejahr', text: 'Die Versicherungspflicht endet nur, wenn das Gehalt auch über der Grenze für 2027 liegt' },
        { titel: 'Hinweis der Kasse', text: 'Ohne Austritt binnen zwei Wochen geht es freiwillig gesetzlich weiter' },
        { titel: 'Ab 01.01.2027', text: 'Privat versichert, wenn der Austritt erklärt und die PKV nachgewiesen ist' },
      ],
      fuss: 'Annahme: Gehaltserhöhung in bestehender Stelle, festes Gehalt, zwölf Monatsgehälter.',
    },
  ],


  'krankentagegeld-praxisinhaber-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Wie hoch sollte das Krankentagegeld mit eigener Praxis sein?',
      titel: 'Was als Nettoeinkommen zählt',
      spalten: ['Grundlage', 'Obergrenze für das Tagegeld'],
      zeilen: [
        ['Musterbedingungen des PKV-Verbands', 'Nettoeinkommen aus dem Beruf, Durchschnitt der letzten zwölf Monate, wenn der Tarif nichts anderes vorsieht'],
        ['Beispiel: ein Vertrag für niedergelassene Zahnärzt*innen', '80 Prozent des Praxisumsatzes, in der Berufsausübungsgemeinschaft dein Anteil'],
        ['Beispiel: ein anderer Vertrag für Freiberufler*innen', '75 Prozent der Praxiseinnahmen der letzten zwölf Monate'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'ablauf', nach: 'Ab welchem Tag sollte das Krankentagegeld zahlen?',
      titel: 'Fiktives Beispiel: Was du bis zum Beginn selbst trägst',
      schritte: [
        { titel: 'Bedarf', text: '6.000 Euro im Monat, geteilt durch 30 Tage, ergibt 200 Euro Tagessatz' },
        { titel: 'Beginn ab dem 22. Tag', text: '21 Tage selbst tragen: 21 × 200 Euro = 4.200 Euro' },
        { titel: 'Beginn ab dem 43. Tag', text: '42 Tage selbst tragen: 42 × 200 Euro = 8.400 Euro' },
      ],
      fuss: 'Zahlung an jedem Kalendertag, auch am Wochenende, ohne Steuern.',
    },
  ],

  'pkv-im-alter-beitraege-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Was dämpft den Beitrag im Ruhestand?',
      titel: 'Was den Beitrag im Alter dämpft',
      karten: [
        { kopf: 'Alterungsrückstellung', punkte: ['Keine Erhöhung wegen des Älterwerdens allein', 'Anpassung nur bei veränderten Leistungen oder Lebenserwartung'] },
        { kopf: 'Gesetzlicher Zuschlag', punkte: ['10 Prozent in der Krankheitskostenvollversicherung, vom Jahr nach dem 21. bis zum Jahr des 60. Geburtstags', 'Ab 65 für Beitragserhöhungen, ab 80 zur Senkung'] },
        { kopf: 'Krankentagegeld endet', punkte: ['Mit dem Bezug von Altersrente, spätestens mit 65, wenn vereinbart', 'Sein Beitrag fällt weg'] },
        { kopf: 'Beitragsentlastungstarif', punkte: ['Vereinbarter Abzug vom Beitrag, in der Regel ab 67', 'Zusatzbeitrag läuft auch danach weiter'] },
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'tabelle', nach: 'Zahlt das Versorgungswerk einen Zuschuss zu meinem Beitrag?',
      titel: 'Wer zahlt im Ruhestand beim Beitrag mit?',
      spalten: ['Rente', 'Zuschuss zur Krankenversicherung'],
      zeilen: [
        ['Gesetzliche Rente, privat versichert', 'Ja, die Hälfte von allgemeinem Beitragssatz und durchschnittlichem Zusatzbeitrag auf die Rente, höchstens die Hälfte des Beitrags'],
        ['Rente aus dem Versorgungswerk, zum Beispiel Westfalen-Lippe', 'Nein, die Satzung (Stand Juli 2026) sieht keinen Zuschuss vor'],
        ['Angestellt bis zum Ruhestand', 'Arbeitgeberzuschuss endet mit der Beschäftigung'],
      ],
      fuss: 'Die Satzung deines Versorgungswerks kann abweichen.',
    },
  ],
  // Unfallversicherung (21.11.2026, Entwurf)
  'unfallversicherung-zahnaerzt-innen-braucht-man-das': [
    {
      typ: 'tabelle', nach: 'Was unterscheidet die Unfallversicherung von BU und Versorgungswerk?',
      titel: 'Vier Ebenen im Vergleich',
      spalten: ['', 'Private Unfallversicherung', 'BGW (gesetzlich)', 'Private BU', 'Versorgungswerk'],
      zeilen: [
        ['Zahlt bei', 'Unfällen, weltweit und rund um die Uhr', 'Arbeits- und Wegeunfällen, Berufskrankheiten', 'Krankheit, Körperverletzung, Kräfteverfall', 'Berufsunfähigkeit nach der Satzung'],
        ['Maßstab', 'Invaliditätsgrad (Gliedertaxe oder Leistungsfähigkeit)', 'Nach Satzung und Gesetz', 'Berufsunfähigkeit nach dem Vertrag', 'Satzung, zum Beispiel Aufgabe der Tätigkeit'],
        ['Für dich mit eigener Praxis', 'Wenn abgeschlossen', 'Nur bei freiwilliger Versicherung', 'Wenn abgeschlossen', 'Nach der Satzung'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'unfallversicherung-bgw-freiwillig-praxisinhaber-zahnaerzt-innen': [
    {
      typ: 'karten', nach: 'Bist du mit eigener Zahnarztpraxis gesetzlich unfallversichert?',
      titel: 'Wer in der Zahnarztpraxis bei der BGW versichert ist',
      karten: [
        { kopf: 'Angestelltes Team', punkte: ['Kraft Gesetzes versichert, auch angestellte Zahnärzt*innen'] },
        { kopf: 'Inhaberin oder Inhaber', punkte: ['Vom Gesetz nicht automatisch versichert', 'Freiwillige Versicherung auf Antrag möglich'] },
        { kopf: 'Mitarbeitende Ehe- oder eingetragene Lebenspartner*innen', punkte: ['Bei unentgeltlicher Mitarbeit freiwillige Versicherung möglich'] },
      ],
    },
    {
      typ: 'ablauf', nach: 'Welche Versicherungssumme ist sinnvoll?',
      titel: 'Fiktives Beispiel: 120.000 Euro Versicherungssumme',
      schritte: [
        { titel: 'Verletztengeld', text: '120.000 Euro geteilt durch 450 ergibt rund 266,67 Euro je Kalendertag' },
        { titel: 'Volle Rente', text: 'Zwei Drittel von 120.000 Euro ergeben 80.000 Euro im Jahr, rund 6.666,67 Euro im Monat' },
        { titel: 'Teilrente bei 30 Prozent Minderung', text: '30 Prozent der vollen Rente ergeben 24.000 Euro im Jahr, 2.000 Euro im Monat' },
      ],
    },
  ],
  'unfallversicherung-gliedertaxe-hand-finger-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Warum sind Hand und Finger für Zahnärzt*innen so wichtig?',
      titel: 'Drei Gliedertaxen im Vergleich',
      spalten: ['Körperteil', 'Musterbedingungen', 'Verbessert, ohne Berufsbezug (Beispiel)', 'Heilberufe, Zahnärzt*innen (Beispiel)'],
      zeilen: [
        ['Hand', '55 %', '65 %', '100 %'],
        ['Daumen', '20 %', '25 %', '60 %'],
        ['Zeigefinger', '10 %', '15 %', '60 %'],
        ['Anderer Finger', '5 %', '10 %', '30 %'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
    {
      typ: 'ablauf', nach: 'Wie viel macht eine Gliedertaxe für Heilberufe aus?',
      titel: 'Fiktives Beispiel: Zeigefinger, 200.000 Euro Summe',
      schritte: [
        { titel: 'Musterbedingungen', text: '10 Prozent von 200.000 Euro ergeben 20.000 Euro' },
        { titel: 'Verbesserte Gliedertaxe', text: '15 Prozent von 200.000 Euro ergeben 30.000 Euro' },
        { titel: 'Gliedertaxe für Heilberufe', text: '60 Prozent von 200.000 Euro ergeben 120.000 Euro' },
      ],
      fuss: 'Annahme: Zeigefinger vollständig funktionsunfähig, ohne Vorschädigung, mitwirkende Krankheit oder Progression.',
    },
  ],
  'unfallversicherung-nadelstich-infektion-zahnaerzt-innen': [
    {
      typ: 'tabelle', nach: 'Was regelt eine Infektionsklausel für Heilberufe?',
      titel: 'Nadelstich: Musterbedingungen und Heilberufe-Klausel',
      spalten: ['', 'Musterbedingungen allgemein', 'Musterbedingungen für Heilberufe'],
      zeilen: [
        ['Infektion versichert?', 'Grundsätzlich ausgeschlossen, Ausnahmen etwa bei nicht nur geringfügiger Unfallverletzung', 'Ja, wenn bei der Berufsausübung infiziert'],
        ['Kleiner Stich', 'Geringfügig, wenn er ohne Infektion keine ärztliche Behandlung bräuchte', 'Reicht, wenn mindestens die äußere Hautschicht durchtrennt ist'],
        ['Fristen für die Invalidität', '15 Monate', '39 Monate'],
      ],
      fuss: 'Dein Vertrag kann abweichen.',
    },
  ],
  'unfallversicherung-fristen-invaliditaet-zahnaerzt-innen': [
    {
      typ: 'ablauf', nach: 'Welche Fristen gelten für die Invaliditätsleistung?',
      titel: 'Nach dem Unfall: die Fristen der Musterbedingungen',
      schritte: [
        { titel: 'Nach dem Unfall', text: 'Unverzüglich zur Ärztin oder zum Arzt, Versicherer unterrichten' },
        { titel: 'Bis 15 Monate', text: 'Invalidität eingetreten, schriftlich ärztlich festgestellt und beim Versicherer geltend gemacht' },
        { titel: 'Nach Eingang der Nachweise', text: 'Versicherer erklärt bei der Invaliditätsleistung innerhalb von drei Monaten, ob und wie viel er zahlt, und zahlt dann binnen zwei Wochen' },
        { titel: 'Bis drei Jahre', text: 'Invaliditätsgrad kann jährlich neu bemessen werden' },
      ],
      fuss: 'Dein Vertrag kann längere Fristen vorsehen.',
    },
  ],
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function grafikHtml(g) {
  let innen = '';
  if (g.typ === 'tabelle') {
    const kopf = g.spalten.map((s) => `<th scope="col">${esc(s)}</th>`).join('');
    const zeilen = g.zeilen.map((z) => `<tr>${z.map((c, i) => (i === 0 ? `<th scope="row" data-label="${esc(g.spalten[0])}">${esc(c)}</th>` : `<td data-label="${esc(g.spalten[i])}">${esc(c)}</td>`)).join('')}</tr>`).join('');
    innen = `<div class="grafik-tabelle"><table><thead><tr>${kopf}</tr></thead><tbody>${zeilen}</tbody></table></div>`;
  } else if (g.typ === 'karten') {
    innen = `<ul class="grafik-karten">${g.karten.map((k, i) => `<li><p class="grafik-karte-kopf"><span class="grafik-nr" aria-hidden="true">${i + 1}</span>${esc(k.kopf)}</p><ul>${k.punkte.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></li>`).join('')}</ul>`;
  } else if (g.typ === 'ablauf') {
    innen = `<ol class="grafik-ablauf">${g.schritte.map((s) => `<li><p class="grafik-schritt-titel">${esc(s.titel)}</p><p>${esc(s.text)}</p></li>`).join('')}</ol>`;
  }
  return `<figure class="grafik grafik--${g.typ}"><figcaption class="grafik-titel">${esc(g.titel)}</figcaption>${innen}${g.fuss ? `<p class="grafik-fuss">${esc(g.fuss)}</p>` : ''}</figure>`;
}

// Remark-Plugin: setzt die Grafiken einer Seite ans Ende des genannten Abschnitts.
function text(node) {
  return (node.children || []).map((c) => (c.type === 'text' || c.type === 'inlineCode' ? c.value : text(c))).join('');
}
export function remarkGrafiken() {
  return (tree, file) => {
    const pfad = String(file.path || file.history?.[0] || '');
    const m = pfad.match(/situationen\/([^/]+)\.md$/);
    if (!m) return;
    const liste = grafiken[m[1]];
    if (!liste) return;
    const norm = (s) => s.replace(/\\/g, '').trim();
    for (const g of liste) {
      const html = { type: 'html', value: grafikHtml(g) };
      const kinder = tree.children;
      if (g.nach === 'start') {
        const erstes = kinder.findIndex((n) => n.type === 'heading' && n.depth === 2);
        kinder.splice(erstes < 0 ? kinder.length : erstes, 0, html);
        continue;
      }
      const idx = kinder.findIndex((n) => n.type === 'heading' && n.depth === 2 && norm(text(n)) === norm(g.nach));
      if (idx < 0) throw new Error(`Grafik "${g.titel}": Abschnitt "${g.nach}" nicht gefunden (${m[1]})`);
      let ende = kinder.findIndex((n, i) => i > idx && n.type === 'heading' && n.depth <= 2);
      if (ende < 0) ende = kinder.length;
      kinder.splice(ende, 0, html);
    }
  };
}
