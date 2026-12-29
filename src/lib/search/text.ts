// ============================================
// Atlas Munich – text handling for search
//
// Small and dependency-free on purpose: fold, split, stem lightly, and know a
// few words that mean the same thing in the three languages our readers write
// in. The ranking itself lives in ./rank.ts.
// ============================================

/** Lowercase, without accents: "Bürgerbüro" and "burgerburo" are one word. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Words that carry no topic. Without this list "how much is the …" matches
    every document we have. Written folded. */
const STOPWORDS = new Set(
  `a about after all also am an and any anyone are as at be because been before being but by can cannot
   could did do does doing done don else ever every find for from get gets getting give go going good had has have
   having he hello help her here hey hi him his how however i if in into is it its just know let like
   long look looking make many may me mean means much must my need needed needs no not now of off ok on one only or
   other our out over please possible really s should so some someone something still such t take tell than
   thank thanks that the their them then there these they thing things this those to too under until up us use very
   want wants was way we well were what when where whether which while who whom whose why will with without would yes yet you your
   won don isn aren wasn doesn didn couldn shouldn wouldn feel feeling
   munich munchen
   aber alle allem allen aller alles als also am an auch auf aus bei beim bin bis bist bitte brauche brauchen
   braucht da damit dann darf das dass dein deine deinem deinen deiner dem den denn der des dich die dies diese diesem
   diesen dieser dieses dir doch du durch ein eine einem einen einer eines er es etwas euch fur gibt gerne geht gut habe haben hallo
   hat hatte hier ich ihr ihre im in ins ist ja jetzt kann kannst kein keine keinen konnen konnte lange lautet mache machen mal man mehr mein
   meine meinem meinen meiner mich mir mit muss mussen nach nicht nichts noch nur ob oder ohne schon sehr sein seine
   sich sie sind so soll sollte uber um und uns unser unter viel viele vom von vor wann war warum was
   welche welchem welchen welcher welches wenn wer werde werden wie wieso will wir wird wo wollen wurde zu zum zur
   ai ait alors apres as au aucun aussi autre aux avant avec avez avoir avons beaucoup besoin bien bonjour ce cela ces cet cette
   ceux chez combien comme comment dans de des dois doit donc du elle elles en encore entre es est et etre eu faire fait faites
   faut il ils j je l la le les leur leurs longtemps lui ma mais me meme merci mes moi moins mon n ne nos notre nous on
   ont ou par parce pas peu peut peux plus pour pourquoi prendre pres qu quand que quel quelle quelles quels qui quoi sa sans se ses si
   son sont sur svp ta te tes toi ton tous tout toute toutes tres trop trouver tu un une vais veut veux voir vos votre vous y`
    .split(/\s+/)
    .filter(Boolean)
);

/** Endings that change with number, case or gender but not with meaning. */
const SUFFIXES = [
  "ungen",
  "ments",
  "ings",
  "ing",
  "ies",
  "ern",
  "en",
  "es",
  "er",
  "ed",
  "e",
  "s",
  "n",
];

/**
 * A deliberately light stemmer. It only has to make two forms of one word
 * meet, in any of three languages, so it trims one ending and stops as soon as
 * the word would get too short to tell apart.
 */
export function stem(word: string): string {
  if (word.length < 5 || /\d/.test(word)) return word;
  for (const suffix of SUFFIXES) {
    if (word.endsWith(suffix) && word.length - suffix.length >= 4) {
      const base = word.slice(0, -suffix.length);
      if (suffix === "ungen") return `${base}ung`;
      if (suffix === "ments") return `${base}ment`;
      if (suffix === "ies") return `${base}y`;
      return base;
    }
  }
  return word;
}

/** Every word of a text, folded and stemmed, stopwords included. */
export function words(text: string): string[] {
  return fold(text).match(/[a-z0-9]+/g) ?? [];
}

/** The words that say what a text is about, stemmed. */
export function tokenize(text: string): string[] {
  return words(text)
    .filter((word) => word.length > 1 && !STOPWORDS.has(word))
    .map(stem);
}

/**
 * Words people use for the same thing. They bridge vocabulary, not grammar:
 * our guides say "Kaution" and "deposit", a reader may type "caution". Written
 * naturally and stemmed below, so the two never drift apart.
 */
const SYNONYM_GROUPS: string[][] = [
  "flat apartment housing wohnung appartement logement wohnungssuche",
  "room zimmer chambre wg colocation shared",
  "deposit kaution caution mietkaution",
  "landlord vermieter bailleur proprietaire wohnungsgeber",
  "scam betrug arnaque fraud fake escroquerie",
  "lease contract mietvertrag vertrag contrat bail",
  "doctor arzt arztin medecin docteur hausarzt gp physician generaliste",
  "insurance versicherung krankenversicherung krankenkasse assurance mutuelle insurer caisse",
  "permit aufenthaltserlaubnis aufenthaltstitel visa visum titre sejour residence",
  "anmeldung registration register declaration domicile anmelden",
  "appointment termin rendezvous rdv",
  "job work arbeit arbeiten travail travailler emploi jobben",
  "ticket semesterticket deutschlandticket transport abonnement abo",
  "account konto compte bankkonto bank banque",
  "cost costs price kosten kostet prix coute fee fees gebuhr frais tarif cout",
  "tax taxes steuer steuern impot impots finanzamt",
  "sick ill krank malade illness",
  "therapist therapy psychologist psychologue depression depressed anxiety mental psychisch therapeut therapie crisis krise crise lonely alone einsam allein seul",
  "tuition studiengebuhren scolarite",
  "emergency notfall urgence urgent",
  "extend extension renew renewal verlangern verlangerung prolonger prolongation renouveler renouvellement",
  "wage salary lohn gehalt salaire mindestlohn",
  "phone handy mobile sim telephone forfait handytarif",
  "degree diploma diplome abschluss recognition anerkennung reconnaissance zeugnisbewertung",
  "medicine medikament medikamente medicament pharmacy apotheke pharmacie prescription rezept ordonnance",
  "broadcasting rundfunkbeitrag gez redevance",
  "bike bicycle fahrrad velo myradl",
  "canteen mensa cafeteria cantine",
  "dorm dormitory wohnheim residence studierendenwerk studentenwerk",
  "enrol enroll enrolment enrollment einschreiben einschreibung immatrikulation inscription inscrire",
  "travel reisen voyager voyage reise",
  "internship praktikum stage",
  "scholarship stipendium bourse",
].map((group) => [...new Set(group.split(" ").map(stem))]);

const SYNONYMS = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  for (const word of group) {
    const known = SYNONYMS.get(word) ?? new Set<string>();
    for (const other of group) if (other !== word) known.add(other);
    SYNONYMS.set(word, known);
  }
}

export function synonymsOf(token: string): ReadonlySet<string> {
  return SYNONYMS.get(token) ?? new Set();
}

/** True when two words differ by one typo: a swap, a miss or an extra letter. */
export function isOneTypoApart(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length - 1;
  let endB = b.length - 1;
  while (endA >= start && endB >= start && a[endA] === b[endB]) {
    endA--;
    endB--;
  }
  const restA = endA - start + 1;
  const restB = endB - start + 1;
  if (restA <= 1 && restB <= 1) return true;
  return restA === 2 && restB === 2 && a[start] === b[start + 1] && a[start + 1] === b[start];
}
