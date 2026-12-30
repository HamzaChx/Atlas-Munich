import type { FaqTranslation } from "@/types";
import { figuresIn } from "./facts";

const f = figuresIn("de");

// German overlay for faqs.ts, keyed by id. Addresses the reader as "du", like
// the guides. Keep it in step with the English answers: a test fails when an
// id is missing here.

export const faqTranslations: Record<string, FaqTranslation> = {
  "faq-general-1": {
    question: "Was sollte ich in meiner ersten Woche in München erledigen?",
    answer:
      "Fang mit deiner Adresse an, denn daran hängt der Rest. 1) Buche einen Termin im Bürgerbüro für deine Anmeldung, sie ist innerhalb von zwei Wochen nach dem Einzug fällig. 2) Lass dir vom Vermieter die unterschriebene Wohnungsgeberbestätigung geben. 3) Kümmere dich um die Krankenversicherung, ohne sie kann dich die Uni nicht einschreiben. 4) Eröffne ein Bankkonto und besorge dir eine SIM-Karte. Wenn du mit einem Visum eingereist bist, notiere dir jetzt das Ablaufdatum und beantrage deine Aufenthaltserlaubnis deutlich früher online.",
  },
  "faq-general-2": {
    question: "Wie viel Geld brauche ich pro Monat in München?",
    answer: `Die LMU schätzt etwa 1.500 Euro im Monat. Das meiste davon ist die Miete: 700 bis 1.000 Euro für ein privates Zimmer oder eine Wohnung, 400 bis 600 Euro fürs Wohnheim, jeweils mit Nebenkosten. Die Ausländerbehörde verlangt nur einen Nachweis über ${f.monthlyFunds} Euro im Monat, und in München ist das knapp. Die studentische Krankenversicherung kostet etwa 140 bis 160 Euro, das Studierendenticket ab Januar 2027 ${f.studentTicket} Euro und der Rundfunkbeitrag ${f.broadcastingFee} Euro pro Wohnung. Leg für den ersten Monat auch die Kaution zurück, das können bis zu drei Kaltmieten sein.`,
  },
  "faq-general-3": {
    question: "Ist München eine gute Stadt für internationale Studierende?",
    answer:
      "Ja, wenn du weißt, was dich bei der Miete erwartet. Du findest hier zwei der bekanntesten Universitäten Deutschlands (TUM und LMU), viele Werkstudentenjobs, einen guten Nahverkehr und die Alpen vor der Tür. Schwierig ist es, eine Wohnung zu finden und zu bezahlen. Kümmere dich um beides früh.",
  },
  "faq-housing-1": {
    question: "Wie schwer ist es, in München eine Wohnung zu finden?",
    answer:
      "Schwer, aber machbar. Unserer Erfahrung nach solltest du zwei bis drei Monate vor dem Umzug anfangen und auf neue Anzeigen innerhalb weniger Stunden antworten. Halte deine Unterlagen als ein PDF bereit, aber schick den Einkommensnachweis erst, wenn sich der Vermieter für dich entschieden hat. Bewirb dich so früh wie möglich für ein Wohnheim, denn die Wartezeit beträgt ein bis sieben Semester. Eine Zwischenmiete ist ein guter erster Schritt, wenn du dich dort anmelden kannst.",
  },
  "faq-housing-3": {
    question: "Wie hoch darf die Kaution sein?",
    answer:
      "Höchstens drei Monatskaltmieten. Das ist die gesetzliche Grenze, und du darfst in drei Monatsraten zahlen, die erste zu Beginn des Mietverhältnisses. Der Vermieter muss die Kaution getrennt von seinem eigenen Geld anlegen und nach dem Auszug zurückzahlen, abzüglich berechtigter Forderungen. Zahl nie eine Kaution, bevor du die Wohnung gesehen und den Vertrag unterschrieben hast.",
  },
  "faq-housing-4": {
    question: "Was ist der Unterschied zwischen Kaltmiete und Warmmiete?",
    answer:
      "Die Kaltmiete ist die Grundmiete. Bei der Warmmiete kommen die Nebenkosten dazu, also laufende Kosten wie Heizung, Wasser und Hausverwaltung. Strom und Internet sind meist in keiner von beiden enthalten. Frag nach, bevor du zwei Wohnungen vergleichst.",
  },
  "faq-housing-5": {
    question: "Kann ich ohne SCHUFA mieten?",
    answer:
      "Ja. Die SCHUFA ist eine private Auskunftei, und wenn du gerade erst angekommen bist, weiß sie noch nichts über dich. Sag das offen und zeig, was du hast: einen Kontoauszug, eine Gehaltsabrechnung, einen Stipendienbescheid oder den Nachweis über dein Sperrkonto. Deine eigene SCHUFA-Datenkopie bekommst du kostenlos, ein Vermieter darf sie aber nicht verlangen, weil sie viel mehr über dich verrät als nötig.",
  },
  "faq-kvr-1": {
    question: "Was ist das KVR?",
    answer:
      "Das KVR (Kreisverwaltungsreferat) ist das städtische Amt hinter den meisten deiner Behördengänge. Zwei Stellen sind für dich wichtig. Im Bürgerbüro meldest du deine Adresse an, es gibt sechs Standorte. Die Servicestelle für Zuwanderung und Einbürgerung, die viele noch Ausländerbehörde nennen, ist in der Ruppertstraße 19 für Aufenthaltserlaubnisse zuständig. Wohnst du außerhalb der Stadt, zum Beispiel in Garching, ist das KVR nicht dein Amt: Du meldest dich in deiner Gemeinde an, und für den Aufenthaltstitel ist das Landratsamt München zuständig.",
  },
  "faq-kvr-2": {
    question: "Wie buche ich einen Termin im Bürgerbüro für die Anmeldung?",
    answer:
      "Online über die Terminseite der Stadt auf stadt.muenchen.de. Du kannst jedes der sechs Bürgerbüros wählen, nicht nur das nächste, und ohne Termin geht es nicht. Ist in deinen zwei Wochen nichts frei, buche den frühesten Termin, den du findest, und schau immer wieder nach abgesagten Terminen.",
  },
  "faq-kvr-3": {
    question: "Was passiert, wenn ich die 14-Tage-Frist für die Anmeldung verpasse?",
    answer:
      "Eine verspätete Anmeldung ist eine Ordnungswidrigkeit und kann bis zu 1.000 Euro Bußgeld kosten. Melde dich so schnell wie möglich an und warte nicht noch länger. Wenn rechtzeitig kein Termin frei war, heb einen Screenshot oder die Terminbestätigung auf, die zeigt, dass du es versucht hast.",
  },
  "faq-kvr-4": {
    question: "Welche Unterlagen brauche ich für die Anmeldung?",
    answer:
      "Zwei Dinge: einen gültigen Pass oder Personalausweis für jede Person, die du anmeldest, und die Wohnungsgeberbestätigung mit der Unterschrift deines Vermieters. Der Meldeschein ist freiwillig, spart aber Zeit, wenn du ihn vorher ausfüllst. Fehlt die Bestätigung des Vermieters, bring die Erklärung der Stadt zur fehlenden Bestätigung mit und reiche die unterschriebene innerhalb von zwei Wochen nach. Ein Mietvertrag ersetzt sie nicht.",
  },
  "faq-kvr-5": {
    question: "Was ist eine Wohnungsgeberbestätigung?",
    answer:
      "Das ist die schriftliche Bestätigung, dass du eingezogen bist. Wer dir die Wohnung gibt, muss sie innerhalb von zwei Wochen nach dem Einzug unterschreiben: der Eigentümer, die Hausverwaltung oder der Hauptmieter, von dem du mietest. Bitte schon bei der Vertragsunterschrift darum. Weigert sich jemand oder verzögert es, kannst du dich in München trotzdem anmelden, mit der Erklärung der Stadt zur fehlenden Bestätigung. Danach hast du zwei Wochen, um die unterschriebene nachzureichen. Sag dem Amt also Bescheid, wenn der Vermieter sich weiter weigert.",
  },
  "faq-kvr-6": {
    question: "Wie beantrage ich eine Aufenthaltserlaubnis zum Studium?",
    answer:
      "Online und ohne Termin. 1) Melde zuerst deine Adresse an. 2) Fülle das Online-Formular der Stadt für die Aufenthaltserlaubnis zum Studium aus und lade deine Unterlagen hoch. 3) Speichere die Bestätigung, die danach erscheint: Sie beweist, dass dein Aufenthalt bis zur Entscheidung erlaubt bleibt. 4) Warte, bis dir die Behörde einen Termin schickt. Stell den Antrag, bevor dein Visum oder deine jetzige Erlaubnis abläuft.",
  },
  "faq-kvr-7": {
    question: "Welche Unterlagen brauche ich für die Aufenthaltserlaubnis?",
    answer: `Das ausgefüllte Antragsformular, deinen gültigen Pass, ein digitales biometrisches Foto, deinen Zulassungsbescheid oder die Immatrikulationsbescheinigung, einen Nachweis über eine Krankenversicherung, die mindestens ein Jahr gilt, und einen Finanzierungsnachweis. Beim ersten Antrag ist das meist ein Sperrkonto mit ${f.blockedAccount} Euro. Ein Stipendium, eine Verpflichtungserklärung oder eine notarielle Erklärung deiner Eltern geht auch. Dazu kommt dein Einreisevisum, falls du eins gebraucht hast.`,
  },
  "faq-kvr-8": {
    question: "Wie lange dauert die Aufenthaltserlaubnis und was kostet sie?",
    answer: `Die Bearbeitung kann bis zu 10 Monate dauern, und die TUM rät ihren Studierenden, mit etwa einem Jahr zu rechnen. Stell den Antrag also so früh wie möglich. Die erste Erlaubnis kostet ${f.permitFirst} Euro. Eine Verlängerung kostet ${f.permitExtension} Euro, oder ${f.permitShortExtension} Euro, wenn sie höchstens drei Monate gilt. Kostenlos ist es, wenn dein Stipendium aus deutschen öffentlichen Mitteln, von einer deutschen Stiftung oder aus einem EU-Programm kommt. In München wird sie Studierenden meist für drei Jahre erteilt, oder für die Dauer des Studiums, wenn es kürzer ist.`,
  },
  "faq-kvr-9": {
    question: "Was ist eine Fiktionsbescheinigung?",
    answer:
      "Ein Papier, das bestätigt, dass dein Aufenthalt als erlaubt gilt, solange über deinen Antrag entschieden wird. Hast du in München rechtzeitig online beantragt, steht das schon in der Bestätigung, die du nach dem Absenden speicherst: Dein altes Visum oder deine alte Erlaubnis gilt weiter, und du darfst wie bisher arbeiten. Verreise nicht nur mit dieser Bestätigung. Ist dein Visum oder Titel abgelaufen, brauchst du für die Rückkehr die Fiktionsbescheinigung selbst, und mit einer Art davon (§ 81 Abs. 3, wenn du ohne Visum eingereist bist) darfst du gar nicht wieder einreisen. Frag die Behörde rechtzeitig danach, bevor du buchst. Nach dem Gesetz muss sie dir eine ausstellen.",
  },
  "faq-kvr-10": {
    question: "Wann sollte ich meine Aufenthaltserlaubnis verlängern?",
    answer:
      "Bevor sie abläuft, das ist die eine feste Regel. Eine offizielle Mindestfrist gibt es nicht, aber die Bearbeitung kann bis zu 10 Monate dauern. Die TUM rät ihren Studierenden deshalb, den Antrag ein Jahr vorher zu stellen. Du brauchst eine aktuelle Immatrikulationsbescheinigung, einen neuen Finanzierungsnachweis und einen Nachweis der Krankenversicherung, ab dem 4. Semester auch deine Notenübersicht. Stellst du den Antrag zu spät, verlierst du den automatischen Schutz, der deinen Aufenthalt erlaubt hält.",
  },
  "faq-kvr-11": {
    question: "Mein Fall bei der Ausländerbehörde ist dringend. Was kann ich tun?",
    answer:
      "Läuft deine Erlaubnis bald ab, schick den Online-Antrag jetzt ab, statt auf perfekte Unterlagen zu warten. Ab dann schützt dich die Bestätigung. Für nachweisbare Notfälle, etwa eine dringende Reise oder einen Job, den du sonst verlierst, hat die Stadt einen Notfallservice für Studierende und Absolventen. Du brauchst einen Termin, die Buchung ist kostenlos, und du musst einen Nachweis mitbringen. Ein neuer Job gilt nicht als Notfall. Für alles andere schreib über das Kontaktformular der Servicestelle oder ruf unter +49 89 233-96010 an.",
  },
  "faq-kvr-12": {
    question: "Muss ich mich anmelden, wenn ich nur vorübergehend irgendwo wohne?",
    answer:
      "Das kommt auf die Unterkunft an. Ein Hotel oder Hostel zählt nicht als Einzug. Bist du nirgends sonst in Deutschland gemeldet, musst du dich erst anmelden, wenn der Aufenthalt länger als drei Monate dauert. Ziehst du nach München, zählt eine Zwischenmiete oder eine möblierte Wohnung für ein paar Monate dagegen schon. Die 14 Tage laufen also ab dem Einzug, auch wenn du bald wieder umziehen willst. Nur wer sonst im Ausland wohnt und eine Weile hier ist, ohne sich niederzulassen, hat drei Monate Zeit.",
  },
  "faq-kvr-13": {
    question: "Wie erreiche ich die Ausländerbehörde?",
    answer:
      "Bist du in der Stadt gemeldet, ist es die Servicestelle für Zuwanderung und Einbürgerung, die zum KVR gehört. Du findest sie in der Ruppertstraße 19, 80337 München, Eingang C, nur mit Termin. Die Telefonnummer ist +49 89 233-96010, und auf ihrer Seite auf stadt.muenchen.de gibt es ein Kontaktformular. Bist du in Garching oder einer anderen Gemeinde im Landkreis München gemeldet, wende dich an das Landratsamt München. Für die Anmeldung deiner Adresse gehst du ins Bürgerbüro.",
  },
  "faq-health-1": {
    question: "Brauche ich eine Krankenversicherung, bevor ich mich einschreiben kann?",
    answer:
      "Ja. Bevor dich die Uni einschreiben kann, braucht sie eine digitale Meldung von einer gesetzlichen Krankenkasse. Du gibst kein Papier ab, sondern bittest eine Kasse wie TK, AOK oder Barmer, die Meldung zu schicken, und zwar spätestens zwei Wochen vor Semesterbeginn. Das gilt auch, wenn du privat oder in einem anderen EU-Land versichert bist.",
  },
  "faq-health-2": {
    question: "Was kostet die studentische Krankenversicherung?",
    answer:
      "Es sind 87,38 Euro im Monat für die Krankenversicherung plus der Zusatzbeitrag deiner Kasse, dazu 30,78 Euro für die Pflegeversicherung, oder 38,48 Euro ab Januar 2027, wenn du 23 oder älter bist und keine Kinder hast. Zusammen sind das je nach Kasse etwa 140 bis 160 Euro im Monat.",
  },
  "faq-health-3": {
    question: "Ich brauche nachts oder am Wochenende einen Arzt. Wen rufe ich an?",
    answer:
      "Ruf 112 an, wenn ein Leben in Gefahr sein könnte. Kann es nicht warten, bis die Praxis öffnet, ist aber nicht lebensbedrohlich, ruf den ärztlichen Bereitschaftsdienst unter 116117 an, rund um die Uhr. Am Telefon wird Deutsch gesprochen, auf 116117.de gibt es auch englische Seiten. In einer seelischen Krise erreichst du die Krisendienste Bayern unter 0800 655 3000, kostenlos, Tag und Nacht, mit Dolmetschern für mehr als 120 Sprachen.",
  },
  "faq-uni-1": {
    question: "Gibt es noch ein Semesterticket?",
    answer: `Nein. Es ist mit dem Wintersemester 2023/24 weggefallen, und dein Studierendenausweis ist kein Fahrschein. Studierende in Bayern bekommen stattdessen das Deutschlandticket vergünstigt (Bayerisches Ermäßigungsticket), für ${f.studentTicket} Euro im Monat ab Januar 2027 (vorher 43 Euro). Es ist ein Monatsabo und gilt im Nah- und Regionalverkehr in ganz Deutschland. Du bestellst es online, zum Beispiel bei der MVG, mit einer Immatrikulationsbescheinigung, die höchstens zwei Monate alt ist, und schickst alle sechs Monate eine neue. Das normale Deutschlandticket kostet ab Januar 2027 ${f.deutschlandticket} Euro.`,
  },
  "faq-uni-2": {
    question: "Wann sollte ich mich einschreiben?",
    answer:
      "Sobald du deinen Zulassungsbescheid hast, und vor der Frist, die darin steht. Du brauchst die Meldung der Krankenkasse, deine Zeugnisse und den rechtzeitig bezahlten Semesterbeitrag. Die Anmeldung bei der Stadt ist keine Voraussetzung, warte also nicht darauf.",
  },
  "faq-uni-4": {
    question: "Ist das Studium in München für Nicht-EU-Studierende kostenlos?",
    answer: `An der LMU gibt es für normale Studiengänge keine Studiengebühren. Die TUM verlangt sie von Nicht-EU-Studierenden, die im Wintersemester 2024/25 oder später angefangen haben: meist 2.000 oder 3.000 Euro pro Semester im Bachelor und 4.000 oder 6.000 Euro im Master. Für neue Studierende steigen die Sätze ab dem Wintersemester 2027/28. Die Hochschule München verlangt von Nicht-EU-Studierenden, die sich im Wintersemester 2026/27 oder später erstmals einschreiben, 500 Euro pro Semester im Bachelor und 700 Euro im Master. Es gibt Befreiungen und Stipendien mit eigenen Fristen, schau auf die Seite deines Studiengangs. Dazu kommt für alle der Semesterbeitrag, an allen drei Hochschulen ${f.semesterFee} Euro.`,
  },
  "faq-uni-3": {
    question: "Was ist das Studierendenwerk?",
    answer:
      "Das Studierendenwerk München Oberbayern kümmert sich um das Studentenleben außerhalb des Hörsaals: die Mensa, Wohnheime, BAföG und kostenlose Beratung bei sozialen, rechtlichen und psychischen Fragen. Dein Semesterbeitrag hilft, das zu bezahlen, also nutz es.",
  },
  "faq-food-1": {
    question: "Wo finde ich Halal-Fleisch in München?",
    answer:
      "Fang rund um den Hauptbahnhof an, dort liegen türkische und arabische Läden nah beieinander. Unsere Karte zeigt Halal-Metzgereien und Lebensmittelläden in der ganzen Stadt, und du kannst nach Kategorie filtern.",
  },
  "faq-food-2": {
    question: "Gibt es marokkanische Restaurants in München?",
    answer:
      "Ja. Öffne die Karte und filtere nach Restaurants, dann siehst du die marokkanischen und nordafrikanischen Lokale, die wir kennen. Fehlt dein Lieblingsladen, sag uns in der Community Bescheid.",
  },
  "faq-food-3": {
    question: "Wo finde ich marokkanische Gewürze und Zutaten?",
    answer:
      "Türkische und arabische Lebensmittelläden haben meist Couscous, Ras el Hanout und die meisten Gewürze. Schau dir die Lebensmittelläden auf unserer Karte an, am besten zuerst rund um den Hauptbahnhof.",
  },
  "faq-career-1": {
    question: "Dürfen internationale Studierende in Deutschland arbeiten?",
    answer: `Ja. EU-Studierende dürfen ohne Einschränkung arbeiten. Nicht-EU-Studierende mit einer Aufenthaltserlaubnis zum Studium dürfen ${f.workDays} volle oder ${f.workHalfDays} halbe Tage pro Kalenderjahr arbeiten (§ 16b Abs. 3 AufenthG). Ein Tag mit bis zu vier Stunden ist ein halber. Du kannst auch nach Wochen zählen: Eine Woche mit bis zu 20 Stunden in der Vorlesungszeit oder jede Woche in den Semesterferien zählt dann als 2,5 Tage. Studentische Jobs an deiner Uni (HiWi, Tutor) und Pflichtpraktika zählen nicht. Willst du mehr arbeiten, brauchst du vorher die Erlaubnis der Ausländerbehörde.`,
  },
  "faq-career-2": {
    question: "Was ist ein Werkstudent?",
    answer: `Jemand, der neben dem Studium in Teilzeit arbeitet: höchstens 20 Stunden pro Woche in der Vorlesungszeit, in den Ferien auch mehr. Dafür gehen von deinem Lohn keine Beiträge zur Kranken-, Pflege- und Arbeitslosenversicherung ab, nur zur Rentenversicherung. Bei Nicht-EU-Studierenden zählt der Job auch zur Grenze von ${f.workDays} Tagen im Aufenthaltstitel, auch in den Ferien. Mit 20 Stunden pro Woche verbraucht er höchstens 2,5 Tage pro Woche, du bleibst also das ganze Jahr unter der Grenze.`,
  },
  "faq-career-5": {
    question: "Wie hoch ist der Mindestlohn, und wie viel darf ich im Minijob verdienen?",
    answer: `Der Mindestlohn liegt 2026 bei 13,90 Euro pro Stunde und steigt am 1. Januar 2027 auf ${f.minimumWage} Euro. Die Minijob-Grenze steigt mit, von durchschnittlich 603 auf ${f.miniJob} Euro im Monat. Bis dahin gehen von deinem Lohn in der Regel weder Steuern noch Sozialabgaben ab, außer der Rentenversicherung, von der du dich befreien lassen kannst.`,
  },
  "faq-career-3": {
    question: "Wie finde ich als Student einen Job in München?",
    answer:
      'Such nach "Werkstudent München" auf LinkedIn, StepStone und Indeed und schau ins Jobportal deiner Uni, dort suchen Arbeitgeber gezielt Studierende. Auch die Karriereseiten der Firmen und Jobmessen lohnen sich. Schon einfaches Deutsch vergrößert die Auswahl deutlich.',
  },
  "faq-career-4": {
    question: "Wird mein marokkanischer Abschluss in Deutschland anerkannt?",
    answer:
      "Schau zuerst in anabin (anabin.kmk.org) nach, der offiziellen Datenbank für ausländische Abschlüsse und Hochschulen. Will ein Arbeitgeber oder Amt einen Nachweis, kannst du bei der ZAB, der Zentralstelle für ausländisches Bildungswesen, eine Zeugnisbewertung beantragen. Für ein weiteres Studium entscheidet die Hochschule selbst, frag dort die Zulassungsstelle.",
  },
  "faq-apps-1": {
    question: "Welche Apps brauche ich in München?",
    answer:
      "Für den Anfang: die MVV-App oder MVGO für den Nahverkehr, DB Navigator für Züge, die App deiner Bank, die deiner Krankenkasse und DeepL für Briefe auf Deutsch. Doctolib hilft bei Arztterminen, und die meisten WGs und Studigruppen schreiben über WhatsApp.",
  },
  "faq-apps-2": {
    question: "Wie kaufe ich Fahrkarten?",
    answer: `In der MVV-App, in MVGO oder im DB Navigator, oder am Automaten in jeder Station. Fährst du fast täglich, lohnt sich meist das Deutschlandticket: 63 Euro im Monat bis Ende 2026, danach ${f.deutschlandticket} Euro, und für Studierende in Bayern günstiger. Papiertickets aus dem Automaten musst du oft vor der Fahrt entwerten.`,
  },
  "faq-apps-3": {
    question: "Kann ich ohne feste Adresse ein Bankkonto eröffnen?",
    answer:
      "Ja. Wer sich legal in der EU aufhält, hat Anspruch auf ein Basiskonto, auch ohne festen Wohnsitz. Die Bank muss es dir innerhalb von zehn Geschäftstagen nach dem vollständigen Antrag anbieten (§ 31 ZKG). Bring deinen Reisepass mit, denn eine Fiktionsbescheinigung gilt nicht als Ausweis. Für ihre normalen Konten verlangen viele Banken trotzdem eine Meldebestätigung, nach der Anmeldung ist es also einfacher.",
  },
  "faq-apps-4": {
    question: "Ich habe einen Brief wegen des Rundfunkbeitrags bekommen. Muss ich zahlen?",
    answer: `Ja, der Brief ist echt. Der Rundfunkbeitrag kostet ${f.broadcastingFee} Euro im Monat pro Wohnung, nicht pro Person, egal ob du einen Fernseher hast. In einer WG zahlt eine Person, die anderen geben deren Beitragsnummer an. Im Wohnheim zählt ein Zimmer an einem allgemein zugänglichen Flur als eigene Wohnung. Bekommst du BAföG, kannst du dich auf Antrag befreien lassen.`,
  },
};
