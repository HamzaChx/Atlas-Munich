import { FAQ, HubKey } from "@/types";
import { figuresIn } from "./facts";

const f = figuresIn("en");

// ============================================
// Atlas Munich – general questions
//
// English source of truth. French and German live in faqs.fr.ts / faqs.de.ts,
// keyed by id, and are laid over this list by faqs-i18n.ts.
//
// These answers must agree with the guides. Amounts that a guide also quotes
// come from facts.ts, with their source and the date they were checked. The
// rest was checked on 2026-12-23 against the official page or statute it rests
// on. Sources for what appears only here:
//   - Monthly budget: LMU's page on living costs (undated, read 2026-12-29)
//   - Emergency service of the immigration office: stadt.muenchen.de (2026-12-29)
//   - Student insurance: tk.de, aok.de, §§ 5, 8, 175, 199a SGB V
//   - Broadcasting fee: rundfunkbeitrag.de
//   - Basic account: § 31 ZKG
// ============================================

export const faqs: FAQ[] = [
  // ─── First weeks ─────────────────────────────────────────────────────────────
  {
    id: "faq-general-1",
    hub: "community",
    question: "What should I do in my first week in Munich?",
    answer:
      "Start with your address, because the rest waits on it. 1) Book a Bürgerbüro appointment for your Anmeldung (city registration), which is due within two weeks of moving in. 2) Ask your landlord for the Wohnungsgeberbestätigung, the signed move-in confirmation. 3) Sort out health insurance, which your university needs before it can enrol you. 4) Open a bank account and get a SIM card. If you entered on a visa, note its end date now and apply for your residence permit online well before it.",
    tags: ["newcomer", "urgent"],
  },
  {
    id: "faq-general-2",
    hub: "community",
    question: "How much money do I need per month to live in Munich?",
    answer: `LMU estimates about 1,500 euros a month. Most of it is rent: 700 to 1,000 euros for a private room or flat, 400 to 600 euros for a student residence, running costs included. The immigration office only asks you to show ${f.monthlyFunds} euros a month, and in Munich that is tight. Student health insurance costs roughly 140 to 160 euros, the student ticket ${f.studentTicket} euros from January 2027, and the broadcasting fee ${f.broadcastingFee} euros per flat. For the first month, also set aside your deposit, which can be up to three months of cold rent.`,
    tags: ["newcomer", "budget-friendly"],
  },
  {
    id: "faq-general-3",
    hub: "community",
    question: "Is Munich a good city for international students?",
    answer:
      "Yes, if you go in with open eyes about rent. You get two of Germany's best known universities (TUM and LMU), plenty of jobs for working students, good public transport, and the Alps close by. The hard parts are finding a home and paying for it, so start both early.",
    tags: ["newcomer"],
  },

  // ─── Housing ─────────────────────────────────────────────────────────────────
  {
    id: "faq-housing-1",
    hub: "lifestyle",
    question: "How hard is it to find an apartment in Munich?",
    answer:
      "Hard, but doable. In our experience you should start two to three months before you need to move and answer new listings within hours. Keep your documents ready as one PDF, but send proof of income only once the landlord has chosen you. Apply for a student residence as early as possible, because the wait is one to seven semesters. A sublet (Zwischenmiete) is a good first step if you can register your address there.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "urgent"],
  },
  {
    id: "faq-housing-3",
    hub: "lifestyle",
    question: "How much deposit (Kaution) is normal?",
    answer:
      "At most three months of cold rent (Kaltmiete). That is the legal limit, and you may pay it in three monthly instalments, the first when the tenancy starts. The landlord must keep it separate from their own money and return it after you move out, minus legitimate claims. Never pay a deposit before you have seen the flat and signed the contract.",
    categoryKey: "rent-housing",
    tags: ["tips"],
  },
  {
    id: "faq-housing-4",
    hub: "lifestyle",
    question: "What is the difference between Kaltmiete and Warmmiete?",
    answer:
      "Kaltmiete (cold rent) is the base rent. Warmmiete (warm rent) adds the Nebenkosten, meaning running costs such as heating, water and building maintenance. Electricity and internet are usually not included in either, so ask before you compare two flats.",
    categoryKey: "rent-housing",
  },
  {
    id: "faq-housing-5",
    hub: "lifestyle",
    question: "Can I rent without a SCHUFA?",
    answer:
      "Yes. SCHUFA is a private credit bureau, and if you just arrived it has nothing on you yet. Say so openly and show what you do have: a bank statement, a payslip, a scholarship letter or proof of your blocked account. You can request your own SCHUFA data copy for free, but a landlord may not demand that copy, because it says much more about you than they need.",
    categoryKey: "rent-housing",
    tags: ["documents"],
  },

  // ─── KVR and residence ───────────────────────────────────────────────────────
  {
    id: "faq-kvr-1",
    hub: "lifestyle",
    question: "What is the KVR?",
    answer:
      "The KVR (Kreisverwaltungsreferat) is the city department behind most of your paperwork. Two parts of it matter to you. The Bürgerbüro registers your address, at six locations. The Servicestelle für Zuwanderung und Einbürgerung, which many people still call the Ausländerbehörde, handles residence permits at Ruppertstraße 19. If you live outside the city, for example in Garching, the KVR is not your office: your town registers your address, and the Landratsamt München handles your permit.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "official"],
  },
  {
    id: "faq-kvr-2",
    hub: "lifestyle",
    question: "How do I book a Bürgerbüro appointment for my Anmeldung?",
    answer:
      "Online, through the city's booking page at stadt.muenchen.de. You can pick any of the six Bürgerbüros, not just the closest one, and there are no walk-ins. If nothing is free within your two weeks, book the earliest slot you see and keep checking for cancellations.",
    categoryKey: "kvr-residence",
    tags: ["tips", "official"],
  },
  {
    id: "faq-kvr-3",
    hub: "lifestyle",
    question: "What happens if I miss the 14-day Anmeldung deadline?",
    answer:
      "Registering late is an administrative offence and can be fined up to 1,000 euros. Register as soon as you can and do not wait any longer once you have noticed. If no appointment was free in time, keep a screenshot or the booking confirmation that shows you tried.",
    categoryKey: "kvr-residence",
    tags: ["urgent", "official"],
  },
  {
    id: "faq-kvr-4",
    hub: "lifestyle",
    question: "What documents do I need for the Anmeldung?",
    answer:
      "Two things: a valid passport or ID card for every person you register, and the Wohnungsgeberbestätigung signed by your landlord. The registration form (Meldeschein) is optional, but filling it in beforehand saves time. If the landlord's confirmation is missing, bring the city's declaration explaining why, and hand in the signed confirmation within two weeks. A rental contract does not replace it.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-5",
    hub: "lifestyle",
    question: "What is a Wohnungsgeberbestätigung?",
    answer:
      "It is the written confirmation that you have moved in. Whoever gives you the flat has to sign it within two weeks of your move: the owner, the property manager, or the main tenant you rent from. Ask for it when you sign the contract. If they refuse or delay, you can still register in Munich with the city's declaration on the missing confirmation. You then have two weeks to hand in the signed one, so tell the office if the landlord keeps refusing.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-6",
    hub: "lifestyle",
    question: "How do I apply for a student residence permit?",
    answer:
      "Online, without an appointment. 1) Register your address first. 2) Fill in the city's online form for a residence permit for study and upload your documents. 3) Save the confirmation that appears, because it proves your stay remains legal while the office decides. 4) Wait for the office to send you an appointment. Apply before your visa or current permit expires.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-7",
    hub: "lifestyle",
    question: "What documents do I need for a residence permit?",
    answer: `The completed application form, your valid passport, a digital biometric photo, your admission letter or enrolment certificate, proof of health insurance valid for at least one year, and proof of financing. For a first application that is usually a blocked account with ${f.blockedAccount} euros. A scholarship, a sponsor's declaration (Verpflichtungserklärung) or a notarised declaration from your parents also works. Add your entry visa if you needed one.`,
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-8",
    hub: "lifestyle",
    question: "How long does a residence permit take and what does it cost?",
    answer: `Processing can take up to 10 months, and TUM tells its students to expect about a year, so apply as early as you can. A first permit costs ${f.permitFirst} euros. An extension costs ${f.permitExtension} euros, or ${f.permitShortExtension} euros if it is for three months or less. There is no fee if your scholarship comes from German public funds, a German foundation or an EU-funded programme. In Munich a student permit is usually granted for three years, or for the length of your course if that is shorter.`,
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-9",
    hub: "lifestyle",
    question: "What is a Fiktionsbescheinigung?",
    answer:
      "It is a paper saying that your stay counts as legal while the office decides on your application. If you applied on time in Munich, the confirmation you save after submitting the online form already states that your old visa or permit stays valid and that you may keep working as before. Do not travel on that confirmation alone. If your visa or permit has expired, you need the Fiktionsbescheinigung itself to come back, and one kind of it (§ 81 (3), for people who entered without a visa) does not allow re-entry at all. Ask the office for it well before you book. By law it has to give you one.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official"],
  },
  {
    id: "faq-kvr-10",
    hub: "lifestyle",
    question: "When should I extend my residence permit?",
    answer:
      "Before it expires, that is the one hard rule. There is no official minimum lead time, but processing can take up to 10 months, so TUM advises its students to apply a year ahead. You need a current enrolment certificate, new proof of financing and proof of health insurance, plus your transcript of records from the 4th semester onwards. If you apply late, you lose the automatic protection that keeps your stay legal.",
    categoryKey: "kvr-residence",
    tags: ["urgent", "official"],
  },
  {
    id: "faq-kvr-11",
    hub: "lifestyle",
    question: "My permit case is urgent. What can I do?",
    answer:
      "If your permit is about to expire, submit the online application now rather than waiting until the file is perfect. The confirmation protects your stay from that moment. For proven emergencies, such as an urgent trip or a job you would lose, the city has an emergency service for students and graduates. You need an appointment, booking it is free, and you have to bring proof. Starting a new job does not count as an emergency. For anything else, write through the contact form of the Servicestelle or call +49 89 233-96010.",
    categoryKey: "kvr-residence",
    tags: ["urgent", "official"],
  },
  {
    id: "faq-kvr-12",
    hub: "lifestyle",
    question: "Do I need to register if I am staying somewhere temporary?",
    answer:
      "It depends on what kind of place it is. A hotel or hostel does not count as moving in, and if you are not registered elsewhere in Germany you only have to register once the stay goes beyond three months. If you are moving to Munich, a sublet or a furnished flat for a few months does count, so the 14 days start on the day you move in, even if you plan to move again soon. Only people who normally live abroad and are here for a while, not to settle, have three months.",
    categoryKey: "kvr-residence",
    tags: ["newcomer"],
  },
  {
    id: "faq-kvr-13",
    hub: "lifestyle",
    question: "How do I contact the immigration office?",
    answer:
      "If you are registered in the city, it is the Servicestelle für Zuwanderung und Einbürgerung, which belongs to the KVR. You find it at Ruppertstraße 19, 80337 Munich, entrance C, by appointment only. The phone number is +49 89 233-96010, and its page on stadt.muenchen.de has a contact form. If you are registered in Garching or another town in the district of Munich, contact the Landratsamt München instead. For your address registration you need a Bürgerbüro.",
    categoryKey: "kvr-residence",
    tags: ["official"],
  },

  // ─── Health insurance ────────────────────────────────────────────────────────
  {
    id: "faq-health-1",
    hub: "lifestyle",
    question: "Do I need health insurance before I can enrol?",
    answer:
      "Yes. Your university needs a digital status notice from a German statutory health insurer before it can enrol you. You do not hand in a paper: you ask an insurer such as TK, AOK or Barmer to send the notice, and you do it at least two weeks before the semester starts. This also applies if you are insured privately or in another EU country.",
    categoryKey: "health-insurance",
    tags: ["urgent", "documents", "official"],
  },
  {
    id: "faq-health-2",
    hub: "lifestyle",
    question: "How much does student health insurance cost?",
    answer:
      "The student rate is 87.38 euros a month for health insurance plus your insurer's own surcharge (Zusatzbeitrag), and 30.78 euros for long-term care insurance, or 38.48 euros from January 2027 if you are 23 or older without children. That comes to roughly 140 to 160 euros a month, depending on the insurer.",
    categoryKey: "health-insurance",
    tags: ["budget-friendly", "official"],
  },
  {
    id: "faq-health-3",
    hub: "lifestyle",
    question: "I need a doctor at night or at the weekend. Whom do I call?",
    answer:
      "Call 112 if a life could be in danger. For anything that cannot wait until the practice opens but is not life-threatening, call 116117, the medical on-call service, around the clock. The phone line is in German, so ask a friend to help, or use the English pages on 116117.de. In a mental health crisis, call Krisendienste Bayern on 0800 655 3000, free, day and night, with interpreters for more than 120 languages.",
    categoryKey: "health-insurance",
    tags: ["urgent", "official"],
  },

  // ─── University ──────────────────────────────────────────────────────────────
  {
    id: "faq-uni-1",
    hub: "lifestyle",
    question: "Is there still a semester ticket?",
    answer: `No. It ended with the winter semester 2023/24, and your student card is not a ticket. Students in Bavaria can buy the discounted Deutschlandticket (Bayerisches Ermäßigungsticket) instead, for ${f.studentTicket} euros a month from January 2027 (43 euros before). It is a monthly subscription valid on local and regional transport in all of Germany. You order it online, for example from MVG, with an enrolment certificate that is not older than two months, and you send a new one every six months. The regular Deutschlandticket costs ${f.deutschlandticket} euros from January 2027.`,
    categoryKey: "university-life",
    tags: ["tips", "official"],
  },
  {
    id: "faq-uni-2",
    hub: "lifestyle",
    question: "When should I enrol at university?",
    answer:
      "As soon as you have your admission letter, and before the deadline printed in it. You need the health insurance notice, your certificates, and the semester fee paid on time. The Anmeldung is not a condition for enrolling, so do not wait for it.",
    categoryKey: "university-life",
    tags: ["urgent", "documents"],
  },
  {
    id: "faq-uni-4",
    hub: "lifestyle",
    question: "Is studying in Munich free for non-EU students?",
    answer: `At LMU, regular degree programmes charge no tuition. TUM does charge non-EU students who started in the winter semester 2024/25 or later: usually 2,000 or 3,000 euros a semester for a bachelor's and 4,000 or 6,000 euros for a master's. The rates for new students rise from the winter semester 2027/28. Hochschule München charges non-EU students who first enrolled in the winter semester 2026/27 or later 500 euros a semester for a bachelor's and 700 euros for a master's. There are waivers and scholarships with their own deadlines, so check the page of your programme. Everyone also pays the ${f.semesterFee} euro semester fee, at all three.`,
    categoryKey: "university-life",
    tags: ["budget-friendly", "official"],
  },
  {
    id: "faq-uni-3",
    hub: "lifestyle",
    question: "What is the Studierendenwerk?",
    answer:
      "The Studierendenwerk München Oberbayern looks after student life outside the lecture hall: the Mensa (canteens), student residences, BAföG (state student finance), and free advice on social, legal and mental health questions. Your semester fee helps pay for it, so use it.",
    categoryKey: "university-life",
  },

  // ─── Food (no category of its own: the map answers these) ────────────────────
  {
    id: "faq-food-1",
    hub: "lifestyle",
    question: "Where can I find halal meat in Munich?",
    answer:
      "Start around the Hauptbahnhof (central station), where Turkish and Arab shops sit close together. Our map lists halal butchers and groceries across the city, and you can filter it by category.",
    categoryKey: undefined,
    tags: ["community-verified"],
  },
  {
    id: "faq-food-2",
    hub: "lifestyle",
    question: "Are there Moroccan restaurants in Munich?",
    answer:
      "Yes. Open the map and filter by restaurants to see the Moroccan and other North African places we know of. If you have a favourite that is missing, tell us in the community.",
    categoryKey: undefined,
    tags: ["community-verified"],
  },
  {
    id: "faq-food-3",
    hub: "lifestyle",
    question: "Where can I find Moroccan spices and ingredients?",
    answer:
      "Turkish and Arab grocery stores usually carry couscous, ras el hanout and most spices. Look at the groceries on our map, starting around the Hauptbahnhof.",
    categoryKey: undefined,
    tags: ["tips"],
  },

  // ─── Career ──────────────────────────────────────────────────────────────────
  {
    id: "faq-career-1",
    hub: "lifestyle",
    question: "Can international students work in Germany?",
    answer: `Yes. EU students can work without restrictions. Non-EU students with a student residence permit can work ${f.workDays} full days or ${f.workHalfDays} half days per calendar year (§ 16b (3) AufenthG). A day of up to four hours is a half day. You can also count by week: a week with up to 20 hours during lectures, or any week in the semester break, then counts as 2.5 days. Student jobs at your own university (HiWi, tutor) and mandatory internships do not count. Working more needs permission from the immigration office first.`,
    categoryKey: "career",
    tags: ["official"],
  },
  {
    id: "faq-career-2",
    hub: "lifestyle",
    question: "What is a Werkstudent?",
    answer: `A working student, employed part-time: at most 20 hours a week during the lecture period, more during breaks. In return you pay no health, long-term care or unemployment contributions from your wage, only pension insurance. For non-EU students the job also counts toward the ${f.workDays}-day limit on the residence permit, in the breaks too. With 20 hours a week it uses at most 2.5 days a week, so you stay under the limit all year.`,
    categoryKey: "career",
    tags: ["tips"],
  },
  {
    id: "faq-career-5",
    hub: "lifestyle",
    question: "What is the minimum wage, and how much can I earn in a mini-job?",
    answer: `The minimum wage is 13.90 euros an hour in 2026 and rises to ${f.minimumWage} euros on 1 January 2027. The mini-job limit rises with it, from 603 to ${f.miniJob} euros a month on average. Up to that limit you usually pay no tax or social contributions from your wage, except pension contributions unless you opt out.`,
    categoryKey: "career",
    tags: ["official"],
  },
  {
    id: "faq-career-3",
    hub: "lifestyle",
    question: "How do I find a job in Munich as a student?",
    answer:
      'Search for "Werkstudent München" on LinkedIn, StepStone and Indeed, and check your university\'s career portal, where employers are looking for students on purpose. Company career pages and career fairs are worth the effort too. Even basic German widens the choice a lot.',
    categoryKey: "career",
    tags: ["tips"],
  },
  {
    id: "faq-career-4",
    hub: "lifestyle",
    question: "Is my Moroccan degree recognised in Germany?",
    answer:
      "Look it up first in anabin (anabin.kmk.org), the official database of foreign degrees and universities. If an employer or office wants proof, you can apply for a Statement of Comparability (Zeugnisbewertung) from the ZAB, the central office for foreign education. For further study, the university decides itself, so ask its admissions office.",
    categoryKey: "career",
    tags: ["documents", "official"],
  },

  // ─── Apps and money ──────────────────────────────────────────────────────────
  {
    id: "faq-apps-1",
    hub: "lifestyle",
    question: "What apps do I need for Munich?",
    answer:
      "To begin with: the MVV-App or MVGO for transport, DB Navigator for trains, your bank's app, your health insurer's app, and DeepL for letters in German. Doctolib is useful for booking doctors, and WhatsApp is where most shared flats and student groups talk.",
    categoryKey: "useful-apps",
    tags: ["newcomer", "tips"],
  },
  {
    id: "faq-apps-2",
    hub: "lifestyle",
    question: "How do I buy public transport tickets?",
    answer: `In the MVV-App, MVGO or DB Navigator, or at the machines in every station. If you travel most days, a Deutschlandticket is usually the better deal: 63 euros a month until the end of 2026, then ${f.deutschlandticket} euros, and less for students in Bavaria. Paper tickets from a machine often need to be stamped before you start.`,
    categoryKey: "useful-apps",
    tags: ["tips"],
  },
  {
    id: "faq-apps-3",
    hub: "lifestyle",
    question: "Can I open a bank account without a permanent address?",
    answer:
      "Yes. Anyone legally staying in the EU has the right to a basic account (Basiskonto), even without a fixed address, and the bank must offer it within ten business days of a complete application (§ 31 ZKG). Bring your passport, because a Fiktionsbescheinigung is not accepted as ID. Many banks still ask for your registration certificate for their standard accounts, so it is easier once your Anmeldung is done.",
    categoryKey: "useful-apps",
    tags: ["official", "newcomer"],
  },
  {
    id: "faq-apps-4",
    hub: "lifestyle",
    question: "I got a letter about the Rundfunkbeitrag. Do I have to pay?",
    answer: `Yes, it is real. The broadcasting fee is ${f.broadcastingFee} euros a month per flat, not per person, whether or not you own a TV. In a shared flat one person pays and the others report that person's contribution number. In a student residence, a room that opens onto a shared public corridor counts as its own flat. If you receive BAföG, you can apply for an exemption.`,
    categoryKey: "useful-apps",
    tags: ["official", "newcomer"],
  },
];

export function getAllFaqs(): FAQ[] {
  return faqs;
}

export function getFaqsByHub(hub: HubKey): FAQ[] {
  return faqs.filter((faq) => faq.hub === hub);
}
