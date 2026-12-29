// ============================================
// Atlas Munich – figures that change
//
// An amount that appears in more than one place is written here once, with the
// official page it comes from, and every guide and FAQ in all three languages
// quotes it from here: `${f.studentTicket} euros a month`. When the MVG raises
// the price, one line changes.
//
// When a figure changes: open `source`, correct `value`, move `checked` to
// today and `until` to the next date it can change, then read the sentences
// around it (search for the key). A figure used in one place only stays there.
//
// `npm run guides:freshness` lists the figures that are due a check.
// ============================================

export interface Fact {
  value: number;
  /** What it is, for whoever has to check it next. */
  what: string;
  source: string;
  /** ISO date somebody last compared `value` with `source`. */
  checked: string;
  /** ISO date it takes effect, when that is known. */
  from?: string;
  /** ISO date by which it has to be checked again. */
  until: string;
}

const CITY_PERMIT =
  "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/";
const CITY_WORK = "https://stadt.muenchen.de/infos/studium-arbeiten-aufenthaltsrecht.html";

export const FACTS = {
  studentTicket: {
    value: 46.8,
    what: "Bayerisches Ermäßigungsticket for students, euros a month",
    source: "https://www.mvg.de/abos-tickets/abos/ermaessigungsticket",
    checked: "2026-12-29",
    from: "2027-01-01",
    until: "2027-10-01",
  },
  deutschlandticket: {
    value: 66.8,
    what: "Deutschlandticket, euros a month",
    source: "https://www.mvg.de/news/tarifwechsel",
    checked: "2026-12-29",
    from: "2027-01-01",
    until: "2027-10-01",
  },
  semesterFee: {
    value: 97,
    what: "Semesterbeitrag at LMU, TUM and HM, summer semester 2027, euros",
    source:
      "https://www.lmu.de/en/workspace-for-students/abc-study-guide/continuation-of-registration/",
    checked: "2026-12-29",
    until: "2027-07-01",
  },
  averageRent: {
    value: 15.38,
    what: "Average cold rent in the Mietspiegel 2025, euros per square metre",
    source: "https://stadt.muenchen.de/infos/mietspiegel.html",
    checked: "2026-12-29",
    until: "2027-03-01",
  },
  residenceRent: {
    value: 400.6,
    what: "Average rent in a Studierendenwerk residence, euros a month",
    source: "https://www.studierendenwerk-muenchen-oberbayern.de/en/accommodation/",
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  blockedAccount: {
    value: 11904,
    what: "Blocked account for a first student permit, euros",
    source: CITY_PERMIT,
    checked: "2026-12-29",
    until: "2027-09-01",
  },
  monthlyFunds: {
    value: 992,
    what: "Proof of funds for a student permit, euros a month",
    source: CITY_PERMIT,
    checked: "2026-12-29",
    until: "2027-09-01",
  },
  permitFirst: {
    value: 100,
    what: "First student residence permit in Munich, euros",
    source: CITY_PERMIT,
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  permitExtension: {
    value: 93,
    what: "Extension by more than three months, euros",
    source: CITY_PERMIT,
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  permitShortExtension: {
    value: 96,
    what: "Extension by up to three months, euros",
    source: CITY_PERMIT,
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  workDays: {
    value: 140,
    what: "Full days a non-EU student may work per calendar year, § 16b (3) AufenthG",
    source: CITY_WORK,
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  workHalfDays: {
    value: 280,
    what: "The same limit in half days",
    source: CITY_WORK,
    checked: "2026-12-29",
    until: "2027-06-01",
  },
  minimumWage: {
    value: 14.6,
    what: "Minimum wage, euros an hour",
    source:
      "https://www.bmas.de/DE/Service/Presse/Pressemitteilungen/2026/mindestlohn-steigt-zum-ersten-januar-2027.html",
    checked: "2026-12-23",
    from: "2027-01-01",
    until: "2027-12-01",
  },
  miniJob: {
    value: 633,
    what: "Mini-job limit, euros a month",
    source: "https://magazin.minijob-zentrale.de/minijob-grenze-2027/",
    checked: "2026-12-29",
    from: "2027-01-01",
    until: "2027-12-01",
  },
  taxAllowance: {
    value: 12348,
    what: "Taxable income without income tax in 2026, euros, § 32a EStG",
    source: "https://www.gesetze-im-internet.de/estg/__32a.html",
    checked: "2026-12-23",
    until: "2027-02-01",
  },
  broadcastingFee: {
    value: 18.36,
    what: "Rundfunkbeitrag, euros a month per flat",
    source: "https://www.rundfunkbeitrag.de/welcome/english",
    checked: "2026-12-23",
    until: "2027-06-01",
  },
} satisfies Record<string, Fact>;

export type FactKey = keyof typeof FACTS;

/** French sets a no-break space between thousands, or the figure can wrap. */
const MARKS = {
  en: { thousands: ",", decimal: "." },
  de: { thousands: ".", decimal: "," },
  fr: { thousands: "\u00a0", decimal: "," },
} as const;

/** 11904 → "11,904", "11.904", "11 904"; 46.8 → "46.80", "46,80". */
export function formatFigure(value: number, locale: keyof typeof MARKS): string {
  const { thousands, decimal } = MARKS[locale];
  const [whole, cents] = value.toFixed(Number.isInteger(value) ? 0 : 2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, thousands);
  return cents ? grouped + decimal + cents : grouped;
}

/** Every figure as text in one language, for the content files to quote. */
export function figuresIn(locale: keyof typeof MARKS): Record<FactKey, string> {
  return Object.fromEntries(
    Object.entries(FACTS).map(([key, fact]) => [key, formatFigure(fact.value, locale)])
  ) as Record<FactKey, string>;
}
