import { GuideTranslation } from "@/types";

export const guideTranslations: Record<string, GuideTranslation> = {
  "find-apartment-munich": {
    title: "So findest du eine Wohnung",
    metaTitle: "So findest du eine Wohnung in München",
    summary:
      "In München suchen mehr Menschen eine Wohnung, als es Wohnungen gibt. Hier steht, wo du suchst, was du schickst, was ein Vermieter fragen darf und wie du nicht auf Betrug hereinfällst.",
    updates: [
      {
        id: "rent-index-2027",
        text: "Die Stadt erneuert ihren Mietspiegel alle zwei Jahre. Der aktuelle ist vom März 2025, für 2027 ist also ein neuer Durchschnittswert fällig.",
      },
      {
        id: "rent-reform",
        text: "Der Bundestag hat am 17. Dezember 2026 neue Regeln für möblierte Wohnungen, Kurzzeitmiete und Indexmieten beschlossen. Der Bundesrat muss noch abstimmen, und die Regeln würden nur für neue Verträge gelten.",
      },
    ],
    sections: [
      {
        id: "the-munich-market",
        title: "Wissen, was hier normal ist",
        answer:
          "Die durchschnittliche Kaltmiete liegt bei 15,38 Euro pro Quadratmeter, neue Inserate liegen oft darüber. Fang zwei bis drei Monate vor dem Umzug an zu suchen.",
        content: `**Kaltmiete** ist die Miete nur für die Wohnung. In der **Warmmiete** sind die Nebenkosten dabei, zum Beispiel Heizung und Wasser. Strom und Internet kommen meist noch dazu. Vergleiche Wohnungen nach der Warmmiete.

**Die Mietpreisbremse** begrenzt neue Mieten bis zum 31. Dezember 2029. Die Anfangsmiete darf höchstens 10 Prozent über der ortsüblichen Vergleichsmiete liegen. Die findest du mit dem [kostenlosen Rechner der Stadt](https://stadt.muenchen.de/infos/mietspiegel.html).

Die Mietpreisbremse gilt nicht für:

- Wohnungen, die nach dem 1. Oktober 2014 zum ersten Mal vermietet wurden
- die erste Vermietung nach einer umfassenden Modernisierung
- Vermietung zum vorübergehenden Gebrauch und Zimmer in Studierendenwohnheimen

Beruft sich der Vermieter auf eine Ausnahme, muss er dir das vor der Unterschrift sagen.`,
      },
      {
        id: "where-to-search",
        title: "An mehreren Stellen gleichzeitig suchen",
        answer:
          "Richte Benachrichtigungen auf zwei oder drei Portalen ein und antworte innerhalb weniger Stunden. Bewirb dich gleichzeitig für ein Wohnheim, denn die Wartezeit ist lang.",
        content: `- **WG-Gesucht:** die erste Adresse für ein Zimmer in einer Wohngemeinschaft (WG).
- **ImmobilienScout24:** das größte Portal, für ganze Wohnungen und möblierte Angebote.
- **Immowelt und Kleinanzeigen:** mehr private Vermieter. Sei bei Kleinanzeigen besonders vorsichtig.
- **Schwarze Bretter:** Aushänge der Unis haben Zimmer und Untermieten oft zuerst.
- **Wohnheime:** das Studierendenwerk hat mehr als 9.000 Plätze, im Schnitt für etwa 400,60 Euro im Monat. Im ersten Studienjahr kannst du dich ab 15. Mai für das Wintersemester und ab 15. November für das Sommersemester bewerben.

**Makler:** du zahlst nur, wenn du den Makler selbst beauftragt hast und er die Wohnung wegen deines Auftrags aufgenommen hat. Sonst zahlt der Vermieter. Einen Vorschuss darf ein Makler nie verlangen.

> Marokkanische Studierendengruppen haben Zimmer und Untermieten oft zuerst. Frag in [unserer Community](/community).`,
        subsections: [
          {
            id: "wg-vs-private",
            title: "WG oder eigene Wohnung?",
            content: `Für die meisten, die neu ankommen, ist eine **WG** der leichtere Einstieg. Sie kostet weniger, viele Zimmer sind möbliert, und es entscheiden die Mitbewohner, nicht eine Firma, die drei Gehaltsabrechnungen sehen will.

Eine **eigene Wohnung** bekommst du leichter, sobald du ein festes Einkommen hast. Auch eine Zwischenmiete für ein paar Monate ist ein guter Anfang, solange du dich dort anmelden kannst.`,
          },
        ],
      },
      {
        id: "your-application",
        title: "Eine vollständige Bewerbung schicken",
        answer:
          "Schreib eine kurze, persönliche Nachricht auf Deutsch und halte deine Unterlagen als ein PDF bereit. Sensible Unterlagen gibst du erst heraus, wenn sich der Vermieter für dich entschieden hat.",
        content: `**In die erste Nachricht** gehört: wer du bist, was du studierst oder arbeitest, wann du einziehen willst, wie viele Personen dort wohnen werden und warum es diese Wohnung sein soll.

**Was ein Vermieter verlangen darf, und wann:**

| Unterlage | Wann |
| --- | --- |
| Selbstauskunft | Wenn du die Wohnung willst |
| Einkommensnachweis | Erst wenn er dich ausgewählt hat |
| Bonitätsauskunft für Vermieter | Erst wenn er dich ausgewählt hat |
| Ausweis | Zum Ansehen, nicht zum Kopieren |

Fragen nach Staatsangehörigkeit, Schwangerschaft, Vorstrafen oder deinem früheren Vermieter kannst du leer lassen. Die erlaubten Fragen musst du ehrlich beantworten.

**Noch keine SCHUFA?** Die SCHUFA ist eine private Auskunftei, und bei deiner Ankunft weiß sie nichts über dich. Sag das offen und zeig stattdessen einen Kontoauszug, eine Gehaltsabrechnung oder eine Stipendienzusage. Schwärze, was der Vermieter nicht braucht. Deine kostenlose SCHUFA-Datenkopie darf er nicht verlangen.`,
        warning:
          "Schick niemandem eine Kopie deines Reisepasses, den du nicht getroffen hast. Mit solchen Kopien stehlen Betrüger Identitäten.",
      },
      {
        id: "viewing-and-deciding",
        title: "Erst besichtigen, dann zahlen",
        answer:
          "Zahle nichts, bevor du die Wohnung selbst gesehen und den Vertrag unterschrieben hast. Die Kaution ist erst fällig, wenn das Mietverhältnis beginnt.",
        content: `**Prüfe bei der Besichtigung:**

- Fenster, Heizung, Wasserdruck, Feuchtigkeit oder Schimmel
- welche Möbel und Geräte bleiben
- die Warmmiete, die Kaution und was in den Nebenkosten steckt
- ob du dich dort anmelden kannst

**Daran erkennst du Betrug:**

- der Eigentümer ist "im Ausland" und will dir die Schlüssel schicken
- die Miete ist viel zu niedrig für die Gegend
- du sollst vor der Besichtigung eine Kaution, eine "Reservierungsgebühr" oder eine Passkopie schicken
- jemand drängt dich, noch heute zu zahlen

Bist du noch im Ausland, ist ein Videoanruf ein guter erster Eindruck, aber keine Besichtigung. Buche zuerst etwas für den Übergang und entscheide dich, wenn du hier bist.`,
        warning:
          "Hast du schon an Betrüger gezahlt, ruf sofort deine Bank an, melde es dem Portal und [erstatte online Anzeige bei der Polizei](https://portal.onlinewache.polizei.de/de/by/).",
      },
      {
        id: "your-rental-contract",
        title: "Den Vertrag vor der Unterschrift lesen",
        answer:
          "Prüfe vier Dinge: die Warmmiete, die Kaution, die Kündigungsfrist und ob der Vertrag an einem festen Datum endet.",
        content: `- **Kaution:** höchstens drei Monatskaltmieten. Du kannst sie in drei Monatsraten zahlen, die erste zu Beginn des Mietverhältnisses. Nach dem Auszug bekommst du sie zurück, abzüglich berechtigter Forderungen.
- **Kündigungsfrist:** rund drei Monate bei einem unbefristeten Vertrag. Dein Brief muss spätestens am dritten Werktag eines Monats ankommen, damit dieser Monat zählt.
- **So kündigst du:** auf Papier, mit deiner Unterschrift. E-Mail und WhatsApp gelten nicht.
- **Befristeter Vertrag:** du kommst meist nicht früher heraus. Frag also, was passiert, wenn du musst.

Halte bei der Schlüsselübergabe jeden Kratzer in einem Übergabeprotokoll fest und mach Fotos. Unserer Erfahrung nach rettet das später deine Kaution.

Bitte am selben Tag um die Wohnungsgeberbestätigung. Du brauchst sie, um dich innerhalb von zwei Wochen [anzumelden](/guides/anmeldung-city-registration).`,
      },
      {
        id: "problems-and-help",
        title: "Hilfe holen, wenn etwas schiefgeht",
        answer:
          "Die Mietberatung der Stadt ist kostenlos. Frag dort, bevor du eine Forderung zahlst, die du nicht verstehst, oder auf deine Kaution verzichtest.",
        content: `- **Mietberatung der Stadt:** kostenlos, für Wohnungen in München. Franziskanerstraße 8, Telefon 089 233-40200.
- **Mieterverein München:** 120 Euro im Jahr, mindestens zwei Jahre, mit Rechtsberatung.
- **Rechtsberatung des Studierendenwerks:** kostenlos für Studierende, am Telefon.

**Die jährliche Nebenkostenabrechnung** muss innerhalb von 12 Monaten nach Ende des Abrechnungszeitraums bei dir sein. Danach kann der Vermieter meist nichts mehr nachfordern. Du hast dann 12 Monate Zeit, zu widersprechen.`,
      },
    ],
    resources: [
      {
        id: "res-apartment-1",
        title: "ImmobilienScout24",
        description: "Deutschlands größtes Mietportal",
      },
      {
        id: "res-apartment-2",
        title: "WG-Gesucht",
        description: "WG-Zimmer und Zwischenmieten",
      },
      {
        id: "res-apartment-3",
        title: "Wohnheime des Studierendenwerks",
        description: "Preise, Wartezeiten und Bewerbung",
      },
      {
        id: "res-apartment-5",
        title: "Mietberatung der Stadt München",
        description: "Kostenlose Beratung für Mieter in München",
      },
      {
        id: "res-apartment-4",
        title: "Kostenlose SCHUFA-Datenkopie",
        description: "Sieh nach, was die SCHUFA über dich gespeichert hat (Art. 15 DSGVO)",
      },
    ],
    dossier: {
      facts: [
        {
          id: "no-prepayment",
          value:
            "Zahle nichts, bevor du die Wohnung selbst gesehen und den Vertrag unterschrieben hast.",
        },
        {
          id: "deposit",
          value: "Die Kaution beträgt höchstens drei Monatskaltmieten, zahlbar in drei Raten.",
        },
        {
          id: "broker-fee",
          value: "Einen Makler zahlst du nur, wenn du ihn selbst beauftragt hast.",
        },
        {
          id: "registration",
          value: "Melde dich innerhalb von zwei Wochen nach dem Einzug an.",
        },
      ],
      documents: [
        {
          id: "cover-letter",
          label: "Kurzes Anschreiben",
          note: "Wer du bist, wie viele Personen einziehen und warum diese Wohnung.",
        },
        {
          id: "job-or-enrolment",
          label: "Immatrikulationsbescheinigung oder Angaben zum Job",
          note: "Wo du studierst, oder dein Beruf und Arbeitgeber.",
        },
        {
          id: "selbstauskunft",
          label: "Selbstauskunft",
          note: "Der Vermieter hat oft ein eigenes Formular.",
        },
        {
          id: "proof-of-income",
          label: "Einkommensnachweis",
          note: "Gehaltsabrechnung, Kontoauszug oder Stipendienzusage. Erst wenn du ausgewählt bist.",
        },
        {
          id: "tenant-credit-report",
          label: "Bonitätsauskunft für Vermieter",
          note: "Nur wenn es zu dir in Deutschland schon Daten gibt.",
        },
        {
          id: "passport-or-id",
          label: "Reisepass oder Personalausweis",
          note: "Zeig ihn persönlich. Schick keine Kopien.",
        },
      ],
    },
  },

  "first-30-days-munich": {
    title: "Deine ersten 30 Tage",
    metaTitle: "Deine ersten 30 Tage in München",
    summary:
      "Jedes Papier, das du in den ersten Wochen bekommst, öffnet dir das nächste. Geh diese Schritte der Reihe nach, dann verpasst du keine Frist.",
    sections: [
      {
        id: "before-you-land",
        title: "Diese Dinge vor der Reise vorbereiten",
        answer:
          "Kümmere dich um eine erste Adresse, die Krankenversicherung und Geld für den Anfang. Diese drei dauern vor Ort am längsten.",
        content: `- **Eine Adresse, an der du dich anmelden kannst.** Frag vor der Buchung, ob der Vermieter die Wohnungsgeberbestätigung unterschreibt. Ein Hotel oder Hostel gilt nicht als Einzug.
- **Krankenversicherung.** Studierende wählen eine gesetzliche Krankenkasse, die dann die Hochschule informiert. Für die Tage vor Semesterbeginn brauchst du außerdem eine Reisekrankenversicherung.
- **Ein Wohnheimplatz.** Bewirb dich so früh wie möglich. Oft wartest du mehrere Semester.
- **Deine Originale.** Geburtsurkunde, Schul- und Studienzeugnisse, mit beglaubigten Übersetzungen. Unserer Erfahrung nach bekommst du sie aus dem Ausland viel schwerer.
- **Geld für die ersten Wochen.** Kaution und erste Miete sind fällig, bevor dein Sperrkonto auszahlt.`,
      },
      {
        id: "register-address",
        title: "Deinen Wohnsitz anmelden",
        answer:
          "Buche einen Termin im Bürgerbüro, sobald du dein Einzugsdatum kennst. Du musst dich innerhalb von 14 Tagen nach dem Einzug anmelden.",
        content: `1. Lass dir die Wohnungsgeberbestätigung unterschreiben, wenn du die Schlüssel bekommst.
2. Buche einen Termin in einem der sechs Bürgerbüros. Ohne Termin geht es nicht.
3. Bring deinen Reisepass und die unterschriebene Bestätigung mit.
4. Heb die Meldebestätigung auf, die du bekommst. Banken und Ämter fragen danach.
5. Schreib noch am selben Tag deinen vollen Namen auf den Briefkasten. Die nächsten Papiere kommen per Post.

Alle Einzelheiten stehen in unserem [Guide zur Anmeldung](/guides/anmeldung-city-registration).`,
        warning: "Wer sich zu spät anmeldet, riskiert ein Bußgeld von bis zu 1.000 Euro.",
      },
      {
        id: "bank-and-sim",
        title: "Ein Konto eröffnen und eine SIM-Karte holen",
        answer:
          "Für Miete, Gehalt und Versicherung brauchst du ein Konto (IBAN), für fast jedes Formular eine deutsche Nummer.",
        content: `- **SIM-Karte:** fang mit Prepaid an. Zum Freischalten musst du deine Identität nachweisen, halte also deinen Reisepass bereit.
- **Bankkonto:** viele Banken fragen nach der Meldebestätigung. Wer sich rechtmäßig in der EU aufhält, kann ein Basiskonto verlangen, auch ohne feste Adresse.
- **Sperrkonto:** gib dem Anbieter deine neue IBAN, damit der monatliche Betrag ausgezahlt werden kann.

Mehr dazu in unserem Guide zu [Apps und Bankkonto](/guides/essential-apps-munich).`,
      },
      {
        id: "finish-enrolment",
        title: "Die Einschreibung abschließen, wenn du studierst",
        answer:
          "Die Frist steht in deinem Zulassungsbescheid. Meist hängt es an der Meldung der Krankenkasse oder am Semesterbeitrag.",
        content: `1. Bitte deine Krankenkasse, die digitale Meldung an deine Hochschule zu schicken.
2. Überweise den Semesterbeitrag mit dem genauen Verwendungszweck.
3. Lade die Unterlagen hoch, die im Zulassungsbescheid stehen, oder gib sie ab.
4. Lade deine Immatrikulationsbescheinigung herunter. Du brauchst sie für das Ticket und den Aufenthaltstitel.

Für die Einschreibung musst du nicht auf die Anmeldung warten. Siehe [dein erstes Semester](/guides/student-life-munich).`,
      },
      {
        id: "apply-permit",
        title: "Den Aufenthaltstitel beantragen",
        answer:
          "Stell den Antrag online, direkt nach der Anmeldung und auf jeden Fall, bevor dein Visum abläuft. Für den Antrag brauchst du keinen Termin.",
        content: `In München kann die Bearbeitung bis zu 10 Monate dauern. Wenn du den Antrag rechtzeitig stellst, bleibt dein Aufenthalt bis zur Entscheidung erlaubt.

Speichere die Bestätigungsseite als PDF, sobald du das Formular abgeschickt hast. Sie ist dein Nachweis für Arbeitgeber und andere Ämter.

EU-Bürger überspringen diesen Schritt. Alle anderen finden Unterlagen und Kosten in unserem [Guide zum Aufenthaltstitel](/guides/residence-permit-students).`,
        warning:
          "Läuft dein Visum vor dem Antrag ab, verlierst du diesen Schutz, und dein Aufenthalt ist möglicherweise nicht mehr erlaubt.",
      },
      {
        id: "open-letters",
        title: "Jeden Brief öffnen",
        answer:
          "In den Wochen nach der Anmeldung kommen mehrere Briefe. Mit manchen beginnt eine Frist, schau also alle ein bis zwei Tage in den Briefkasten.",
        content: `| Brief | Was du tust |
| --- | --- |
| Steuer-ID, nach etwa 2 bis 4 Wochen | Ein Leben lang aufheben. Dein Arbeitgeber braucht sie. |
| Rundfunkbeitrag | Antworten. Pro Wohnung zahlt nur eine Person. |
| Gesundheitskarte | Zu jedem Arztbesuch mitnehmen. |
| Ausländerbehörde | Schicken, was verlangt wird, bis zum Datum im Brief. |

Wie du antwortest, zeigt unser Guide zu [Briefen und Verträgen](/guides/letters-contracts-scams).`,
      },
      {
        id: "free-help",
        title: "Kostenlose Hilfe vor Ort holen",
        answer:
          "Das Welcome Center der Stadt in der Ruppertstraße 11 hilft bei Ämtern, Arbeit, Sprache und Wohnen. Du brauchst keinen Termin.",
        content: `**Öffnungszeiten:** Montag und Freitag 9 bis 13 Uhr, Dienstag und Donnerstag 9 bis 13 und 14 bis 17 Uhr, Mittwoch 10 bis 15 Uhr.

**Für längere Fälle, auch kostenlos:**

- **ab 27:** Migrationsberatung für erwachsene Zugewanderte (MBE)
- **unter 27:** Jugendmigrationsdienst (JMD)
- **für Studierende:** Sozial-, Rechts- und psychologische Beratung des Studierendenwerks

Ruf vorher an oder schreib, und frag, welche Sprachen dort gesprochen werden.`,
      },
    ],
    faqs: [
      {
        id: "faq-first-1",
        question:
          "Ich habe nur für zwei Monate eine Zwischenmiete. Muss ich mich trotzdem anmelden?",
        answer:
          "Wenn du nach München ziehst, ja: innerhalb von 14 Tagen dort, und noch einmal, wenn du weiterziehst. Es gibt eine Ausnahme für Menschen, die sonst im Ausland wohnen und nur eine Weile hier sind. Sie müssen sich nach drei Monaten anmelden. Wenn du zum Studieren oder Arbeiten gekommen bist, verlass dich nicht darauf, denn Aufenthaltstitel, Steuer-ID und Bankkonto bauen auf der Anmeldung auf.",
      },
      {
        id: "faq-first-2",
        question: "Ich finde innerhalb von 14 Tagen keinen Termin im Bürgerbüro. Was jetzt?",
        answer:
          "Buche den frühesten Termin, den du in einem der sechs Büros findest, und schau weiter nach freien Terminen. Heb einen Screenshot auf, der zeigt, dass du es versucht hast.",
      },
    ],
    resources: [
      {
        id: "res-first-1",
        title: "Welcome Center München",
        description: "Kostenlose Beratung für Neuankommende, ohne Termin",
      },
      {
        id: "res-first-2",
        title: "Migrationsberatung für Erwachsene (MBE)",
        description: "Adressen und Kontakte, ab 27 Jahren",
      },
      {
        id: "res-first-3",
        title: "Jugendmigrationsdienst (JMD)",
        description: "Adressen und Kontakte, unter 27 Jahren",
      },
    ],
    dossier: {
      facts: [
        { id: "register", value: "Melde dich innerhalb von 14 Tagen nach dem Einzug an." },
        {
          id: "permit",
          value: "Beantrage deinen Aufenthaltstitel, bevor dein Visum abläuft.",
        },
        {
          id: "help",
          value: "Kostenlose Hilfe ohne Termin: Welcome Center, Ruppertstraße 11.",
        },
      ],
      documents: [
        { id: "passport", label: "Reisepass, mit Visum, falls du eines gebraucht hast" },
        {
          id: "landlord-confirmation",
          label: "Wohnungsgeberbestätigung",
          note: "Unterschrieben, wenn du einziehst.",
        },
        { id: "admission", label: "Zulassungsbescheid oder Arbeitsvertrag" },
        { id: "insurance", label: "Nachweis der Krankenversicherung" },
        { id: "funds", label: "Finanzierungsnachweis", note: "Zum Beispiel dein Sperrkonto." },
        {
          id: "certificates",
          label: "Geburtsurkunde und Zeugnisse, mit Übersetzung",
          note: "Originale. Du brauchst sie vielleicht später für den Aufenthalt, einen Job oder eine Heirat.",
        },
      ],
      action: { title: "Termin im Bürgerbüro buchen" },
    },
  },

  "anmeldung-city-registration": {
    title: "So meldest du deinen Wohnsitz an",
    metaTitle: "So meldest du deinen Wohnsitz in München an",
    summary:
      "Mit der Anmeldung meldest du der Stadt deine Adresse. Sie ist kostenlos und gesetzlich vorgeschrieben, und deine Steuer-ID, dein Bankkonto und dein Aufenthaltstitel warten darauf.",
    sections: [
      {
        id: "when-to-register",
        title: "Prüfen, wann du dich anmelden musst",
        answer:
          "Melde dich innerhalb von 14 Tagen nach dem Einzug an. Vorher geht es nicht, denn die Stadt nimmt kein Datum in der Zukunft an.",
        content: `Das gilt auch, wenn du innerhalb Münchens umziehst, sogar in ein anderes Stockwerk im selben Haus.

**Als Einzug zählt,** wenn du ein Zimmer, eine Wohnung oder eine Zwischenmiete mietest und dort wohnst.

**Nicht als Einzug zählt** ein Aufenthalt im Hotel oder Hostel. Bist du nirgends in Deutschland gemeldet, musst du dich erst anmelden, wenn so ein Aufenthalt länger als drei Monate dauert.

**Zwei Ausnahmen für kurze Aufenthalte:** Bist du schon in Deutschland gemeldet, kannst du eine zweite Wohnung bis zu sechs Monate nutzen, ohne dich anzumelden. Wohnst du sonst im Ausland und bist nur eine Weile hier, musst du dich nach drei Monaten anmelden. Wenn du zum Studieren oder Arbeiten gekommen bist, melde dich innerhalb der 14 Tage an.`,
        warning: "Eine verspätete Anmeldung kann bis zu 1.000 Euro Bußgeld kosten.",
      },
      {
        id: "the-appointment",
        title: "Einen Termin buchen",
        answer:
          "Buche online auf stadt.muenchen.de. Du kannst jedes der sechs Bürgerbüros wählen, und keines nimmt dich ohne Termin an.",
        content: `Die sechs Büros sind Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee, Pasing und Ruppertstraße.

Wenn innerhalb deiner 14 Tage nichts frei ist:

1. Buche den frühesten Termin, den du siehst, egal in welchem Büro.
2. Heb einen Screenshot auf, der zeigt, dass du es rechtzeitig versucht hast.
3. Schau morgens noch einmal. Unserer Erfahrung nach tauchen abgesagte Termine dann wieder auf.

Zum Semesterstart im Oktober und April ist es am schwersten.`,
        subsections: [
          {
            id: "online-option",
            title: "Stattdessen online anmelden",
            content: `Das geht, wenn du **innerhalb Deutschlands umziehst** und einen deutschen Personalausweis oder eine eID-Karte für EU-Bürger mit aktivierter Online-Funktion hast. Es ist kostenlos auf [wohnsitzanmeldung.gov.de](https://wohnsitzanmeldung.gov.de).

Kommst du mit einem Reisepass aus dem Ausland, musst du persönlich hingehen.`,
          },
        ],
      },
      {
        id: "what-you-need",
        title: "Diese Unterlagen mitbringen",
        answer:
          "Du brauchst zwei Dinge: einen gültigen Reisepass oder Ausweis für jede Person und die Wohnungsgeberbestätigung. Bring Originale mit.",
        content: `**Wohnungsgeberbestätigung.** Wer dir die Wohnung gibt, muss sie innerhalb von zwei Wochen nach dem Einzug unterschreiben. Nimm das [Formular der Stadt](https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet). Dein Mietvertrag ersetzt sie nicht.

**Der Meldeschein.** Freiwillig, aber es spart Zeit, wenn du ihn zu Hause ausfüllst.

Familien, die zusammen einziehen, können ein Formular nutzen, und eine Person kann für alle hingehen. In einer WG geht jeder selbst. Jemand anderes kann für dich hingehen, mit unterschriebener Vollmacht, dem eigenen Ausweis und deinem Ausweis im Original.`,
        subsections: [
          {
            id: "landlord-refuses",
            title: "Wenn der Vermieter nicht unterschreibt",
            content: `Warte nicht auf ihn. Fülle die Erklärung zur fehlenden Wohnungsgeberbestätigung der Stadt aus, melde dich damit an und reiche die Bestätigung nach. Der Vermieter ist gesetzlich verpflichtet, sie dir zu geben.`,
          },
        ],
        warning:
          "Melde dich nie an einer Adresse an, an der du nicht wohnst. Wer eine Scheinadresse anbietet, riskiert bis zu 50.000 Euro Bußgeld.",
      },
      {
        id: "what-is-anmeldung",
        title: "Zum Termin gehen",
        answer:
          "Der Sachbearbeiter gibt deine Daten ein und du bekommst die Meldebestätigung sofort. Prüfe Namen und Adresse, bevor du gehst.",
        content: `Ein falscher Buchstabe im Namen kann dich bis in Steuer-ID, Bankkonto und Aufenthaltstitel verfolgen. Lass ihn gleich dort korrigieren.

Die Formulare sind auf Deutsch. Unserer Erfahrung nach helfen die Mitarbeiter auch, wenn dein Deutsch noch nicht reicht, und du kannst jemanden mitbringen.

Verlangt später jemand eine **Meldebescheinigung**, ist das ein eigenes Dokument. Als PDF ist sie über den Online-Dienst der Stadt kostenlos. Auf Papier kostet sie 5 Euro.`,
      },
      {
        id: "after-registration",
        title: "Auf die Steuer-ID warten",
        answer:
          "Nach der ersten Anmeldung in Deutschland kommt deine Steuer-ID in etwa zwei bis vier Wochen per Post. Die Nummer bleibt ein Leben lang gleich.",
        content: `- **Schreib deinen vollen Namen auf den Briefkasten.** Sonst geht der Brief zurück.
- **Sag deinem Arbeitgeber Bescheid,** wenn du vorher anfängst zu arbeiten. Er braucht sie für die erste Abrechnung.
- **Kommt sie nicht,** bitte das Bundeszentralamt für Steuern (BZSt) über das Online-Formular, sie noch einmal zu schicken.

Jetzt kannst du ein Konto eröffnen und [deinen Aufenthaltstitel beantragen](/guides/residence-permit-students). Auch ein Brief zum [Rundfunkbeitrag](/guides/letters-contracts-scams) wird kommen. Er ist echt, also antworte.

Beim nächsten Umzug meldest du die neue Adresse innerhalb von 14 Tagen an. Abmelden musst du dich nur, wenn du Deutschland verlässt.`,
      },
    ],
    resources: [
      {
        id: "res-anmeldung-1",
        title: "Termin im Bürgerbüro buchen",
        description: "Alle sechs Büros in einem Kalender",
      },
      {
        id: "res-anmeldung-2",
        title: "Formular Wohnungsgeberbestätigung",
        description: "Zum Unterschreiben für deinen Vermieter",
      },
    ],
    dossier: {
      facts: [
        { id: "deadline", value: "Innerhalb von 14 Tagen nach dem Einzug, nicht vorher." },
        {
          id: "cost",
          value: "Kostenlos. Die neue Adresse im Fahrzeugschein kostet 12,60 Euro.",
        },
        { id: "where", value: "In jedem der sechs Münchner Bürgerbüros, nur mit Termin." },
      ],
      documents: [
        {
          id: "valid-id",
          label: "Gültiger Reisepass oder Personalausweis",
          note: "Für jede Person, die du anmeldest, auch für Kinder.",
        },
        {
          id: "wohnungsgeberbestaetigung",
          label: "Wohnungsgeberbestätigung",
          note: "Unterschrieben. Fehlt sie, bring die Erklärung der Stadt mit.",
        },
        {
          id: "registration-form",
          label: "Meldeschein",
          note: "Spart Zeit, wenn du ihn zu Hause ausfüllst.",
        },
        {
          id: "power-of-attorney",
          label: "Vollmacht",
          note: "Nur wenn jemand für dich hingeht.",
        },
        {
          id: "vehicle-papers",
          label: "Zulassungsbescheinigung Teil I",
          note: "Nur wenn du ein Auto hast und dein Kennzeichen behältst.",
        },
      ],
      action: { title: "Termin im Bürgerbüro buchen" },
    },
  },

  "residence-permit-students": {
    title: "Dein Aufenthaltstitel fürs Studium",
    metaTitle: "Dein Aufenthaltstitel fürs Studium in München",
    summary:
      "Ohne EU-Staatsangehörigkeit brauchst du zum Studieren einen Aufenthaltstitel. Du beantragst ihn online und ohne Termin. Am wichtigsten ist, dass du ihn beantragst, bevor dein Visum abläuft.",
    sections: [
      {
        id: "do-you-need-one",
        title: "Prüfen, ob du einen Aufenthaltstitel brauchst",
        answer:
          "EU-Bürger brauchen keinen. Alle anderen schon, auch Staatsangehörige von Marokko, Algerien und Tunesien.",
        content: `| Du bist eingereist | Stell den Antrag |
| --- | --- |
| Mit einem nationalen Visum (D) | Bevor das Visum abläuft |
| Ohne Visum, zum Beispiel aus den USA, Großbritannien, Kanada oder Japan | Innerhalb von 90 Tagen nach der Einreise |

Melde zuerst deinen Wohnsitz an. Den Antrag stellst du dann bei der **Servicestelle für Zuwanderung und Einbürgerung**. Viele nennen sie noch Ausländerbehörde. Sie gehört zum KVR (Kreisverwaltungsreferat), ist aber nicht das Bürgerbüro.`,
        warning:
          "Stellst du den Antrag erst nach Ablauf des Visums, verlierst du das automatische Recht, bis zur Entscheidung zu bleiben.",
      },
      {
        id: "documents-needed",
        title: "Deine Unterlagen sammeln",
        answer:
          "Halte alle Unterlagen als PDF bereit, bevor du anfängst. Laut Behörde sind fehlende Unterlagen einer der Hauptgründe für Verzögerungen.",
        content: `**Die Krankenversicherung** muss mindestens ein Jahr gültig sein. Die Karte einer gesetzlichen Krankenkasse reicht. Eine Reiseversicherung reicht nicht.

**Das Foto** macht ein zertifiziertes Fotostudio oder eine Drogerie und schickt es digital an die Behörde. Du kannst auch den kostenpflichtigen Automaten in der Servicestelle nutzen.`,
        subsections: [
          {
            id: "proof-of-funds",
            title: "Sperrkonto und andere Finanzierungsnachweise",
            content: `Du musst 992 Euro im Monat nachweisen. Beim ersten Antrag reicht eines davon:

- ein Sperrkonto mit mindestens 11.904 Euro, das 992 Euro im Monat auszahlt. Der Betrag ist 2026 und 2027 gleich.
- eine Stipendienzusage
- eine Verpflichtungserklärung von jemandem, der für dich aufkommt
- eine notariell beglaubigte Erklärung deiner Eltern, mit Einkommensnachweisen der letzten drei Monate`,
          },
        ],
      },
      {
        id: "application-process",
        title: "Den Antrag online stellen",
        answer:
          "Fülle das Online-Formular der Stadt aus und lade deine Unterlagen hoch. Danach schreibt dir die Behörde mit einem Termin.",
        content: `1. Öffne das [Online-Formular](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index) und lade deine Unterlagen hoch, möglichst als PDF.
2. Speichere die Bestätigungsseite als PDF. Darin steht, dass dein bisheriges Visum oder dein Titel weiter gilt und du wie bisher arbeiten darfst.
3. Antworte, wenn die Behörde noch etwas braucht.
4. Geh zum Termin. Unserer Erfahrung nach hilft es, die Originale dabei zu haben.
5. Hol deine Karte (eAT) nach vier bis sechs Wochen ab oder lass sie dir schicken.
6. Prüfe deinen Namen, die Daten und das Zusatzblatt mit deinen Arbeitsregeln.

**Dauer:** die Stadt nennt bis zu 10 Monate. Die TUM rät ihren Studierenden, mit etwa einem Jahr zu rechnen.

**Kosten:** 100 Euro für den ersten Titel. Kostenlos ist er, wenn dein Stipendium aus deutschen öffentlichen Mitteln, von einer deutschen Stiftung oder aus einem EU-Programm kommt.`,
      },
      {
        id: "working-as-student",
        title: "Wissen, wie viel du arbeiten darfst",
        answer:
          "Du darfst 140 volle oder 280 halbe Tage pro Kalenderjahr arbeiten. Ein Tag mit bis zu vier Stunden zählt als halber.",
        content: `**Es gibt eine zweite Zählweise.** Eine Woche mit bis zu 20 Arbeitsstunden in der Vorlesungszeit kann als 2,5 Tage zählen. In den Semesterferien kann das jede Woche, egal wie viele Stunden du arbeitest. Es gilt Woche für Woche, was für dich günstiger ist.

**Das zählt nicht mit:**

- studentische Jobs an deiner Hochschule, zum Beispiel als HiWi oder Tutor
- Pflichtpraktika, die deine Studienordnung verlangt
- Urlaub und Krankheitstage

**Das zählt mit:** Arbeit in den Semesterferien und freiwillige Praktika, bezahlt oder nicht.

Das Konto beginnt jeden Januar neu, nicht mit der Verlängerung deines Titels. Führ selbst eine Liste deiner Arbeitstage.`,
        warning:
          "Wer ohne Erlaubnis mehr arbeitet, riskiert ein Bußgeld von bis zu 5.000 Euro und seinen Aufenthaltstitel.",
      },
      {
        id: "travel-while-waiting",
        title: "Reisen, während du wartest",
        answer:
          "Buche keine Reise nur mit der Online-Bestätigung. Ist dein Visum oder Titel abgelaufen, brauchst du für die Rückkehr eine Fiktionsbescheinigung.",
        content: `Eine **Fiktionsbescheinigung** bestätigt, dass dein Aufenthalt bis zur Entscheidung erlaubt ist. Es gibt zwei Arten:

| Art | Wer sie bekommt | Wiedereinreise |
| --- | --- | --- |
| Fortgeltungsfiktion (§ 81 Abs. 4) | Du hast den Antrag vor Ablauf von Visum oder Titel gestellt | Mit Reisepass und altem Titel mitführen |
| Erlaubnisfiktion (§ 81 Abs. 3) | Du bist ohne Visum gekommen und hast einen ersten Titel beantragt | Nicht erlaubt |

Frag rechtzeitig vor der Reise bei der Servicestelle danach, unter +49 89 233-96010. Nimm alle Papiere mit, auch bei Reisen im Schengen-Raum. Am sichersten reist du, solange deine Karte oder dein Visum noch gültig ist.`,
      },
      {
        id: "renewing-permit",
        title: "Rechtzeitig verlängern",
        answer:
          "Stell den Antrag online, bevor der Titel abläuft, mit demselben Formular. Die TUM rät ihren Studierenden, das ein Jahr vorher zu tun.",
        content: `Lade die aktuelle Fassung deiner Unterlagen hoch:

- Immatrikulationsbescheinigung
- Finanzierungsnachweis und Krankenversicherung
- Notenübersicht (Transcript of Records), ab dem 4. Semester
- ein Schreiben deiner Hochschule zu deinem Studienfortschritt, wenn du über der Regelstudienzeit bist

Es kostet 93 Euro, oder 96 Euro bei einer Verlängerung um höchstens drei Monate. Stellst du den Antrag rechtzeitig, gelten dein alter Titel und seine Arbeitsregeln bis zur Entscheidung weiter.

Willst du das Fach wechseln oder laufen deine Prüfungen schlecht, lies zuerst [diesen Guide](/guides/change-or-leave-studies).`,
      },
      {
        id: "permit-types",
        title: "Den richtigen Titel finden",
        answer:
          "Die meisten Studierenden brauchen die Aufenthaltserlaubnis zum Studium (§ 16b). Für andere Abschnitte gibt es eigene Titel.",
        content: `| Deine Situation | Titel |
| --- | --- |
| Zulassung zu einem Vollzeitstudium | Studium, § 16b. In München meist für drei Jahre. |
| Platz am Studienkolleg oder ein Sprachkurs, den deine Zulassung verlangt | Auch § 16b |
| Noch auf der Suche nach einem Studienplatz | Studienbewerbung, § 17. Bis zu neun Monate. |
| Studium abgeschlossen | [Jobsuche oder Arbeit](/guides/stay-after-graduation) |`,
      },
    ],
    faqs: [
      {
        id: "faq-permit-1",
        question: "Welchen Anbieter soll ich fürs Sperrkonto nehmen?",
        answer:
          "Vergleiche die Gebühren und wie lange die Eröffnung dauert. Fintiba und Expatrio sind Anbieter, die viele Studierende nutzen. Wir empfehlen keinen, und niemand bezahlt uns dafür. Prüfe vor der Überweisung, ob der Anbieter auf der Liste der deutschen Vertretung steht, die dein Visum bearbeitet.",
      },
      {
        id: "faq-permit-4",
        question: "Mein Titel läuft bald ab und die Behörde antwortet nicht. Was kann ich tun?",
        answer:
          "Prüfe, ob du die Bestätigung deines Online-Antrags hast, denn sie schützt deinen Aufenthalt. Brauchst du dringend ein Dokument, für eine Reise oder einen Job, ruf +49 89 233-96010 an und bitte um einen Notfalltermin. Bring einen Nachweis mit, warum es dringend ist.",
      },
    ],
    resources: [
      {
        id: "res-permit-1",
        title: "Aufenthaltserlaubnis zum Studium (München)",
        description: "Voraussetzungen, Unterlagen und das Online-Formular",
      },
      {
        id: "res-permit-4",
        title: "Arbeitsregeln für internationale Studierende (München)",
        description: "Was zu den 140 Tagen zählt",
      },
      {
        id: "res-permit-3",
        title: "TUM für internationale Studierende",
        description: "Beratung zu Visum und Aufenthalt für TUM-Studierende",
      },
    ],
    dossier: {
      facts: [
        {
          id: "apply-before-expiry",
          value:
            "Stell den Antrag, bevor Visum oder Titel abläuft. Dann bleibt dein Aufenthalt erlaubt.",
        },
        {
          id: "online-application",
          value: "Online, ohne Termin. Melde zuerst deinen Wohnsitz an.",
        },
        { id: "fees", value: "100 Euro für den ersten Titel, 93 Euro für eine Verlängerung." },
        { id: "blocked-account", value: "Aufs Sperrkonto gehören mindestens 11.904 Euro." },
        { id: "processing-time", value: "Bis zu 10 Monate, manchmal länger." },
      ],
      documents: [
        { id: "application-form", label: "Ausgefüllter Antrag" },
        { id: "passport", label: "Gültiger Reisepass" },
        {
          id: "biometric-photo",
          label: "Biometrisches Foto, digital übermittelt",
          note: "Vom zertifizierten Studio, aus der Drogerie oder vom Automaten in der Behörde.",
        },
        { id: "admission", label: "Zulassungsbescheid oder Immatrikulationsbescheinigung" },
        {
          id: "health-insurance",
          label: "Nachweis der Krankenversicherung",
          note: "Mindestens ein Jahr gültig. Keine Reiseversicherung.",
        },
        {
          id: "proof-of-funds",
          label: "Finanzierungsnachweis",
          note: "Sperrkonto, Stipendium, Verpflichtungserklärung oder Eltern.",
        },
        {
          id: "entry-visa",
          label: "Dein Einreisevisum",
          note: "Nur wenn du eines gebraucht hast.",
        },
        {
          id: "transcripts",
          label: "Notenübersicht (Transcript of Records)",
          note: "Für eine Verlängerung ab dem 4. Semester.",
        },
      ],
      action: { title: "Online beantragen" },
    },
  },

  "change-or-leave-studies": {
    title: "Studium wechseln oder abbrechen, ohne den Aufenthalt zu verlieren",
    summary:
      "Dein Aufenthaltstitel hängt an deinem Studium. Wenn du wechseln willst oder deine Prüfungen schlecht laufen, sprich mit der Ausländerbehörde, bevor etwas endgültig ist.",
    sections: [
      {
        id: "check-your-permit",
        title: "Prüfen, woran dein Titel gebunden ist",
        answer:
          "Schau auf das Zusatzblatt zu deiner Karte. Es kann deinen Titel an einen Studiengang oder eine Hochschule binden.",
        content: `- **Ist er an deine Einschreibung gebunden,** beantrage einen neuen Titel, bevor du offiziell exmatrikuliert bist. Das rät die TUM ihren Studierenden.
- **Ist er es nicht,** musst du die Ausländerbehörde trotzdem informieren. Sie entscheidet dann, ob dein Titel bleibt, geändert oder zurückgenommen wird.

EU-Bürger brauchen keinen Aufenthaltstitel. Für sie zählen nur die Teile zu Versicherung, Wohnen und BAföG.`,
      },
      {
        id: "change-course",
        title: "Fach oder Hochschule wechseln",
        answer:
          "Ein Wechsel ist meist einmal möglich, bevor dein 4. Semester beginnt. Danach geht es nur in Ausnahmefällen. Die Ausländerbehörde muss zustimmen.",
        content: `| Wann | Was möglich ist |
| --- | --- |
| Neuer Schwerpunkt im selben Fach | Keine besondere Zustimmung nötig |
| Vor dem 4. Semester | Ein Wechsel ist meist möglich |
| Ab dem 4. Semester | Nur mit guten Gründen und wenn du insgesamt in 10 Jahren fertig werden kannst |

1. Hol dir den Zulassungsbescheid für das neue Studium.
2. Schick ihn mit deiner Notenübersicht an die Ausländerbehörde. Ab dem 4. Semester kommen deine Gründe, dein Studienplan und ein Schreiben über anerkannte Leistungen dazu.
3. Ab dem 4. Semester wartest du auf die Zustimmung, bevor du dich einschreibst.
4. Melde den Wechsel spätestens 14 Tage nach der neuen Einschreibung.

Das kostet 50 Euro, zusammen mit einer Verlängerung bis zu 93 Euro. Ziehst du in eine andere Stadt, melde dich zuerst dort an. Dann ist die Behörde dieser Stadt für dich zuständig.`,
      },
      {
        id: "about-to-fail",
        title: "Handeln, bevor du endgültig durchfällst",
        answer:
          "Solange du eingeschrieben bist, hast du die meisten Möglichkeiten. Lass dich beraten, sobald eine Prüfung darüber entscheidet, ob du bleiben kannst.",
        content: `In Deutschland darfst du Prüfungen nur begrenzt oft wiederholen. Sind die Versuche aufgebraucht, hast du endgültig nicht bestanden und wirst exmatrikuliert.

1. **Frag die Fachstudienberatung,** welche Versuche und Fristen du noch hast und ob Krankheit sie verlängern kann.
2. **Such jetzt nach einem anderen Studium.** Nach dem endgültigen Nichtbestehen kannst du im selben oder einem eng verwandten Fach meist nicht weitermachen. Frag die neue Hochschule, nur sie kann es dir sagen.
3. **Sprich mit der Ausländerbehörde** über deine Möglichkeiten, bevor der Bescheid kommt.
4. **Hol dir Rechtsberatung,** wenn du einen Bescheid für falsch hältst. Die Frist für den Widerspruch steht im Brief.`,
      },
      {
        id: "after-exmatriculation",
        title: "Wenn du schon exmatrikuliert bist",
        answer:
          "Sag der Ausländerbehörde sofort Bescheid. Das ist gesetzlich vorgeschrieben, denn der Grund für deinen Aufenthalt ist weggefallen.",
        content: `Klär den Rest noch in derselben Woche:

- **Krankenversicherung:** ruf deine Krankenkasse an. Der Studierendentarif hängt an der Einschreibung.
- **Job:** sag deinem Arbeitgeber Bescheid. Ein Werkstudentenvertrag geht nur mit Einschreibung.
- **BAföG:** melde es sofort, sonst musst du Geld zurückzahlen.
- **Wohnheim:** frag, wie lange du bleiben kannst. Laut TUM sind es für Ehemalige meist drei Monate nach der nächsten Prüfung der Einschreibung im Mai oder November.
- **Papiere:** lade Exmatrikulationsbescheinigung und Notenübersicht herunter, solange dein Zugang noch funktioniert.`,
        warning:
          "Wer die Behörde nicht informiert, muss laut Stadt mit Folgen für den Aufenthalt rechnen. Es kann sogar strafbar sein.",
      },
      {
        id: "other-permits",
        title: "In Ausbildung oder Arbeit wechseln",
        answer:
          "Ohne Abschluss kannst du nicht in jeden Titel wechseln, aber manche Wege sind offen. Die Behörde entscheidet im Einzelfall.",
        content: `Die Stadt nennt diese Wege:

- **Eine Ausbildung** in einem Mangelberuf, an einer Schule oder im Betrieb. Pflege und viele Handwerksberufe sind Beispiele.
- **Ein Titel, auf den du einen Anspruch hast,** zum Beispiel in manchen Familienfällen, oder eine Blaue Karte EU, wenn du schon einen anerkannten Abschluss und einen passenden Job hast.

Steht dein Plan nicht auf dieser Liste, frag trotzdem. Und zwar, bevor du einen Vertrag unterschreibst oder deinen Studienplatz aufgibst.

Hast du dein Studium abgeschlossen, gelten andere Regeln. Siehe [Bleiben nach dem Abschluss](/guides/stay-after-graduation).`,
      },
      {
        id: "get-advice",
        title: "Früh und kostenlos beraten lassen",
        answer:
          "Du bist nicht die erste Person, der das passiert. Sprich mit jemand Neutralem, bevor du dir einredest, dass alles vorbei ist.",
        content: `- **Ausländerbehörde:** [Kontaktformular](https://service.muenchen.de/intelliform/forms/01/02/02/abhkontakt/index) oder +49 89 233-96010. Frag nach einer Beratung zu deinen Möglichkeiten zu bleiben.
- **Rechtsberatung des Studierendenwerks:** kostenlos, nur am Telefon, +49 151 25734975. Dienstag 10 bis 13 Uhr, Mittwoch und Donnerstag 15 bis 18 Uhr.
- **Psychologische Beratung des Studierendenwerks:** kostenlos und vertraulich.
- **Allgemeine Studienberatung** deiner Hochschule, wenn du am Fach zweifelst und nicht am Studieren.

In einer seelischen Krise erreichst du die Krisendienste Bayern unter 0800 655 3000, kostenlos, Tag und Nacht.`,
      },
    ],
    resources: [
      {
        id: "res-change-1",
        title: "Studienabbruch: was die Stadt sagt",
        description: "Deine Meldepflicht und deine Möglichkeiten",
      },
      {
        id: "res-change-2",
        title: "Endgültig nicht bestanden an der TUM",
        description: "Was dann passiert und wen du fragst",
      },
      {
        id: "res-change-3",
        title: "Kostenlose Rechtsberatung für Studierende",
        description: "Studierendenwerk, am Telefon",
      },
    ],
    dossier: {
      facts: [
        {
          id: "tell-office",
          value:
            "Melde einen Wechsel innerhalb von 14 Tagen nach der neuen Einschreibung, eine Exmatrikulation sofort.",
        },
        {
          id: "fourth-semester",
          value: "Vor dem 4. Semester ist meist ein Wechsel möglich. Später nur als Ausnahme.",
        },
        { id: "change-fee", value: "Die Änderung des Titels kostet 50 Euro." },
        {
          id: "who-to-call",
          value: "Ausländerbehörde: +49 89 233-96010. Kostenlose Rechtsberatung: +49 151 25734975.",
        },
      ],
      documents: [
        { id: "new-admission", label: "Zulassungsbescheid für das neue Studium" },
        { id: "transcript", label: "Bisherige Notenübersicht" },
        {
          id: "reasons",
          label: "Deine Gründe für den Wechsel, schriftlich",
          note: "Ab dem 4. Semester.",
        },
        {
          id: "study-plan",
          label: "Plan für den Rest deines Studiums",
          note: "Ab dem 4. Semester.",
        },
        {
          id: "credits",
          label: "Schreiben über anerkannte Leistungen",
          note: "Ab dem 4. Semester, von der neuen Hochschule.",
        },
      ],
      action: { title: "Ausländerbehörde kontaktieren" },
    },
  },

  "student-health-insurance": {
    title: "Krankenversicherung und Arztbesuch im Studium",
    summary:
      "Ohne Krankenversicherung kannst du dich an keiner deutschen Hochschule einschreiben, und eine Entscheidung am Anfang ist endgültig. Hier steht, was du brauchst, was es kostet und was du tust, wenn du krank bist.",
    updates: [
      {
        id: "care-rate-2027",
        text: "Die Pflegeversicherung steigt von 35,91 auf 38,48 Euro im Monat, wenn du 23 oder älter bist und keine Kinder hast. Für alle anderen bleibt es bei 30,78 Euro.",
      },
      {
        id: "pharmacy-2027",
        text: "In der Apotheke zahlst du pro verschriebenem Medikament mindestens 7,50 und höchstens 15 Euro, statt 5 bis 10 Euro.",
      },
    ],
    sections: [
      {
        id: "how-it-works",
        title: "Das richtige System wählen",
        answer:
          "Bist du unter 30 und eingeschrieben, bist du normalerweise gesetzlich versichert, zum Studierendentarif. Du wählst die Krankenkasse, nicht das System.",
        content: `- **Die gesetzliche Krankenversicherung** läuft über Krankenkassen, die keinen Gewinn machen, etwa TK, AOK, Barmer oder DAK. Sie dürfen dich nicht wegen Alter oder Gesundheit ablehnen.
- **Die private Krankenversicherung** ist ein Vertrag mit einem Unternehmen. Der Preis hängt von Alter und Gesundheit ab, und oft zahlst du den Arzt erst selbst und holst dir das Geld zurück.`,
        subsections: [
          {
            id: "insured-abroad",
            title: "Wenn du in einem anderen Land versichert bist",
            content: `Studierende aus der EU können meist zu Hause versichert bleiben und nutzen ihre Europäische Krankenversicherungskarte (EHIC). Mit einigen anderen Ländern gibt es Abkommen, die Studierende einschließen, zum Beispiel mit der Türkei und Tunesien.

Bist du in einem anderen Land außerhalb der EU versichert, frag eine deutsche Krankenkasse **schriftlich**, ob dein Schutz zählt, bevor du dich darauf verlässt. Eine Reiseversicherung zählt nicht, weder für die Hochschule noch für den Aufenthaltstitel.

> Das gilt auch für eine marokkanische Versicherung. Frag eine deutsche Krankenkasse schriftlich, bevor du dich darauf verlässt.`,
          },
        ],
      },
      {
        id: "before-you-enrol",
        title: "Vor der Einschreibung versichern",
        answer:
          "Melde dich bei einer gesetzlichen Krankenkasse an und bitte sie, deine Hochschule zu informieren. Mach das mindestens zwei Wochen vor Semesterbeginn.",
        content: `1. Wähle eine gesetzliche Krankenkasse. Bei den meisten kannst du dich schon vor der Ankunft online anmelden.
2. Nenn ihr den Namen deiner Hochschule. Die Nummer der TUM dafür ist H0001558.
3. Die Krankenkasse schickt eine digitale Meldung. Du gibst kein Papier ab.

Diese Meldung brauchst du auch, wenn du privat oder in einem anderen EU-Land versichert bist. Jede gesetzliche Krankenkasse meldet dann kostenlos, dass du befreit bist.

**Kommst du vor Semesterbeginn an,** brauchst du eine Reisekrankenversicherung vom Tag der Ankunft bis zum Beginn deiner Studierendenversicherung.`,
      },
      {
        id: "what-it-costs",
        title: "Wissen, was es kostet",
        answer:
          "Rechne mit rund 140 bis 160 Euro im Monat. Die Leistungen sind fast überall gleich, vergleiche also Zusatzbeitrag und Service.",
        content: `| Teil | Pro Monat |
| --- | --- |
| Krankenversicherung | 87,38 Euro, überall gleich |
| Zusatzbeitrag | Legt jede Krankenkasse selbst fest |
| Pflegeversicherung, unter 23 oder mit Kind | 30,78 Euro |
| Pflegeversicherung, ab 23 ohne Kinder | 38,48 Euro ab Januar 2027 |

Du bist 12 Monate an deine Krankenkasse gebunden. Danach kannst du wechseln, und die neue Kasse kündigt den alten Vertrag für dich.`,
        warning:
          "Bist du zwei Monate im Rückstand, kann dein Schutz auf Notfälle schrumpfen, während die Schulden wachsen. Ruf deine Krankenkasse an, bevor du eine Zahlung verpasst.",
      },
      {
        id: "public-or-private",
        title: "Zweimal nachdenken, bevor du dich privat versicherst",
        answer:
          "In den ersten drei Monaten kannst du dich von der gesetzlichen Versicherung befreien lassen. Die TUM rät Studierenden davon ab.",
        content: `Eine private Versicherung kann mit 22 günstiger aussehen. Aber die Beiträge steigen mit Alter und Krankheit, viele billige Tarife lassen wichtige Behandlungen aus, und die Ausländerbehörde akzeptiert private Tarife nur bei ausreichendem Schutz.

Drängt dich jemand zu einer schnellen Unterschrift, frag erst eine gesetzliche Krankenkasse oder das Studierendenwerk. Beides ist kostenlos.`,
        subsections: [
          {
            id: "turning-30",
            title: "Wenn du 30 oder älter bist",
            content: `Der Studierendentarif endet mit dem Semester, in dem du 30 wirst. Danach kannst du meist als freiwilliges Mitglied bleiben, das kostet mehr.

Fängst du erst mit 30 oder später an zu studieren oder promovierst du, gilt der Studierendentarif nicht. Dann kommst du womöglich schwer in die gesetzliche Versicherung. Frag also eine Krankenkasse, bevor du umziehst.`,
          },
        ],
        warning: "Diese Befreiung kannst du nicht zurücknehmen, solange du studierst.",
      },
      {
        id: "seeing-a-doctor",
        title: "Zum Arzt gehen",
        answer:
          "Geh zuerst zum Hausarzt und nimm deine Gesundheitskarte mit. Gesetzlich versichert zahlst du für einen normalen Besuch nichts.",
        content: `- **Such dir einen Hausarzt, solange du gesund bist.** Viele Praxen nehmen nur zu bestimmten Zeiten neue Patienten auf. Doctolib zeigt freie Termine und lässt dich nach Sprache filtern.
- **Zum Facharzt** brauchst du eine Überweisung vom Hausarzt.
- **In der Apotheke** zahlst du 10 Prozent des Preises für ein verschriebenes Medikament, ab Januar 2027 mindestens 7,50 und höchstens 15 Euro. Du zahlst nie mehr, als das Medikament kostet.
- **Zu krank zum Arbeiten?** Sag deinem Arbeitgeber am ersten Tag Bescheid. Nach drei Tagen brauchst du eine Krankschreibung, der Arbeitgeber darf sie auch früher verlangen.
- **Zu krank für eine Prüfung?** Geh noch am selben Tag zum Arzt und schau in deine Prüfungsordnung. Manche Fakultäten wollen ihr eigenes Formular.`,
        subsections: [
          {
            id: "specialist-appointments",
            title: "Wenn kein Facharzt einen Termin hat",
            content: `Die Terminservicestelle findet einen für dich, normalerweise innerhalb von vier Wochen. Ruf 116117 an oder nutze die Website. Du brauchst eine Überweisung, außer für Augenärzte und Frauenärzte. Die Praxis kannst du dir nicht aussuchen.`,
          },
        ],
      },
      {
        id: "emergencies",
        title: "Wissen, wen du im Notfall anrufst",
        answer:
          "Lebensgefahr: 112. Es kann nicht warten, bis die Praxis öffnet: 116117. Seelische Krise: 0800 655 3000.",
        content: `| Nummer | Wofür |
| --- | --- |
| 112 | Rettungsdienst und Feuerwehr |
| 116117 | Ärztlicher Bereitschaftsdienst, Tag und Nacht |
| 0800 655 3000 | Krisendienste Bayern: bei jeder seelischen Krise, kostenlos, Tag und Nacht, mit Dolmetschern |
| 0800 1110111 | TelefonSeelsorge: jemand zum Reden, kostenlos und anonym |
| 030 443 509 821 | MuTeS: muslimisches Seelsorgetelefon, Tag und Nacht |`,
        subsections: [
          {
            id: "mental-health",
            title: "Wenn du dich depressiv, allein oder überfordert fühlst",
            content: `Du musst nicht in Gefahr sein, um anzurufen. Der Krisendienst und die TelefonSeelsorge sind auch bei Einsamkeit, Panik und Prüfungsstress da.

Hilfe zu holen ist vertraulich. Ärzte und Hilfetelefone dürfen weder deiner Hochschule noch deiner Familie noch der Ausländerbehörde etwas sagen. Auch das Studierendenwerk bietet kostenlose psychologische Beratung an, und du brauchst keine Diagnose.`,
          },
        ],
      },
    ],
    faqs: [
      {
        id: "faq-insurance-2",
        question: "Ersetzt mein Werkstudentenjob die Studierendenversicherung?",
        answer:
          "Nein. Als Werkstudent zahlst du vom Lohn keine Beiträge zur Krankenversicherung, also zahlst du deine Studierendenversicherung selbst weiter. Arbeitest du in der Vorlesungszeit regelmäßig mehr als 20 Stunden pro Woche, giltst du womöglich als normaler Arbeitnehmer, und deine Beiträge ändern sich. Sprich mit deiner Krankenkasse, bevor du unterschreibst.",
      },
      {
        id: "faq-insurance-4",
        question: "Kann ich mit einem Arzt Arabisch oder Französisch sprechen?",
        answer:
          "Oft ja. Filtere auf Doctolib nach Sprache oder bitte deine Krankenkasse um Hilfe bei der Suche. Unserer Erfahrung nach hilft es, Beschwerden, Medikamente und Allergien vor dem Besuch auf Deutsch aufzuschreiben. Loubna, unsere Gesundheitsassistentin, hilft dir bei so einer Notiz.",
      },
    ],
    resources: [
      {
        id: "res-insurance-1",
        title: "Alle gesetzlichen Krankenkassen und ihre Zusatzbeiträge",
        description: "Offizielle Liste des GKV-Spitzenverbands",
      },
      {
        id: "res-insurance-2",
        title: "116117 auf Englisch",
        description: "Bereitschaftsdienst und Praxen, in denen Englisch gesprochen wird",
      },
      {
        id: "res-insurance-3",
        title: "Krisendienste Bayern",
        description: "Kostenlose Hilfe in Krisen, Tag und Nacht",
      },
      {
        id: "res-insurance-4",
        title: "Beratung des Studierendenwerks",
        description: "Kostenlose psychologische, soziale und rechtliche Beratung",
      },
    ],
    dossier: {
      facts: [
        {
          id: "notice",
          value:
            "Lass die Krankenkasse deine Hochschule zwei Wochen vor Semesterbeginn informieren.",
        },
        { id: "cost", value: "Rund 140 bis 160 Euro im Monat, je nach Krankenkasse und Alter." },
        {
          id: "no-way-back",
          value:
            "Eine Befreiung von der gesetzlichen Versicherung ist im Studium nicht rückgängig zu machen.",
        },
        {
          id: "on-call",
          value: "Lebensgefahr: 112. Kann nicht warten: 116117. Seelische Krise: 0800 655 3000.",
        },
      ],
      documents: [
        { id: "passport", label: "Reisepass oder Personalausweis" },
        {
          id: "admission",
          label: "Zulassungsbescheid",
          note: "Die Krankenkasse braucht den Namen der Hochschule und den Semesterbeginn.",
        },
        {
          id: "address",
          label: "Deine Adresse in Deutschland",
          note: "Die Gesundheitskarte kommt per Post. Sag der Kasse Bescheid, wenn du umziehst.",
        },
        {
          id: "travel-insurance",
          label: "Reisekrankenversicherung für die ersten Wochen",
          note: "Nur wenn du vor Beginn deiner Studierendenversicherung ankommst.",
        },
        {
          id: "foreign-cover",
          label: "EHIC oder Anspruchsbescheinigung",
          note: "Nur wenn du in einem anderen Land versichert bleibst.",
        },
      ],
      action: { title: "Gesetzliche Krankenkassen vergleichen" },
    },
  },

  "student-life-munich": {
    title: "Dein erstes Semester",
    metaTitle: "Dein erstes Semester in München",
    summary:
      "Was du vor Vorlesungsbeginn an TUM, LMU oder Hochschule München klärst: Einschreibung, Gebühren, Ticket, Portale und wer dir hilft.",
    updates: [
      {
        id: "ticket-2027",
        text: "Das Studierendenticket für ganz Deutschland steigt von 43 auf 46,80 Euro im Monat.",
      },
      {
        id: "tum-tuition-2027",
        text: "Die TUM erhöht die Studiengebühren für Nicht-EU-Studierende, die ab dem Wintersemester 2027/28 anfangen. Bist du schon eingeschrieben, bleibt dein Satz gleich.",
      },
    ],
    sections: [
      {
        id: "enrollment-and-id",
        title: "Rechtzeitig einschreiben und zahlen",
        answer:
          "Unterlagen und Frist stehen in deinem Zulassungsbescheid. Meist hängt es an der Meldung der Krankenkasse oder an einer späten Zahlung.",
        content: `**Der Semesterbeitrag** beträgt 97 Euro an TUM, LMU und Hochschule München (HM). Alle zahlen ihn, in jedem Semester. Du zahlst ihn auch für die Rückmeldung.

**Für das Sommersemester 2027 zahlst du bis:**

| Hochschule | Frist |
| --- | --- |
| LMU | 8. Februar 2027 |
| HM | 14. Februar 2027 |
| TUM | 15. Februar 2027 |

Nimm genau den Verwendungszweck aus deinem Portal und zahle ein paar Tage früher.

**Dein Studierendenausweis** ist Ausweis, Bibliothekskarte und Nachweis in der Mensa. Er ist kein Ticket für den Nahverkehr.`,
        warning:
          "Verpasst du die Frist für die Rückmeldung, kannst du deinen Studienplatz verlieren.",
      },
      {
        id: "tuition",
        title: "Prüfen, ob du Studiengebühren zahlst",
        answer:
          "Das hängt von deiner Hochschule und deiner Staatsangehörigkeit ab. EU-Bürger zahlen für reguläre Studiengänge keine Studiengebühren.",
        content: `**Für Studierende von außerhalb der EU und des EWR, pro Semester:**

| Hochschule | Bachelor | Master |
| --- | --- | --- |
| LMU | Keine | Keine |
| HM, erste Einschreibung ab Winter 2026/27 | 500 Euro | 700 Euro |
| TUM, Beginn ab Winter 2024/25 | Meist 2.000 oder 3.000 Euro | Meist 4.000 oder 6.000 Euro |
| TUM, Beginn ab Winter 2027/28 | 2.300 oder 3.400 Euro | 4.600 oder 6.800 Euro |

Manche Weiterbildungsstudiengänge kosten überall extra. Es gibt Ausnahmen, Erlasse und Stipendien, aber du musst sie beantragen, und die Fristen sind früh. Lies die Gebührenseite deines Studiengangs, bevor du den Platz annimmst.`,
      },
      {
        id: "semester-ticket",
        title: "Das Studierendenticket holen",
        answer:
          "Dein Studierendenausweis ist kein Ticket. Bestell das Bayerische Ermäßigungsticket: 46,80 Euro im Monat ab Januar 2027, gültig im Nahverkehr in ganz Deutschland.",
        content: `Es ist das Deutschlandticket zum günstigeren Preis für Studierende in Bayern. Es gilt für Bus, Tram, U-Bahn, S-Bahn und Regionalzüge, aber nicht für ICE oder IC. Das normale Deutschlandticket kostet ab Januar 2027 66,80 Euro.

1. Lade deine Immatrikulationsbescheinigung herunter. Sie darf höchstens zwei Monate alt sein. Ein Foto vom Studierendenausweis reicht nicht.
2. Bestell online, zum Beispiel bei der [MVG](https://www.mvg.de/).
3. Bestell bis zum 5., wenn du noch im laufenden Monat fahren willst.
4. Erneuere den Nachweis, wenn du dazu aufgefordert wirst. Sonst endet der Rabatt.

Du kannst monatlich kündigen. Fährst du selten, sind Einzeltickets oder eine Streifenkarte oft günstiger.

In älteren Beiträgen steht noch, dass ein Semesterticket im Beitrag steckt. Das endete mit dem Wintersemester 2023/24.`,
      },
      {
        id: "libraries-and-study",
        title: "Portale einrichten und einen Lernplatz finden",
        answer:
          "Melde dich in der ersten Woche in deinem Portal an und notiere jede Anmeldefrist. Kurs und Prüfung sind oft zwei getrennte Anmeldungen.",
        content: `- **TUM:** TUMonline für Kurse, Prüfungen, Noten und Bescheinigungen. Moodle für Folien und Übungen.
- **LMU:** Seit Dezember 2026 löst das neue Portal campusLMU das LSF ab. Die Kursanmeldung soll im Sommer 2027 umziehen, Prüfungen und Noten im November 2027. Frag bis dahin deine Fakultät, welches Portal gilt.
- **Bibliotheken:** dein Studierendenausweis ist deine Bibliothekskarte. In manchen Häusern kannst du einen Platz reservieren.
- **Bayerische Staatsbibliothek:** steht allen offen, in der Ludwigstraße. Zum Ausleihen brauchst du einen eigenen Ausweis.

Unserer Erfahrung nach sind die bekannten Lesesäle vor Prüfungen früh voll. Probier in den ersten Wochen ein paar ruhigere aus.`,
        warning:
          "Verpasst du die Prüfungsanmeldung, musst du meist auf den nächsten Prüfungstermin warten.",
      },
      {
        id: "student-services",
        title: "Wissen, wer wobei hilft",
        answer:
          "Die meiste Hilfe ist kostenlos und wirkt früh am besten. Fang bei der Fachschaft deines Fachs an.",
        content: `- **Fachschaft:** Studierende, die ein paar Semester weiter sind. Frag sie nach Kursen, alten Prüfungen und Gerüchten.
- **Fachstudienberatung:** Prüfungen, Credits, Studienpläne.
- **International Office:** Ankommen, Einschreiben, Austauschsemester.
- **Studierendenwerk:** Wohnheime, Mensa, BAföG und kostenlose Sozial-, Rechts- und psychologische Beratung.
- **Sprachenzentrum:** Deutschkurse für Eingeschriebene. Die Plätze sind schnell weg.
- **Hochschulgruppen:** vom Raketenbau bis zum Fußball. Hier entstehen viele erste Freundschaften.`,
      },
      {
        id: "academic-culture",
        title: "Verstehen, wie Studieren hier geht",
        answer:
          "Niemand prüft, ob du mitkommst, und oft entscheidet eine Prüfung über den ganzen Kurs. Übe jede Woche, nicht erst vor der Prüfung.",
        content: `- **Geh in die Übungen.** Die Vorlesung erklärt, aber geübt wird in Übung oder Tutorium, auch wenn sie freiwillig sind.
- **Lies jetzt deine Prüfungsordnung.** Darin steht, wie oft du eine Prüfung wiederholen darfst und wie viele Credits du bis wann brauchst.
- **Nutze die Sprechstunde.** Schreib eine kurze, höfliche Mail und sag, was du schon versucht hast.
- **Frag, was erlaubt ist.** Abschreiben ohne Quelle oder KI-Texte, wo sie verboten sind, können dich durchfallen lassen.

Läuft es schlecht, handle früh. Dieser Guide zeigt, [wie du dein Studium wechselst oder abbrichst](/guides/change-or-leave-studies), ohne deinen Aufenthalt zu verlieren.`,
      },
    ],
    faqs: [
      {
        id: "faq-student-2",
        question: "Wie funktioniert die Mensa?",
        answer:
          "Die Mensa ist die Kantine der Hochschule und wird vom Studierendenwerk betrieben. Du zahlst bargeldlos, und Studierende zahlen mit gültigem Nachweis weniger als Gäste. Hinweise zeigen, welche Gerichte Schwein, Fleisch oder Alkohol enthalten, und es gibt immer etwas Vegetarisches oder Veganes.",
      },
      {
        id: "faq-student-3",
        question: "Wird auf Deutsch oder auf Englisch gelehrt?",
        answer:
          "Das hängt vom Studiengang ab. Viele Masterstudiengänge, vor allem an der TUM, sind auf Englisch, die meisten Bachelorstudiengänge auf Deutsch. Auf der Seite deines Studiengangs stehen Sprache und nötiges Zertifikat.",
      },
    ],
    resources: [
      {
        id: "res-student-1",
        title: "TUM für internationale Studierende",
        description: "Ankommen, Einschreiben und Visumsfragen an der TUM",
      },
      {
        id: "res-student-2",
        title: "LMU International Office",
        description: "Unterstützung für internationale Studierende an der LMU",
      },
      {
        id: "res-student-3",
        title: "Studierendenwerk München Oberbayern",
        description: "Wohnen, Mensa, BAföG und kostenlose Beratung",
      },
      {
        id: "res-student-4",
        title: "Ermäßigungsticket für Studierende (MVV)",
        description: "Preis, Bedingungen und Bestellung",
      },
    ],
    dossier: {
      facts: [
        {
          id: "semester-fee",
          value: "Der Semesterbeitrag beträgt 97 Euro an TUM, LMU und HM, in jedem Semester.",
        },
        {
          id: "tuition",
          value:
            "TUM und HM verlangen von neuen Nicht-EU-Studierenden Studiengebühren. Die LMU für reguläre Studiengänge nicht.",
        },
        {
          id: "insurance-notice",
          value:
            "Lass die Krankenkasse deine Hochschule zwei Wochen vor Semesterbeginn informieren.",
        },
        {
          id: "ticket",
          value:
            "Dein Studierendenausweis ist kein Ticket. Das Studierendenticket kostet ab 2027 46,80 Euro.",
        },
      ],
      documents: [
        { id: "admission", label: "Zulassungsbescheid" },
        { id: "passport", label: "Reisepass oder Personalausweis" },
        {
          id: "certificates",
          label: "Schul- und Studienzeugnisse",
          note: "Originale oder beglaubigte Kopien, wie es im Zulassungsbescheid steht.",
        },
        {
          id: "insurance",
          label: "Krankenversicherung",
          note: "Die Krankenkasse schickt die Meldung digital.",
        },
        { id: "fee", label: "Nachweis über den gezahlten Semesterbeitrag" },
      ],
    },
  },

  "find-werkstudent-job": {
    title: "So findest du einen Werkstudentenjob",
    metaTitle: "So findest du einen Werkstudentenjob in München",
    summary:
      "Ein Werkstudentenjob zahlt deine Rechnungen und macht dich vor dem Abschluss bei einem Arbeitgeber bekannt. Hier steht, wo du suchst, wie du dich bewirbst und welche Grenzen gelten.",
    updates: [
      {
        id: "minimum-wage-2027",
        text: "Der Mindestlohn steigt von 13,90 auf 14,60 Euro pro Stunde, die Minijob-Grenze von 603 auf 633 Euro im Monat.",
      },
    ],
    sections: [
      {
        id: "what-is-werkstudent",
        title: "Die richtige Art von Job wählen",
        answer:
          "Ein Werkstudentenjob ist ein Teilzeitjob für Eingeschriebene, mit bis zu 20 Stunden pro Woche in der Vorlesungszeit. Dir bleibt mehr vom Lohn als normalen Arbeitnehmern.",
        content: `| Job | Was das heißt |
| --- | --- |
| Werkstudent | Bis zu 20 Stunden pro Woche in der Vorlesungszeit. Du zahlst nur Rentenversicherung. |
| Minijob | Bis zu 633 Euro im Monat ab Januar 2027. Gut für ein paar Stunden pro Woche. |
| Studentische Hilfskraft (HiWi) | Ein Job an deiner Hochschule. Er zählt nicht zu den 140 Tagen deines Aufenthaltstitels. |
| Pflichtpraktikum | Von deiner Studienordnung verlangt. Es zählt nicht zu den 140 Tagen. |

Der Mindestlohn liegt ab Januar 2027 bei 14,60 Euro pro Stunde. Unserer Erfahrung nach zahlen die meisten Werkstudentenjobs in München zwischen 15 und 25 Euro.`,
      },
      {
        id: "where-to-find-jobs",
        title: "Dort suchen, wo Studierende gefragt sind",
        answer:
          'Such nach "Werkstudent" und deinem Fach, und schau zuerst ins Jobportal deiner Hochschule. Die Firmen dort suchen schon Leute wie dich.',
        content: `- **Portale der Hochschulen:** die Career Services von TUM und LMU und die Aushänge deiner Lehrstühle.
- **Jobbörsen:** LinkedIn, Stepstone, Indeed und Xing.
- **Websites der Firmen:** viele große Unternehmen schreiben Studierendenjobs nur auf der eigenen Karriereseite aus.
- **Menschen:** Karrieremessen, Professoren und marokkanische Berufs- und Studierendennetzwerke in München.

In vielen Tech- und Forschungsfirmen kannst du auf Englisch arbeiten. Für Jobs mit Kundenkontakt ist oft B2 Deutsch verlangt.`,
      },
      {
        id: "german-application",
        title: "Eine Bewerbung im deutschen Stil schreiben",
        answer:
          "Schick ein PDF mit ein bis zwei Seiten Lebenslauf und deinen Zeugnissen. Dazu ein Anschreiben, wenn die Anzeige es verlangt, in der Sprache der Anzeige.",
        content: `**Lebenslauf:**

- das Neueste zuerst, mit Monat und Jahr, ohne unerklärte Lücken
- deine Sprachen mit Niveau, zum Beispiel "Deutsch B2"
- Programme und Werkzeuge, die zum Job passen
- ein Foto ist üblich, aber freiwillig, und niemand darf es verlangen

**Anschreiben,** höchstens eine Seite: warum diese Firma, was du Passendes gemacht hast, ab wann du kannst und wie viele Stunden.

Hörst du nach zwei Wochen nichts, ist eine kurze, freundliche Mail in Ordnung.`,
      },
      {
        id: "work-hours-rules",
        title: "Zwei getrennte Grenzen einhalten",
        answer:
          "Zwei Regeln gelten gleichzeitig: 20 Stunden pro Woche für die Versicherung und 140 Tage im Jahr für den Aufenthaltstitel. Für EU-Bürger gilt nur die erste.",
        content: `| Regel | Grenze | Was darüber passiert |
| --- | --- | --- |
| Versicherung | 20 Stunden pro Woche in der Vorlesungszeit | Du giltst als normaler Arbeitnehmer und zahlst volle Beiträge |
| Aufenthaltstitel | 140 volle oder 280 halbe Tage im Jahr | Ein Bußgeld und Ärger mit deinem Aufenthalt |

**Mehr als 20 Stunden** sind in den Semesterferien kein Problem. In der Vorlesungszeit geht das nur nachts, abends oder am Wochenende, und höchstens 26 Wochen innerhalb eines Jahres.

**Für deinen Aufenthaltstitel** zählt jeder Job, auch in den Semesterferien, außer Jobs als studentische Hilfskraft und Pflichtpraktika. Eine Woche mit bis zu 20 Stunden in der Vorlesungszeit kann als 2,5 Tage zählen, wenn das besser für dich ist. Wie du zählst, erklärt unser [Guide zum Aufenthaltstitel](/guides/residence-permit-students).

Freiberufliche Arbeit gehört nicht dazu. Dafür brauchst du vorher eine Erlaubnis der Ausländerbehörde.`,
        warning:
          "Wer ohne Erlaubnis über die 140 Tage hinaus arbeitet, riskiert bis zu 5.000 Euro Bußgeld und seinen Aufenthaltstitel.",
      },
      {
        id: "taxes-and-insurance",
        title: "Deine Gehaltsabrechnung lesen",
        answer:
          "Gib deinem Arbeitgeber Steuer-ID und Sozialversicherungsnummer. Du zahlst deinen Anteil zur Rentenversicherung und am Ende oft keine Einkommensteuer.",
        content: `- **Steuer-ID:** kommt zwei bis vier Wochen nach der ersten Anmeldung per Post.
- **Sozialversicherungsnummer:** schickt dir die Deutsche Rentenversicherung zum ersten Job.
- **Rentenversicherung:** 9,3 Prozent vom Lohn. Unter 2.000 Euro im Monat zahlst du meist weniger.
- **Krankenversicherung:** deine Studierendenversicherung zahlst du selbst weiter.
- **Einkommensteuer:** keine, wenn dein zu versteuerndes Einkommen 2026 unter 12.348 Euro bleibt.

Wurde Steuer vom Lohn abgezogen, bekommst du sie oft zurück. Siehe [deine erste Steuererklärung](/guides/first-tax-return). Heb jede Abrechnung auf.`,
      },
      {
        id: "your-rights",
        title: "Deine Rechte bei der Arbeit kennen",
        answer:
          "Studierendenjobs sind normale Jobs. Du hast bezahlten Urlaub, Lohn bei Krankheit und eine Kündigungsfrist wie alle anderen.",
        content: `- **Bezahlter Urlaub:** mindestens vier Wochen im Jahr, anteilig nach deinen Arbeitstagen.
- **Lohn bei Krankheit:** bis zu sechs Wochen, sobald du vier Wochen dort arbeitest.
- **Vertrag:** die wichtigsten Bedingungen müssen schriftlich vorliegen. Eine Mail oder ein PDF kann reichen.
- **Kündigung:** nur gültig auf Papier mit Unterschrift. Du hast drei Wochen Zeit, vor Gericht dagegen vorzugehen.

Kein seriöser Arbeitgeber will Geld von dir, deinen Zugang zum Online-Banking oder dass du Geld über dein Konto weiterleitest.`,
      },
    ],
    faqs: [
      {
        id: "faq-werk-1",
        question: "Kann ich zwei Jobs gleichzeitig haben?",
        answer:
          "Ja, aber rechne die Stunden zusammen. In der Vorlesungszeit sollten es insgesamt höchstens 20 pro Woche sein, sonst verlierst du die niedrigeren Beiträge. Für den Aufenthaltstitel zählen beide Jobs zu denselben 140 Tagen. Sag beiden Arbeitgebern Bescheid.",
      },
      {
        id: "faq-werk-2",
        question: "Wie viel bleibt am Monatsende übrig?",
        answer:
          "Bei 20 Stunden pro Woche und 16 Euro pro Stunde verdienst du rund 1.380 Euro brutto im Monat. Davon gehen Rentenversicherung und vielleicht etwas Einkommensteuer ab. Deine Studierendenversicherung zahlst du zusätzlich selbst.",
      },
    ],
    resources: [
      {
        id: "res-werk-1",
        title: "TUM Career Service",
        description: "Jobportal und Bewerbungsberatung für TUM-Studierende",
      },
      {
        id: "res-werk-4",
        title: "Arbeitsregeln für internationale Studierende (München)",
        description: "Was zu den 140 Tagen zählt",
      },
      {
        id: "res-werk-2",
        title: "Stepstone Jobs",
        description: 'Such nach "Werkstudent München"',
      },
      {
        id: "res-werk-3",
        title: "LinkedIn Jobs",
        description: "Gut für englischsprachige Stellen",
      },
    ],
    dossier: {
      facts: [
        {
          id: "work-limit",
          value:
            "Nicht-EU-Studierende: 140 volle oder 280 halbe Tage pro Kalenderjahr, Ferien eingerechnet.",
        },
        {
          id: "twenty-hours",
          value:
            "Bis zu 20 Stunden pro Woche in der Vorlesungszeit zahlst du nur Rentenversicherung.",
        },
        {
          id: "minimum-wage",
          value: "Der Mindestlohn beträgt ab Januar 2027 14,60 Euro pro Stunde.",
        },
        {
          id: "tax-allowance",
          value: "Keine Einkommensteuer bis 12.348 Euro zu versteuerndes Einkommen in 2026.",
        },
      ],
      documents: [
        {
          id: "cv",
          label: "Lebenslauf",
          note: "Ein bis zwei Seiten, das Neueste zuerst. Ein Foto ist freiwillig.",
        },
        {
          id: "enrolment",
          label: "Immatrikulationsbescheinigung",
          note: "Dein Arbeitgeber braucht jedes Semester eine neue.",
        },
        {
          id: "cover-letter",
          label: "Anschreiben",
          note: "Eine Seite, für genau diese Firma geschrieben.",
        },
        { id: "tax-id", label: "Steuer-ID", note: "Sobald du den Job hast." },
        {
          id: "social-security",
          label: "Sozialversicherungsnummer",
          note: "Sobald du den Job hast.",
        },
        {
          id: "residence-permit",
          label: "Dein Aufenthaltstitel mit Zusatzblatt",
          note: "Nur für Nicht-EU-Studierende.",
        },
        {
          id: "day-log",
          label: "Eine Liste deiner Arbeitstage",
          note: "Damit du belegen kannst, dass du unter 140 Tagen geblieben bist.",
        },
      ],
    },
  },

  "stay-after-graduation": {
    title: "Nach dem Abschluss in Deutschland bleiben",
    summary:
      "Mit einem deutschen Abschluss hast du gute Chancen zu bleiben. Welchen Titel du brauchst, hängt an einer Frage: Hast du schon ein Jobangebot?",
    updates: [
      {
        id: "blue-card-2027",
        text: "Das Mindestgehalt für die Blaue Karte EU steigt von 50.700 auf 53.100 Euro im Jahr. Für Berufseinsteiger steigt es von 45.934,20 auf 48.108,60 Euro.",
      },
    ],
    sections: [
      {
        id: "choose-permit",
        title: "Deinen Titel wählen",
        answer:
          "Noch kein Job: beantrage den Titel zur Jobsuche. Jobangebot in der Hand: beantrage die Blaue Karte EU oder den Titel für Fachkräfte.",
        content: `| Deine Situation | Titel | Gültig |
| --- | --- | --- |
| Abschluss, noch kein Job | Jobsuche (§ 20) | Bis zu 18 Monate |
| Job passend zum Abschluss, mit genug Gehalt | Blaue Karte EU (§ 18g) | Bis zu 4 Jahre |
| Jeder qualifizierte Job, weniger Gehalt | Fachkraft mit akademischer Ausbildung (§ 18b) | Bis zu 4 Jahre |
| Du willst dich selbstständig machen | Selbstständige Tätigkeit (§ 21) | Frag die Ausländerbehörde |

Stell den Antrag, bevor dein Studientitel endet. EU-Bürger brauchen nichts davon.`,
        warning:
          "Läuft dein Studientitel vor dem Antrag ab, verlierst du das Recht, bis zur Entscheidung zu bleiben.",
      },
      {
        id: "job-search-permit",
        title: "Zeit für die Jobsuche bekommen",
        answer:
          "Nach einem deutschen Abschluss kannst du bis zu 18 Monate bleiben, um Arbeit zu suchen. In dieser Zeit darfst du jeden Job machen, ohne Stundengrenze.",
        content: `1. Hol dir einen Nachweis, dass du bestanden hast. Eine vorläufige Bescheinigung deiner Hochschule kann reichen.
2. Bereite Reisepass, digitales biometrisches Foto, Nachweis der Krankenversicherung, Finanzierungsnachweis und deine Miete vor.
3. [Stell den Antrag online](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index), bevor dein Studientitel endet.

Er kostet 100 Euro und kann bis zu sechs Monate dauern. Der Titel lässt sich nicht verlängern. Wechsle also in einen Arbeitstitel, sobald du einen Vertrag unterschreibst.

Nicht alle Behörden zählen die 18 Monate ab demselben Tag. Frag, welches Datum für dich gilt, bevor du die letzten Wochen verplanst.

Auch deine Studierendenversicherung endet. Sprich mit deiner Krankenkasse, bevor du die Hochschule verlässt.`,
      },
      {
        id: "blue-card",
        title: "Prüfen, ob du die Blaue Karte EU bekommst",
        answer:
          "Vergleiche dein Bruttojahresgehalt mit dem Mindestwert. Liegt dein Abschluss höchstens drei Jahre zurück, gilt der niedrigere Betrag.",
        content: `| Mindestgehalt brutto im Jahr | 2026 | 2027 |
| --- | --- | --- |
| Standard | 50.700 Euro | 53.100 Euro |
| Abschluss höchstens drei Jahre alt oder Mangelberuf | 45.934,20 Euro | 48.108,60 Euro |

- Der Job muss zu deinem Abschluss passen und mindestens sechs Monate dauern.
- Teilzeit senkt den Mindestwert nicht.
- Beim niedrigeren Betrag muss die Agentur für Arbeit zustimmen. Die Ausländerbehörde fragt sie für dich.
- IT-Fachkräfte können sie auch ohne Abschluss bekommen, mit mindestens drei Jahren Erfahrung.

Sie kostet 100 Euro. In München kann es bis zu sieben Monate dauern.

**Unter dem Mindestwert?** Der Titel für Fachkräfte (§ 18b) gilt für jeden qualifizierten Job und hat kein allgemeines Mindestgehalt. Ab 45 brauchst du ein Mindestgehalt oder eine Altersvorsorge.`,
      },
      {
        id: "before-you-sign",
        title: "Den Vertrag vor der Unterschrift prüfen",
        answer:
          "Schau auf Gehalt, Probezeit, Kündigungsfrist und ob der Vertrag befristet ist. An diesem Job hängt dein Aufenthaltstitel.",
        content: `- **Gehalt:** im Vertrag steht der Betrag vor Steuern. Frag nach dem Jahresgehalt, denn damit rechnet die Blaue Karte.
- **Probezeit:** höchstens sechs Monate. In dieser Zeit können beide Seiten mit zwei Wochen Frist kündigen.
- **Danach:** laut Gesetz vier Wochen zum 15. oder zum Monatsende, wenn im Vertrag nichts Längeres steht.
- **Urlaub:** mindestens 20 Tage im Jahr bei einer Fünf-Tage-Woche. Viele Verträge bieten mehr.
- **Lohn bei Krankheit:** bis zu sechs Wochen, sobald du vier Wochen dort arbeitest.

Endet dein Vertrag, melde dich drei Monate vorher arbeitsuchend. Erfährst du es später, dann innerhalb von drei Tagen.`,
        warning:
          "Nach einer Kündigung hast du nur drei Wochen, um vor Gericht dagegen vorzugehen. Droht dir der Verlust des Jobs, sag auch der Ausländerbehörde Bescheid.",
      },
      {
        id: "change-employer",
        title: "Den Arbeitgeber richtig wechseln",
        answer:
          "Schau auf dein Zusatzblatt, bevor du kündigst. In den ersten Monaten oder Jahren hat die Ausländerbehörde mitzureden.",
        content: `| Titel | Was du tun musst |
| --- | --- |
| Blaue Karte EU, erste 12 Monate | Den Wechsel melden. Die Behörde kann ihn 30 Tage aussetzen und ablehnen. |
| Fachkraft (§ 18b), erste zwei Jahre | Die Zustimmung vor dem Start einholen. Sie kostet 50 Euro und dauert 10 bis 12 Wochen. |

Unterschreib erst den neuen Vertrag und behalte den alten Job, bis der Wechsel geklärt ist. Danach bist du viel freier. Was für dich gilt, steht auf dem Zusatzblatt.`,
      },
      {
        id: "settle",
        title: "Einen dauerhaften Aufenthalt planen",
        answer:
          "Mit deutschem Abschluss kannst du nach zwei Jahren in einem qualifizierten Job eine Niederlassungserlaubnis bekommen. Am meisten hilft es, früh Deutsch zu lernen.",
        content: `**Niederlassungserlaubnis,** 113 Euro, kann bis zu 12 Monate dauern:

| Du hast | Nach | Deutsch |
| --- | --- | --- |
| Deutschen Abschluss und qualifizierten Job | 2 Jahren, mit 24 Monaten Rentenbeiträgen | B1 |
| Blaue Karte EU | 21 Monaten | B1 |
| Blaue Karte EU | 27 Monaten | A1 |

**Die Einbürgerung** ist meist nach fünf Jahren rechtmäßigem Aufenthalt möglich. Von deutscher Seite aus darfst du deine bisherige Staatsangehörigkeit behalten. Die Gebühr beträgt 255 Euro für Erwachsene, und laut Stadt München dauert es 18 Monate oder länger. Mit einem Titel fürs Studium oder zur Jobsuche geht es nicht. Wechsle also vorher in einen Arbeitstitel.`,
      },
    ],
    resources: [
      {
        id: "res-graduate-1",
        title: "Blaue Karte EU in München",
        description: "Unterlagen, Kosten und Antrag",
      },
      {
        id: "res-graduate-2",
        title: "Make it in Germany",
        description: "Das Portal der Bundesregierung für Fachkräfte",
      },
      {
        id: "res-graduate-3",
        title: "Arbeitsuchend melden",
        description: "Was du tust, wenn dein Vertrag endet",
      },
    ],
    dossier: {
      facts: [
        { id: "apply-in-time", value: "Stell den Antrag, bevor dein Studientitel endet." },
        {
          id: "eighteen-months",
          value: "Bis zu 18 Monate für die Jobsuche, nicht verlängerbar.",
        },
        {
          id: "blue-card-salary",
          value:
            "Blaue Karte ab 2027: 53.100 Euro im Jahr, oder 48.108,60 Euro für Berufseinsteiger.",
        },
        { id: "fee", value: "100 Euro für den Titel zur Jobsuche oder die Blaue Karte." },
      ],
      documents: [
        { id: "application-form", label: "Ausgefüllter Antrag" },
        { id: "passport", label: "Gültiger Reisepass" },
        { id: "photo", label: "Biometrisches Foto, digital übermittelt" },
        {
          id: "degree",
          label: "Abschlusszeugnis",
          note: "Oder eine vorläufige Bescheinigung deiner Hochschule.",
        },
        { id: "insurance", label: "Nachweis der Krankenversicherung" },
        {
          id: "funds",
          label: "Finanzierungsnachweis und deine Miete",
          note: "Für den Titel zur Jobsuche.",
        },
        {
          id: "contract",
          label: "Arbeitsvertrag oder verbindliches Angebot",
          note: "Für die Blaue Karte oder einen Arbeitstitel.",
        },
      ],
      action: { title: "Online beantragen" },
    },
  },

  "first-tax-return": {
    title: "Deine erste Steuererklärung",
    summary:
      "Wurde Steuer von deinem Lohn abgezogen und hast du im Jahr wenig verdient, bekommst du meist Geld zurück. Das ist kostenlos und geht vier Jahre rückwirkend.",
    updates: [
      {
        id: "allowance-2027",
        text: "Die Regierung will den Grundfreibetrag für 2027 auf 12.564 Euro erhöhen. Beschlossen ist das noch nicht.",
      },
    ],
    sections: [
      {
        id: "worth-it",
        title: "Prüfen, ob es sich lohnt",
        answer:
          'Schau auf deine Lohnsteuerbescheinigung. Steht bei "Lohnsteuer" ein Betrag, lohnt sich die Steuererklärung meist.',
        content: `Für 2026 zahlst du keine Einkommensteuer auf ein zu versteuerndes Einkommen bis 12.348 Euro. Dein Arbeitgeber zieht trotzdem jeden Monat Steuer ab, als würdest du das ganze Jahr so viel verdienen. Hast du nur ein paar Monate gearbeitet oder schwankte dein Lohn, hast du wahrscheinlich zu viel gezahlt.

Rentenbeiträge bekommst du so nicht zurück. Sie sind keine Steuer.`,
      },
      {
        id: "must-you-file",
        title: "Prüfen, ob du abgeben musst",
        answer:
          "Die meisten Studierenden mit einem Job müssen nicht. Wenn doch, gilt eine Frist, und zu spät abgeben kann Geld kosten.",
        content: `Du musst zum Beispiel abgeben, wenn:

- du mehrere Arbeitgeber gleichzeitig hattest und einer nach Steuerklasse VI abgerechnet hat
- du mehr als 410 Euro andere Einkünfte hattest, zum Beispiel aus freiberuflicher Arbeit
- du mehr als 410 Euro Leistungen wie Arbeitslosengeld oder Elterngeld bekommen hast
- das Finanzamt dich dazu auffordert

Trifft nichts davon zu, gibst du freiwillig ab.`,
      },
      {
        id: "deadlines",
        title: "Deine Frist notieren",
        answer:
          "Freiwillig: du hast vier Jahre. Willst du Geld für 2022 zurück, muss deine Erklärung bis zum 31. Dezember 2026 ankommen.",
        content: `| Steuerjahr | Freiwillig | Wenn du abgeben musst |
| --- | --- | --- |
| 2022 | 31. Dezember 2026 | Vorbei |
| 2023 | 31. Dezember 2027 | Vorbei |
| 2024 | 31. Dezember 2028 | Vorbei |
| 2025 | 31. Dezember 2029 | Vorbei (31. Juli 2026) |
| 2026 | 31. Dezember 2030 | 2. August 2027 |

Macht ein Steuerberater oder Lohnsteuerhilfeverein die Erklärung für dich, hast du mehr Zeit.`,
        warning:
          "Die Erklärung muss an diesem Tag beim Finanzamt sein. Danach ist das Geld für dieses Jahr weg.",
      },
      {
        id: "collect-papers",
        title: "Deine Unterlagen sammeln",
        answer:
          "Du brauchst deine Steuer-ID, deine IBAN und die Lohnsteuerbescheinigung von jedem Arbeitgeber. Belege schickst du nur, wenn das Finanzamt fragt.",
        content: `**Heb Belege auf für:**

- Laptop, Software, Bücher und anderes für Arbeit oder Studium
- Studiengebühren und Semesterbeiträge
- Bewerbungen, einen Umzug für den Job und vorgeschriebene Arbeitskleidung

Führ eine Liste der Tage im Büro und der Tage zu Hause. Arbeitgeber schicken die Lohnsteuerbescheinigung Anfang des neuen Jahres. Frag nach, wenn sie nicht kommt.`,
      },
      {
        id: "claim-costs",
        title: "Deine Kosten angeben",
        answer:
          "Das Finanzamt zieht 1.230 Euro für Arbeitskosten ab, ganz ohne Belege. Gib deine echten Kosten nur an, wenn sie höher sind.",
        content: `| Kosten | Wie viel zählt |
| --- | --- |
| Weg zur Arbeit | 0,38 Euro pro Kilometer, eine Strecke, für jeden Tag vor Ort |
| Arbeit zu Hause | 6 Euro am Tag, höchstens 1.260 Euro im Jahr |
| Arbeitsmittel | Deine echten Kosten, für den beruflich genutzten Anteil |

**Auch dein Studium zählt, aber unterschiedlich:**

- **Erstes Studium:** bis zu 6.000 Euro im Jahr als Sonderausgaben. Das hilft nur in einem Jahr, in dem du Steuern zahlst.
- **Ein Master oder jedes Studium nach dem ersten:** als Werbungskosten. Sind sie höher als dein Einkommen, kannst du den Verlust in spätere Jahre mitnehmen und zahlst dann weniger Steuern.

> Bist du marokkanischer Staatsangehöriger, hat das Steuerabkommen mit Deutschland eine eigene Regel für Studierende. Frag das Finanzamt oder einen Lohnsteuerhilfeverein, ob sie dir hilft.`,
      },
      {
        id: "file-with-elster",
        title: "Online mit ELSTER abgeben",
        answer:
          "ELSTER ist das Portal der Finanzämter und kostenlos. Registriere dich früh, denn der Aktivierungscode kommt per Post.",
        content: `1. [Registriere dich bei ELSTER](https://www.elster.de/eportal/start) mit deiner Steuer-ID und warte auf den Brief mit dem Code.
2. Leg eine Einkommensteuererklärung an und lass ELSTER die Daten eintragen, die das Finanzamt schon hat.
3. Vergleiche die Zahlen mit deiner Lohnsteuerbescheinigung, ergänze deine Kosten und trag deine IBAN ein.
4. Schick sie ab und speichere die Bestätigung.
5. Lies den Steuerbescheid. Stimmt etwas nicht, kannst du innerhalb von einem Monat Einspruch einlegen.

**Willst du Hilfe:** ein Lohnsteuerhilfeverein macht die Erklärung für seine Mitglieder, gegen einen Jahresbeitrag nach Einkommen. Bezahl-Apps stellen einfachere Fragen als ELSTER, aber vergleiche ihren Preis mit dem Geld, das du erwartest.`,
      },
    ],
    faqs: [
      {
        id: "faq-tax-1",
        question: "Schadet eine Steuererklärung meinem Aufenthaltstitel?",
        answer:
          "Abgeben ist normal und hat mit deinem Aufenthaltstitel nichts zu tun. Aber deine Löhne sind erfasst, sie sollten also zu den Tagen passen, die du arbeiten durftest.",
      },
      {
        id: "faq-tax-2",
        question: "Ich habe Deutschland verlassen. Bekomme ich mein Geld noch?",
        answer:
          "Ja, innerhalb derselben vier Jahre. Behalte deinen Zugang zu ELSTER und gib ein Konto an, auf das das Finanzamt zahlen kann. Warst du nur einen Teil des Jahres hier, musst du für dieses Jahr vielleicht auch Einkommen aus dem Ausland angeben.",
      },
    ],
    resources: [
      {
        id: "res-tax-1",
        title: "ELSTER",
        description: "Das kostenlose Online-Portal der Finanzämter",
      },
      {
        id: "res-tax-2",
        title: "Fristen und wer abgeben muss",
        description: "Klare Übersicht, gültig in ganz Deutschland",
      },
    ],
    dossier: {
      facts: [
        {
          id: "voluntary",
          value: "Freiwillig: vier Jahre Zeit. Für 2022 bis zum 31. Dezember 2026.",
        },
        { id: "compulsory", value: "Wenn du für 2026 abgeben musst: bis zum 2. August 2027." },
        { id: "cost", value: "Kostenlos mit ELSTER." },
        {
          id: "allowance",
          value: "Keine Einkommensteuer bis 12.348 Euro zu versteuerndes Einkommen in 2026.",
        },
      ],
      documents: [
        {
          id: "wage-statement",
          label: "Lohnsteuerbescheinigung",
          note: "Eine von jedem Arbeitgeber.",
        },
        { id: "tax-id", label: "Steuer-ID" },
        { id: "iban", label: "Deine IBAN", note: "Für die Erstattung." },
        {
          id: "receipts",
          label: "Belege für Arbeits- und Studienkosten",
          note: "Aufheben. Nur schicken, wenn jemand fragt.",
        },
        { id: "work-days", label: "Liste deiner Tage im Büro und zu Hause" },
      ],
      action: { title: "ELSTER öffnen" },
    },
  },

  "letters-contracts-scams": {
    title: "Briefe, Verträge und Betrug",
    summary:
      "Deutschland läuft über Briefe, und mit einem Brief kann eine Frist beginnen. Hier lernst du, welche du beantworten musst, wie du aus Verträgen kommst und wie du Betrug erkennst.",
    sections: [
      {
        id: "broadcasting-fee",
        title: "Den Brief zum Rundfunkbeitrag beantworten",
        answer:
          "Der Rundfunkbeitrag ist echt: 18,36 Euro im Monat pro Wohnung, auch ohne Fernseher. In einer WG zahlt nur eine Person.",
        content: `- **In deiner Wohnung zahlt schon jemand?** Melde die Beitragsnummer über die [offizielle Website](https://www.rundfunkbeitrag.de/welcome/english).
- **Noch zahlt niemand?** Meldet eine Person an und teilt die Kosten.
- **Wohnheim?** Ein Zimmer an einem Flur, den alle betreten können, zählt als eigene Wohnung. Zimmer in einer gemeinsamen Wohneinheit zählen zusammen als eine.
- **Du bekommst BAföG?** Beantrage eine Befreiung. Das musst du selbst tun.
- **Du ziehst aus?** Melde dich ab, sonst zahlst du womöglich weiter.

Wenig Einkommen allein reicht für internationale Studierende ohne BAföG meist nicht für eine Befreiung.`,
        warning:
          "Ignorierst du die Briefe, wachsen die Schulden ab dem Monat deines Einzugs, und sie können zwangsweise eingetrieben werden.",
      },
      {
        id: "debt-letters",
        title: "Auf Zahlungsforderungen reagieren",
        answer:
          "Prüfe zuerst, ob du das Geld wirklich schuldest. Am dringendsten ist ein Mahnbescheid vom Gericht im gelben Umschlag: du hast zwei Wochen zum Widersprechen.",
        content: `| Brief | Was du tust |
| --- | --- |
| Mahnung | Zahlen, wenn sie stimmt. Wenn nicht, schriftlich widersprechen. |
| Inkasso | Fragen, worauf die Forderung beruht. Nichts unterschreiben, mit dem du die Schuld anerkennst. |
| Mahnbescheid vom Gericht | Ist die Forderung falsch, schick das beigelegte Formular für den Widerspruch zurück. Es muss innerhalb von zwei Wochen beim Gericht sein. |

Das Gericht prüft **nicht**, ob die Forderung stimmt, bevor es einen Mahnbescheid schickt. Das Datum auf dem gelben Umschlag startet die Frist, heb ihn also auf.

**Du kannst nicht zahlen?** Schreib der Firma früh und bitte um Raten. Die Beratung des Studierendenwerks ist für Studierende kostenlos.`,
        warning:
          "Widersprichst du nicht rechtzeitig, kann die Firma dein Konto oder deinen Lohn pfänden lassen, auch wenn die Forderung falsch war.",
      },
      {
        id: "contracts",
        title: "Aus einem Vertrag herauskommen",
        answer:
          "Kündige schriftlich und heb einen Nachweis auf. Für die meisten online geschlossenen Verträge gibt es auf der Website einen Kündigungsbutton.",
        content: `- **Innerhalb von 14 Tagen:** die meisten Verträge, die du online, am Telefon oder an der Haustür geschlossen hast, kannst du ohne Grund widerrufen.
- **Während der ersten Laufzeit:** Verträge für Handy, Internet und Fitnessstudio können bis zu 24 Monate laufen. Früher kommst du meist nicht heraus.
- **Nach der ersten Laufzeit:** diese Verträge kannst du jederzeit mit einem Monat Frist kündigen.
- **Der Kündigungsbutton:** Pflicht bei Verträgen, die man online schließen kann, aber nicht bei Versicherungen und Finanzdienstleistungen. Speichere die Bestätigung.

Reagiert eine Firma nicht, kann die Verbraucherzentrale Bayern helfen.

**Vor der Unterschrift:** frag dich, ob du in zwei Jahren noch in München bist. Wenn nicht, nimm etwas Monatliches oder Prepaid.`,
      },
      {
        id: "liability-insurance",
        title: "Eine Haftpflichtversicherung abschließen",
        answer:
          "Die private Haftpflichtversicherung ist freiwillig, aber sie ist die eine Zusatzversicherung, die Verbraucherschützer allen empfehlen.",
        content: `In Deutschland haftest du für Schäden, die du verursachst, ohne Obergrenze. Das kann ein fremder Laptop sein oder ein schwerer Fahrradunfall.

- Wähle eine Deckung von mindestens 10 Millionen Euro.
- Prüfe, ob verlorene Schlüssel und Schäden an der Mietwohnung dabei sind.
- Frag, ob du über deine Eltern versichert bist, falls sie in Deutschland leben.

Die Handy-, Gepäck- oder Unfallversicherungen, die dir Läden und Apps anbieten, brauchst du meist nicht.`,
      },
      {
        id: "spot-scams",
        title: "Betrug erkennen",
        answer:
          "Drei Zeichen gibt es bei fast jedem Betrug: Druck, Geheimhaltung und eine Zahlung, die du nicht zurückholen kannst. Stopp, leg auf und prüfe selbst nach.",
        content: `- **Falsche Polizei oder Behörde:** echte Beamte fragen am Telefon nie nach Geld, Kartendaten oder PIN. Leg auf und ruf die offizielle Nummer an.
- **"Leichter Job" mit deinem Konto:** wenn du Geld bekommst und weiterleitest, hilfst du vielleicht bei Geldwäsche. Du kannst bestraft werden, auch wenn du nur leichtsinnig warst.
- **Falsche Job-Prüfungen:** jemand bittet dich, "zum Test" ein Konto zu eröffnen oder dich per Video auszuweisen. Mit dem Konto wird dann in deinem Namen betrogen.
- **Links in Nachrichten:** eine Paketgebühr, ein "Sicherheitsupdate" der Bank. Öffne stattdessen selbst die App oder Website.
- **Eine Wohnung, die du nicht besichtigen kannst:** siehe unseren [Guide zur Wohnungssuche](/guides/find-apartment-munich).

**Ist es passiert:** sperr deine Karten unter 116 116, ruf deine Bank an, ändere deine Passwörter und [erstatte online Anzeige](https://portal.onlinewache.polizei.de/de/by/). Du bist nicht schuld, und schnelles Melden hilft.`,
      },
      {
        id: "leave-munich",
        title: "München ohne offene Rechnungen verlassen",
        answer:
          "Kündige deine Wohnung rund drei Monate vorher. Verlässt du Deutschland, melde dich ab: von einer Woche vor bis zwei Wochen nach dem Auszug.",
        content: `1. **Wohnung:** kündige auf Papier mit Unterschrift. Mach Fotos bei der Schlüsselübergabe.
2. **Verträge:** kündige Handy, Internet, Strom und Fitnessstudio. Ein Umzug ins Ausland beendet nicht jeden Vertrag, frag also früh.
3. **Stadt:** [melde dich ab](https://stadt.muenchen.de/service/info/wohnsitzabmeldung/1063476/n0/) (Abmeldung). Das geht online. Heb die Bestätigung auf, andere werden sie verlangen.
4. **Rundfunkbeitrag:** melde dich mit dieser Bestätigung ab.
5. **Krankenkasse und Hochschule:** sag beiden, wann du gehst.
6. **Sperrkonto:** bitte die [Ausländerbehörde](https://stadt.muenchen.de/service/en-GB/info/cancellation-of-the-blocked-account/10424907/n0/), den Rest freizugeben. Das kann sechs bis acht Wochen dauern.
7. **Bankkonto:** schließ es zuletzt. Kaution und [Steuererstattung](/guides/first-tax-return) kommen vielleicht noch.

Ziehst du nur innerhalb Deutschlands um, meldest du dich nicht ab. Du meldest dich an der neuen Adresse an.`,
      },
    ],
    faqs: [
      {
        id: "faq-letters-1",
        question: "Ich verstehe einen Brief nicht. Was mache ich zuerst?",
        answer:
          "Such nach einem Datum und dem Wort Frist. Finde dann heraus, wer schreibt und was verlangt wird. Eine Übersetzungs-App gibt dir eine Idee, aber unterschreib nichts nur auf dieser Grundlage. Das Welcome Center in der Ruppertstraße 11 hilft Neuankommenden ohne Termin.",
      },
    ],
    resources: [
      {
        id: "res-letters-1",
        title: "Rundfunkbeitrag auf Englisch",
        description: "Wohnung anmelden oder melden, wer schon zahlt",
      },
      {
        id: "res-letters-2",
        title: "Verbraucherzentrale Bayern",
        description: "Unabhängige Beratung für Verbraucher",
      },
      {
        id: "res-letters-3",
        title: "Online Anzeige erstatten",
        description: "Bayerische Polizei, wenn es nicht eilt. Bei Gefahr: 110.",
      },
    ],
    dossier: {
      facts: [
        { id: "court-order", value: "Widerspruch gegen einen Mahnbescheid: zwei Wochen." },
        { id: "withdrawal", value: "Einen online geschlossenen Vertrag widerrufen: 14 Tage." },
        {
          id: "broadcasting",
          value: "Der Rundfunkbeitrag beträgt 18,36 Euro im Monat pro Wohnung, nicht pro Person.",
        },
        { id: "block-cards", value: "Bankkarten sperren, Tag und Nacht: 116 116." },
      ],
      documents: [
        {
          id: "letters",
          label: "Jeder offizielle Brief, mit Umschlag",
          note: "Scanne ihn am Tag, an dem er kommt.",
        },
        { id: "contracts", label: "Deine Verträge und ihr Beginn" },
        {
          id: "cancellations",
          label: "Bestätigungen für alles, was du gekündigt hast",
          note: "Heb sie auf, bis die letzte Rechnung bezahlt ist.",
        },
      ],
    },
  },

  "essential-apps-munich": {
    title: "Wichtige Apps für den Alltag",
    metaTitle: "Wichtige Apps für den Alltag in München",
    summary:
      "Die wenigen Apps, die dir die ersten Monate erleichtern, von Tickets und Bankkonto bis zu Ärzten und deutschen Briefen, mit Kosten und Fallstricken.",
    updates: [
      {
        id: "tickets-2027",
        text: "Das Deutschlandticket steigt von 63 auf 66,80 Euro im Monat, die Version für Studierende in Bayern von 43 auf 46,80 Euro.",
      },
      {
        id: "u-bahn-2027",
        text: "U3 und U6 sollen zwischen Sendlinger Tor und Implerstraße bis zum 1. August 2027 gesperrt sein. Prüfe deine Strecke in der App.",
      },
    ],
    sections: [
      {
        id: "transport-apps",
        title: "In der Stadt unterwegs sein",
        answer:
          "Installiere die MVV-App oder MVGO. Beide zeigen Verbindungen und verkaufen Tickets. Fährst du fast jeden Tag, ist ein Abo günstiger.",
        content: `- **MVV-App:** das ganze Münchner Netz. Die Swipe-Funktion berechnet den Fahrpreis für dich: beim Einsteigen einchecken, beim Aussteigen auschecken.
- **MVGO:** dieselben Tickets, dazu Räder und Roller in der Nähe.
- **DB Navigator:** für Züge über München hinaus.
- **MyRadl:** die Leihräder der Stadt. 1 Euro pro 30 Minuten, höchstens 9 Euro für 24 Stunden. Gib das Rad an einer offiziellen Station zurück, sonst zahlst du 20 Euro extra.

**Abos ab Januar 2027:** das Deutschlandticket kostet 66,80 Euro im Monat. Studierende in Bayern zahlen 46,80 Euro. Hier steht, [wie du es bestellst](/guides/student-life-munich).`,
      },
      {
        id: "banking-apps",
        title: "Ein Bankkonto eröffnen",
        answer:
          "Für Miete, Gehalt und Versicherung brauchst du ein Konto mit IBAN. Vergleiche die monatliche Gebühr und wo du kostenlos Geld abheben kannst.",
        content: `- **Online-Banken** wie N26 oder DKB eröffnen Konten per App oder Videoanruf.
- **Filialbanken** wie die Stadtsparkasse München lassen dich mit einem Menschen sprechen. Das hilft, wenn deine Papiere ungewöhnlich sind.
- **Basiskonto:** wer sich rechtmäßig in der EU aufhält, kann eines verlangen, auch ohne feste Adresse. Die Bank muss es innerhalb von zehn Geschäftstagen anbieten. Ablehnen darf sie, wenn du schon ein funktionierendes Konto in Deutschland hast.
- **Sperrkonto:** es zahlt nur jeden Monat einen festen Betrag auf dein normales Konto. Du brauchst beide.

**Geld nach Hause schicken:** vergleiche Gebühr und Wechselkurs zusammen. Dienste wie Wise zeigen beides vorher an.`,
      },
      {
        id: "mobile-contracts",
        title: "Einen Handytarif wählen",
        answer:
          "Fang mit einer Prepaid-SIM und deinem Reisepass an. Gehst du vielleicht nächstes Jahr wieder, bleib bei Prepaid.",
        content: `Eine Prepaid-SIM bekommst du im Supermarkt, in der Drogerie oder online, und du kannst jederzeit aufhören. Du musst gesetzlich deine Identität nachweisen, meist per Videoanruf oder in einer Postfiliale. Prüfe vorher, ob der Anbieter deinen Reisepass akzeptiert.

Die Netze sind Telekom, Vodafone, O2 und 1&1. Günstigere Marken nutzen dieselben Netze: Congstar läuft über Telekom, ALDI TALK über O2.`,
        warning:
          "Aus einem 24-Monats-Vertrag mit Handy kommst du meist nicht früher heraus, auch wenn du Deutschland verlässt.",
      },
      {
        id: "food-apps",
        title: "Essen bestellen und beim Einkauf sparen",
        answer:
          "Sonntags und an Feiertagen sind die Läden zu, kauf also am Samstag ein. In den Apps der Supermärkte gibt es Preise, die sonst nicht jeder bekommt.",
        content: `- **Lieferando und Wolt:** Lieferung. Das Label "halal" vergeben die Restaurants selbst, frag also nach, wenn es dir wichtig ist.
- **Too Good To Go:** übriges Essen aus Bäckereien und Cafés für wenig Geld. Aussuchen kannst du nicht, lies also die Beschreibung, wenn du Schwein oder Alkohol meidest.
- **Lidl Plus, REWE, Edeka, Penny, Kaufland:** wöchentliche Angebote und Coupons.

Sonntags findest du trotzdem Läden in großen Bahnhöfen, Tankstellen und manche Bäckereien.

Nimm etwas Bargeld mit. Kleine Cafés, Bäckereien und manche Ämter nehmen keine Karten.

> Halal-Metzger und marokkanische Restaurants zeigt [unsere Karte](/map).`,
      },
      {
        id: "admin-and-study",
        title: "Papierkram, Ärzte und Deutsch meistern",
        answer:
          "Installiere die App deiner Krankenkasse, Doctolib, einen Scanner und eine Übersetzungs-App. Damit hast du fast alles, was Ämter und Ärzte verlangen.",
        content: `- **Scannen:** Dateien oder Notizen auf dem iPhone, Google Drive auf Android. Microsoft Lens wurde 2026 eingestellt.
- **DeepL:** gut, um deutsche Briefe zu verstehen. Verlass dich nicht allein darauf, wenn du etwas unterschreibst, und lass Passnummern und medizinische Angaben weg.
- **App deiner Krankenkasse:** Bescheinigungen, Krankschreibungen und Nachrichten.
- **Doctolib:** Arzttermine, mit Filter nach Sprache.
- **NINA oder KATWARN:** Warnungen vor Unwettern und Großbränden.
- **Deutsch lernen:** die Deutsche Welle hat kostenlose Kurse ab dem Anfängerniveau. Kombiniere sie mit einem Kurs, in dem du sprichst.

**Post zählt weiterhin.** Ämter schreiben Briefe, also gehört dein voller Name auf den Briefkasten. Siehe [Briefe und Verträge](/guides/letters-contracts-scams).`,
      },
    ],
    resources: [
      {
        id: "res-apps-1",
        title: "MVV",
        description: "Verbindungen, Tickets und Preise für München",
      },
      {
        id: "res-apps-5",
        title: "MyRadl",
        description: "Münchens Leihräder, Stationen und Preise",
      },
      {
        id: "res-apps-4",
        title: "Deutschkurse der Deutschen Welle",
        description: "Kostenlose, aufgebaute Deutschkurse für alle Niveaus",
      },
    ],
    dossier: {
      facts: [
        {
          id: "ticket",
          value:
            "Deutschlandticket: 66,80 Euro im Monat ab 2027. Studierende in Bayern: 46,80 Euro.",
        },
        {
          id: "bank",
          value: "Wer sich rechtmäßig in der EU aufhält, kann ein Basiskonto verlangen.",
        },
      ],
      documents: [
        {
          id: "passport",
          label: "Reisepass",
          note: "Zum Freischalten einer SIM-Karte und für die Kontoeröffnung.",
        },
        {
          id: "registration",
          label: "Meldebestätigung von der Anmeldung",
          note: "Viele Banken fragen danach. Fürs Basiskonto nicht nötig.",
        },
        {
          id: "enrolment",
          label: "Immatrikulationsbescheinigung",
          note: "Für das Studierendenticket. Höchstens zwei Monate alt.",
        },
      ],
    },
  },
};
