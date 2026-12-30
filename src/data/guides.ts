import { Guide } from "@/types";
import { figuresIn } from "./facts";

const f = figuresIn("en");

/* How a guide is written, so the next one reads the same:
   - Section titles are tasks and start with a verb.
   - `answer` says what to do in one or two sentences. Detail comes after it.
   - "must" is the law, "need" is what an office asks for, "can" is a choice.
   - Steps are numbered lists, comparisons are tables, everything else bullets.
   - `warning` is for one costly or final mistake, with its consequence.
   - A dated change goes in `updates`, and into the prose once it applies.
   - Anything without an official source is worded as our experience. */
export const guides: Guide[] = [
  // ─── RENT & HOUSING ──────────────────────────────────────────────────────────
  {
    slug: "find-apartment-munich",
    title: "How to find an apartment",
    metaTitle: "How to find an apartment in Munich",
    summary:
      "Search, apply, view, sign. Four short guides take you from the first message to the keys, and show you what a scam looks like on the way.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "urgent", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Mietspiegel für München (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/infos/mietspiegel.html",
    },
    readingTime: 8,
    featured: true,
    sections: [],
    relatedSlugs: [
      "anmeldung-city-registration",
      "first-30-days-munich",
      "letters-contracts-scams",
    ],
  },

  {
    slug: "find-a-room",
    parent: "find-apartment-munich",
    title: "Find a room or flat",
    metaTitle: "Find a room or flat in Munich",
    summary:
      "What rent costs in Munich, where to look for a room, and why you should apply for a student residence on the same day.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "urgent", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Mietspiegel für München (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/infos/mietspiegel.html",
    },
    readingTime: 2,
    updates: [
      {
        id: "rent-index-2027",
        text: "The city renews its rent index every two years. The current one is from March 2025, so a new average rent is due in 2027.",
      },
    ],
    sections: [
      {
        id: "the-munich-market",
        title: "Know what rent costs here",
        answer:
          "LMU estimates 700 to 1,000 euros a month for a private room or flat, and 400 to 600 euros for a student residence, running costs included.",
        content: `**Cold rent (Kaltmiete)** pays for the flat alone. **Warm rent (Warmmiete)** adds the running costs (Nebenkosten), such as heating and water. Electricity and internet usually come on top. Compare places by warm rent.

The average cold rent in Munich is ${f.averageRent} euros per square metre. That figure comes from contracts signed or changed between February 2018 and January 2024, so new listings often ask for more.

In our experience two to three months of searching is normal. Start before you move.`,
      },
      {
        id: "where-to-search",
        title: "Search in several places at once",
        answer: "Set alerts on two or three portals and answer new listings within hours.",
        content: `- **WG-Gesucht:** the first place to look for a room in a shared flat (WG).
- **ImmobilienScout24:** the largest portal, for whole flats and furnished lets.
- **Immowelt and Kleinanzeigen:** more private landlords. Be extra careful on Kleinanzeigen.
- **University notice boards** and the Studierendenwerk's own list of private rooms.

Before you sign for a sublet, ask if you can [register your address](/guides/register-address) there. Your tax ID and your residence permit depend on it.

> Moroccan student groups often have rooms and sublets first. Ask in [our community](https://chat.whatsapp.com/BjITbXHnM9Q6xapvC1Q3rX).`,
        subsections: [
          {
            id: "wg-vs-private",
            title: "Shared flat or your own?",
            content: `For most newcomers a **WG** is the easier start. It costs less, many rooms are furnished, and the flatmates choose you, not a company that wants three payslips.

Your **own flat** is easier to get once you have a steady income. A sublet (Zwischenmiete) for a few months is a good first step too.`,
          },
        ],
      },
      {
        id: "student-residences",
        title: "Apply for a student residence",
        answer: "Apply as soon as you can and keep searching. The wait is one to seven semesters.",
        content: `The Studierendenwerk has more than 9,000 places, at about ${f.residenceRent} euros a month on average.

In your first year you can apply early:

- from 15 May for the winter semester
- from 15 November for the summer semester`,
      },
    ],
    resources: [
      {
        id: "res-apartment-1",
        title: "ImmobilienScout24",
        url: "https://www.immobilienscout24.de",
        type: "tool",
        description: "Germany's largest rental portal",
      },
      {
        id: "res-apartment-2",
        title: "WG-Gesucht",
        url: "https://www.wg-gesucht.de",
        type: "tool",
        description: "Rooms in shared flats and sublets",
      },
      {
        id: "res-apartment-3",
        title: "Studierendenwerk student residences",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/accommodation/",
        type: "official",
        description: "Prices, waiting times and the application",
      },
      {
        id: "res-room-private",
        title: "Studierendenwerk private rooms",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/accommodation/private-accommodation-service/search-for-a-room-flat/",
        type: "official",
        description: "Rooms and flats from private landlords, for students",
      },
    ],
    /* Read on 2026-12-29: the city's Mietspiegel page, the Studierendenwerk's
       accommodation pages (places, average rent, waiting time, application
       dates), LMU's page on living costs (undated).
       From 2026-12-23: WoVermittG § 2. */
    dossier: {
      facts: [
        {
          id: "average-rent",
          kind: "money",
          value: `The average cold rent is ${f.averageRent} euros per square metre. New listings often ask for more.`,
        },
        {
          id: "residence-wait",
          kind: "duration",
          value: "One to seven semesters for a place in a student residence.",
        },
        {
          id: "can-register",
          kind: "rule",
          value: "Ask before you sign if you can register your address there.",
        },
      ],
      documents: [],
      action: {
        title: "Apply for a student residence",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/accommodation/application/",
      },
    },
    relatedSlugs: ["rental-application", "rental-viewing-and-scams", "first-30-days-munich"],
  },

  {
    slug: "rental-application",
    parent: "find-apartment-munich",
    title: "Apply for a room or flat",
    metaTitle: "Apply for a room or flat in Munich",
    summary:
      "A first message you can adapt, the papers to keep ready, and what a landlord may ask for at each stage.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "documents", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Orientierungshilfe Selbstauskünfte (Datenschutzkonferenz)",
      url: "https://datenschutzkonferenz-online.de/media/oh/OH_Einholung_von_Selbstauskuenften_Mietinteressenten_V2.pdf",
    },
    readingTime: 2,
    sections: [
      {
        id: "first-message",
        title: "Write a short first message",
        answer:
          "Five or six sentences in German are enough: who you are, what you do, when you want to move in, for how long, and why this place.",
        content: `Here is an example for a room in a shared flat:

*Hallo Lena, ich bin Salma, 22, und beginne im April mein Informatikstudium an der TUM. Ich suche ab dem 1. April ein Zimmer für mindestens ein Jahr. Dass ihr sonntags zusammen kocht, klingt nach der WG, die ich suche. Ich rauche nicht und kann jederzeit zur Besichtigung oder zu einem Videoanruf kommen. Viele Grüße, Salma*

Salma gives her course, her date and how long she wants to stay, and she picks up one detail from the ad. That detail shows she read it. For a whole flat, add how many people will move in.

Our housing assistant [Riad](/chat/housing) can help you write your own.`,
      },
      {
        id: "your-application",
        title: "Send papers only when they are due",
        answer:
          "Keep your papers ready as one PDF, but hand over proof of income only once the landlord has chosen you.",
        content: `Germany's data protection authorities split it into three stages:

| Stage | What a landlord may ask for |
| --- | --- |
| At the viewing | Your name and contact details. They may look at your ID but not copy it. |
| You say you want the flat | How many people will move in, your job and employer, your net income, an open insolvency |
| They have chosen you | Proof of income, and a credit report made for landlords |

You can leave out questions about nationality, religion, pregnancy, marriage plans, your criminal record or your previous landlord. Answer the allowed questions truthfully.

In our experience many landlords ask for everything at once. You can reply that you will gladly send proof of income as soon as they decide for you.`,
        warning:
          "Do not send a copy of your passport to someone you have not met. Scammers use copies to steal identities.",
      },
      {
        id: "no-schufa",
        title: "Explain a missing SCHUFA record",
        answer:
          "Say that you are new in Germany, and offer a bank statement, a payslip or a scholarship letter instead.",
        content: `SCHUFA is a private credit agency. When you arrive it knows nothing about you, and that is normal.

Black out what the landlord does not need, for example your other payments on a bank statement.

SCHUFA must give you a free copy of your data (Datenkopie). It is meant for you and contains more than a landlord should see, so they may not demand it.`,
      },
    ],
    resources: [
      {
        id: "res-application-dsk",
        title: "What landlords may ask (DSK)",
        url: "https://datenschutzkonferenz-online.de/media/oh/OH_Einholung_von_Selbstauskuenften_Mietinteressenten_V2.pdf",
        type: "official",
        description: "Guidance by the data protection authorities, in German",
      },
      {
        id: "res-apartment-4",
        title: "SCHUFA free data copy",
        url: "https://www.meineschufa.de/dakobs/",
        type: "tool",
        description: "See what SCHUFA has stored about you (Art. 15 GDPR)",
      },
    ],
    /* Read on 2026-12-29: the data protection authorities' guidance on tenant
       self-disclosure (DSK, version 2.0, January 2026), which sets the three
       stages in the table. The message is our own example. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "stages",
          kind: "rule",
          value: "Proof of income is due only once the landlord has chosen you.",
        },
        { id: "id-copy", kind: "rule", value: "A landlord may look at your ID but not copy it." },
      ],
      documents: [
        {
          id: "cover-letter",
          label: "Short cover letter",
          note: "Who you are, how many people will move in, and why this flat.",
        },
        {
          id: "job-or-enrolment",
          label: "Enrolment certificate or job details",
          note: "Where you study, or your job and employer.",
        },
        {
          id: "selbstauskunft",
          label: "Self-disclosure form (Selbstauskunft)",
          note: "The landlord often has their own version.",
        },
        {
          id: "proof-of-income",
          label: "Proof of income",
          note: "Payslip, bank statement or scholarship letter. Only once you are chosen.",
        },
        {
          id: "tenant-credit-report",
          label: "Credit report for landlords",
          note: "Only if you already have a credit history in Germany.",
          optional: true,
        },
        {
          id: "passport-or-id",
          label: "Passport or ID card",
          note: "Show it in person. Do not send copies.",
        },
      ],
    },
    relatedSlugs: ["rental-viewing-and-scams", "rental-contract"],
  },

  {
    slug: "rental-viewing-and-scams",
    parent: "find-apartment-munich",
    title: "View a flat and avoid scams",
    metaTitle: "View a flat in Munich and avoid scams",
    summary:
      "What to check at the viewing, when you have to pay, and the signs that a listing is fake.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "urgent", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 551 BGB, the deposit (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/bgb/__551.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "viewing-and-deciding",
        title: "Check the flat in person",
        answer:
          "See the flat before you decide. A video call is a good first look, but it does not replace a viewing.",
        content: `**Check:**

- windows, heating, water pressure, damp or mould
- which furniture and appliances stay
- the warm rent, the deposit, and what the running costs include
- if you can register your address there

If you are still abroad, book a temporary place first and decide when you are here.`,
      },
      {
        id: "rental-scam-signs",
        title: "Know the signs of a scam",
        answer:
          "Stop as soon as someone wants money or a copy of your passport before you have seen the flat.",
        content: `- The owner is "abroad" and will post you the keys.
- The rent is far too low for the area.
- You are asked for a deposit or a "reservation fee" before a viewing.
- Someone pushes you to pay today.

Look the address up on a map and search for the photos online. Fake listings often copy both from somewhere else.`,
        warning:
          "If you have already paid a scammer, call your bank at once, tell the portal, and [report it to the police online](https://portal.onlinewache.polizei.de/de/by/).",
      },
      {
        id: "when-to-pay",
        title: "Know when money is due",
        answer:
          "Pay nothing until you have seen the flat and signed the contract. The deposit is only due when the tenancy starts.",
        content: `| Payment | When |
| --- | --- |
| Fee to view or "reserve" a flat | Do not pay it |
| First third of the deposit | When the tenancy starts |
| The rest of the deposit | With the next two monthly rents |
| Broker (Makler) | Only if you hired them yourself, and only after you have signed |

The whole deposit (Kaution) is at most three months of cold rent.

If the landlord hired the broker, the landlord pays. A broker may never ask for money in advance.`,
      },
    ],
    resources: [
      {
        id: "res-viewing-police",
        title: "Report a crime online (Bavarian police)",
        url: "https://portal.onlinewache.polizei.de/de/by/",
        type: "official",
        description: "For fake listings and money you have already sent",
      },
      {
        id: "res-apartment-5",
        title: "City rental advice (Mietberatung)",
        url: "https://stadt.muenchen.de/service/info/mietberatung/1074551/n0/",
        type: "official",
        description: "Free advice for tenants in Munich, in German",
      },
    ],
    /* Checked on 2026-12-23: BGB § 551 (deposit and instalments), WoVermittG
       § 2 (broker fee, no advance). The warning signs are our experience. */
    dossier: {
      facts: [
        {
          id: "no-prepayment",
          kind: "rule",
          value: "Pay nothing before you have seen the flat in person and signed the contract.",
        },
        {
          id: "deposit",
          kind: "money",
          value: "The deposit is at most three months of cold rent, payable in three instalments.",
        },
        {
          id: "broker-fee",
          kind: "rule",
          value: "You only pay a broker if you hired them yourself.",
        },
      ],
      documents: [],
    },
    relatedSlugs: ["rental-contract", "letters-contracts-scams", "rental-application"],
  },

  {
    slug: "rental-contract",
    parent: "find-apartment-munich",
    title: "Sign the contract and move in",
    metaTitle: "Sign a rental contract in Munich and move in",
    summary:
      "What to read before you sign, how the rent brake works, what to do on the day you get the keys, and who helps when something goes wrong.",
    categoryKey: "rent-housing",
    tags: ["newcomer", "documents", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 573c BGB, notice periods (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/bgb/__573c.html",
    },
    readingTime: 2,
    updates: [
      {
        id: "rent-reform",
        text: "Parliament passed new rules for furnished flats, short-term lets and index rents on 17 December 2026. The Bundesrat still has to vote, and the rules would only cover new contracts.",
      },
    ],
    sections: [
      {
        id: "your-rental-contract",
        title: "Read the contract before you sign",
        answer:
          "Check four things: the warm rent, the deposit, the notice period, and if the contract ends on a fixed date.",
        content: `The deposit (Kaution) is at most three months of cold rent. You can pay it in three monthly instalments, the first when the tenancy starts. You get it back after you move out, minus justified claims.

A fixed-term contract usually cannot be ended early, so ask what happens if you have to leave.`,
        subsections: [
          {
            id: "giving-notice",
            title: "How to give notice",
            content: `Send a letter on paper with your signature. Email and WhatsApp do not count.

| Your contract | Notice |
| --- | --- |
| Open-ended | About three months. The letter must arrive by the third working day of a month for that month to count. |
| Furnished room in the landlord's own flat | The letter must arrive by the 15th, and you leave at the end of that month. |
| Fixed-term | Usually no early exit |`,
          },
        ],
      },
      {
        id: "rent-brake",
        title: "Check the rent",
        answer:
          "A starting rent may be at most 10 percent above the local reference rent, but there are many exceptions. Get free advice before you complain.",
        content: `Work out the reference rent with the city's [free calculator](https://2025.mietspiegel-muenchen.de/). The rent brake (Mietpreisbremse) applies until 31 December 2029.

It does not cover:

- flats first rented out after 1 October 2014
- the first letting after a full modernisation
- lets for temporary use, and places in student residences
- furnished rooms in the landlord's own home

The rent may also be higher if the previous tenant already paid more, or if the flat was modernised in the last three years. The landlord must tell you about such a reason in writing before you sign.

If the rent is still too high, complain in writing. An email is enough. If you do so within 30 months of moving in, you can claim back what you overpaid from the start. After that, only later rent counts.`,
      },
      {
        id: "moving-in",
        title: "Record everything on the day you get the keys",
        answer:
          "Write down every scratch and all meter readings, take photos, and have both sides sign.",
        content: `This handover record (Übergabeprotokoll) is, in our experience, what saves your deposit later.

Ask for the landlord's move-in confirmation (Wohnungsgeberbestätigung) on the same day. You need it to [register your address](/guides/register-address) within two weeks.`,
      },
      {
        id: "problems-and-help",
        title: "Get help if something goes wrong",
        answer:
          "The city's rental advice is free. Ask there before you pay a claim you do not understand or give up your deposit.",
        content: `- **City rental advice (Mietberatung):** free, for flats in Munich. Franziskanerstraße 8, phone 089 233-40200.
- **Tenants' association (Mieterverein München):** 120 euros a year for at least two years, including legal advice.
- **Studierendenwerk legal advice:** free for students, by phone.

**The yearly bill for running costs** must reach you within 12 months of the end of the billing period. After that the landlord usually cannot ask for more money. You then have 12 months to object.`,
      },
    ],
    resources: [
      {
        id: "res-apartment-5",
        title: "City rental advice (Mietberatung)",
        url: "https://stadt.muenchen.de/service/info/mietberatung/1074551/n0/",
        type: "official",
        description: "Free advice for tenants in Munich, in German",
      },
      {
        id: "res-contract-calculator",
        title: "Rent index calculator (Mietspiegel 2025)",
        url: "https://2025.mietspiegel-muenchen.de/",
        type: "official",
        description: "The local reference rent for your flat, in German",
      },
    ],
    /* Read on 2026-12-29: BGB §§ 549, 556e, 556f, 556g, 573c. From
       2026-12-23: BGB §§ 551, 556, 556d, 568, the city's Mietberatung page,
       Mieterverein München. The rent brake has more exceptions than fit here,
       so the guide sends readers to the free advice before they complain. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "deposit",
          kind: "money",
          value: "The deposit is at most three months of cold rent, payable in three instalments.",
        },
        {
          id: "notice",
          kind: "deadline",
          value: "Notice for an open-ended contract is about three months, by signed letter.",
        },
        {
          id: "registration",
          kind: "deadline",
          value: "Register your address within two weeks of moving in.",
        },
      ],
      documents: [
        {
          id: "signed-contract",
          label: "Contract signed by both sides",
          note: "Keep your own copy.",
        },
        {
          id: "handover-record",
          label: "Handover record (Übergabeprotokoll)",
          note: "Signed, with meter readings and the number of keys.",
        },
        { id: "photos", label: "Photos of every room", note: "Taken on the day you get the keys." },
        {
          id: "landlord-confirmation",
          label: "Move-in confirmation (Wohnungsgeberbestätigung)",
          note: "You need it for your Anmeldung.",
        },
      ],
    },
    relatedSlugs: ["register-address", "rental-viewing-and-scams", "letters-contracts-scams"],
  },

  // ─── KVR & RESIDENCE ─────────────────────────────────────────────────────────
  {
    slug: "first-30-days-munich",
    title: "Your first 30 days",
    metaTitle: "Your first 30 days in Munich",
    summary:
      "Each paper you get in the first weeks unlocks the next one. Follow these steps in order and you will not miss a deadline.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "urgent", "documents", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Welcome Center (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/infos/welcome-center.html",
    },
    readingTime: 5,
    featured: true,
    ordered: true,
    sections: [
      {
        id: "before-you-land",
        title: "Prepare these things before you travel",
        answer:
          "Sort out a first address, health insurance and money from home. These three take the longest once you are here.",
        content: `- **An address where you can register.** Before you book, ask if the landlord will sign the move-in confirmation (Wohnungsgeberbestätigung). A hotel or hostel does not count as moving in.
- **Health insurance.** Students choose a statutory insurer, which then informs the university. You also need travel insurance for the days before the semester starts.
- **A student residence.** Apply as early as you can. The wait often lasts several semesters.
- **Your original papers.** Birth certificate, school and degree certificates, with certified translations. In our experience they are much harder to get from abroad.
- **Money for the first weeks.** The deposit and first rent come before your blocked account pays out.`,
      },
      {
        id: "register-address",
        title: "Register your address",
        answer:
          "Book a Bürgerbüro appointment as soon as you know your move-in date. You must register within 14 days of moving in.",
        content: `1. Get the Wohnungsgeberbestätigung signed when you receive the keys.
2. Book an appointment at any of the six Bürgerbüros. There are no walk-ins.
3. Bring your passport and the signed confirmation.
4. Keep the registration confirmation you receive. Banks and offices will ask for it.
5. Put your full name on the mailbox the same day. Your next papers come by post.

The details are in our [Anmeldung guide](/guides/register-address). If you live outside the city, for example in Garching, you register in your own town.`,
        warning: "Registering late can cost you a fine of up to 1,000 euros.",
      },
      {
        id: "bank-and-sim",
        title: "Open a bank account and get a SIM card",
        answer:
          "You need an account (IBAN) for rent, salary and insurance, and a German number for almost every form.",
        content: `- **SIM card:** start with prepaid. You have to prove your identity to activate it, so keep your passport ready.
- **Bank account:** many banks ask for your registration confirmation. Anyone legally in the EU can ask for a basic account (Basiskonto), even without a fixed address.
- **Blocked account:** give the provider your new IBAN, so the monthly amount can be paid out.

More in our guides to [bank accounts](/guides/banking-and-transfers) and [SIM cards](/guides/mobile-and-communication).`,
      },
      {
        id: "finish-enrolment",
        title: "Finish your enrolment, if you study",
        answer:
          "Your admission letter sets the deadline. The insurance notice and the semester fee are what usually hold people up.",
        content: `1. Ask your insurer to send the digital notice to your university.
2. Pay the semester fee with the exact payment reference.
3. Upload or hand in the papers your admission letter lists.
4. Download your enrolment certificate. You need it for the student ticket and your residence permit.

You do not have to wait for your Anmeldung to enrol. See [how to enrol](/guides/university-enrollment).`,
      },
      {
        id: "apply-permit",
        title: "Apply for your residence permit",
        answer:
          "Apply online right after you register your address, and always before your visa expires. You do not need an appointment to apply.",
        content: `Processing in Munich can take up to 10 months. If you apply in time, your stay stays legal until the office decides.

Save the confirmation page as a PDF as soon as you have sent the form. It is your proof for your employer and other offices.

EU citizens skip this step. Everyone else finds the papers, the costs and the right office for their address in our [residence permit guide](/guides/student-permit-first-application).`,
        warning:
          "If your visa expires before you apply, you lose this protection and your stay may no longer be legal.",
      },
      {
        id: "open-letters",
        title: "Open every letter",
        answer:
          "In the weeks after your Anmeldung, several letters arrive by post. Some start a deadline, so check your mailbox every day or two.",
        content: `| Letter | What to do |
| --- | --- |
| Tax ID, after about 2 to 4 weeks | Keep it for life. Your employer needs it. |
| Broadcasting fee (Rundfunkbeitrag) | Answer it. Only one person per flat pays. |
| Health insurance card | Take it to every doctor's visit. |
| Immigration office | Send what they ask for, by the date in the letter. |

Our guide to [letters and contracts](/guides/letters-contracts-scams) shows how to answer.`,
      },
      {
        id: "free-help",
        title: "Get free help in person",
        answer:
          "The city's Welcome Center at Ruppertstraße 11 helps newcomers with offices, work, language and housing. You do not need an appointment.",
        content: `**Opening hours:** Monday and Friday 9 to 13, Tuesday and Thursday 9 to 13 and 14 to 17, Wednesday 10 to 15.

**For longer cases, also free:**

- **27 or older:** migration advice for adults (MBE)
- **under 27:** youth migration service (JMD)
- **students:** the Studierendenwerk's social, legal and psychological advice

Call or write before you go, and ask which languages they offer.`,
      },
    ],
    faqs: [
      {
        id: "faq-first-1",
        question: "I only have a sublet for two months. Do I still have to register?",
        answer:
          "If you are moving to Munich, yes: register there within 14 days, and again when you move on. There is an exception for people who normally live abroad and only stay for a while. They must register after three months. If you came to study or work here, do not rely on it, because your permit, tax ID and bank account all build on your registration.",
      },
      {
        id: "faq-first-2",
        question: "I found no Bürgerbüro appointment within 14 days. What now?",
        answer:
          "Book the earliest one you can find at any of the six offices and keep checking for cancellations. Keep a screenshot that shows you tried.",
      },
    ],
    resources: [
      {
        id: "res-first-1",
        title: "Welcome Center München",
        url: "https://stadt.muenchen.de/infos/welcome-center.html",
        type: "official",
        description: "Free advice for newcomers, no appointment needed",
      },
      {
        id: "res-first-2",
        title: "Migration advice for adults (MBE)",
        url: "https://integreat.app/muenchen/en/counselling-and-help-2/migration-counselling-for-adult-immigrants-mbe",
        type: "official",
        description: "Addresses and contacts, from age 27",
      },
      {
        id: "res-first-3",
        title: "Youth migration service (JMD)",
        url: "https://integreat.app/muenchen/en/counselling-and-help-2/migration-counselling-for-young-people-up-to-the-age-of-26-jmd",
        type: "official",
        description: "Addresses and contacts, under 27",
      },
    ],
    /* Checked on 2026-12-23: the city's Welcome Center, Wohnsitzanmeldung and
       student permit pages, BMG §§ 17, 27, 54, ZKG § 31, Integreat München
       (MBE and JMD). */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "register",
          kind: "deadline",
          value: "Register your address within 14 days of moving in.",
        },
        {
          id: "permit",
          kind: "deadline",
          value: "Apply for your residence permit before your visa expires.",
        },
        {
          id: "help",
          kind: "where",
          value: "Free help without an appointment: Welcome Center, Ruppertstraße 11.",
        },
      ],
      documents: [
        { id: "passport", label: "Passport, with your visa if you needed one" },
        {
          id: "landlord-confirmation",
          label: "Wohnungsgeberbestätigung (landlord confirmation)",
          note: "Signed when you move in.",
        },
        { id: "admission", label: "Admission letter or work contract" },
        { id: "insurance", label: "Proof of health insurance" },
        { id: "funds", label: "Proof of funds", note: "For example your blocked account." },
        {
          id: "certificates",
          label: "Birth certificate and degrees, with translations",
          note: "Originals. You may need them later for the permit, a job or a marriage.",
        },
      ],
      action: {
        title: "Book a Bürgerbüro appointment",
        url: "https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475",
      },
    },
    relatedSlugs: [
      "register-address",
      "student-permit-first-application",
      "find-a-room",
      "letters-contracts-scams",
    ],
  },

  {
    slug: "anmeldung-city-registration",
    title: "How to complete your Anmeldung",
    metaTitle: "How to complete your Anmeldung in Munich",
    summary:
      "The Anmeldung registers your home address with the city. It is free and required by law, and your tax ID, bank account and residence permit wait for it.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "urgent", "documents", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Wohnsitzanmeldung (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/info/wohnsitzanmeldung/1063475/n0/",
    },
    readingTime: 6,
    featured: true,
    sections: [],
    relatedSlugs: [
      "first-30-days-munich",
      "residence-permit-students",
      "find-apartment-munich",
      "letters-contracts-scams",
    ],
  },

  {
    slug: "register-address",
    parent: "anmeldung-city-registration",
    title: "Register your address (Anmeldung)",
    metaTitle: "Register your address in Munich (Anmeldung)",
    summary:
      "When you have to register, how to get an appointment, and the two papers you need to bring.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "urgent", "documents", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Wohnsitzanmeldung (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/info/wohnsitzanmeldung/1063475/n0/",
    },
    readingTime: 2,
    ordered: true,
    sections: [
      {
        id: "when-to-register",
        title: "Check when you must register",
        answer:
          "Register within 14 days after you move in. You cannot do it before, because the city does not accept a future date.",
        content: `This covers rooms, flats and sublets. It also applies when you move within Munich, even to another floor of the same building.

**If you live outside the city,** register in your own town. Garching, for example, has [its own office](https://www.garching.de/verwaltung-politik/verwaltung/online-terminbuchung-einwohnermeldeamt).

You are in a hotel, or only here for a short stay? See [special cases](/guides/registration-exceptions).`,
        warning: "Registering late can be fined with up to 1,000 euros.",
      },
      {
        id: "the-appointment",
        title: "Book an appointment",
        answer:
          "Book online at stadt.muenchen.de. You can choose any of the six Bürgerbüros, and none of them takes walk-ins.",
        content: `The six offices are Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee, Pasing and Ruppertstraße.

If nothing is free within your 14 days, book the earliest slot at any office. Keep a screenshot that shows you tried in time, and look again later for cancelled slots. In our experience October and April are the hardest months.`,
        subsections: [
          {
            id: "online-option",
            title: "Register online instead",
            content: `This works if you are **moving within Germany** and have a German ID card or an eID card for EU citizens with the online function switched on. It is free at [wohnsitzanmeldung.gov.de](https://wohnsitzanmeldung.gov.de).

If you arrive from abroad with a passport, go in person.`,
          },
        ],
      },
      {
        id: "what-you-need",
        title: "Bring these papers",
        answer:
          "Bring the original passport or ID of every person, and the landlord's move-in confirmation. Your rental contract does not replace it.",
        content: `**Wohnungsgeberbestätigung.** Whoever gives you the flat must sign it within two weeks of your move. Use the [city's form](https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet). If they do not sign, [register anyway](/guides/registration-exceptions).

**The registration form (Meldeschein)** is optional, but filling it in at home saves time.

Family members who move in together can use one form, and one of them can go for all. Flatmates each go for themselves. Someone else can go for you with a signed power of attorney (Vollmacht), their own ID and your original ID.`,
      },
      {
        id: "what-is-anmeldung",
        title: "Go to the appointment",
        answer:
          "The officer enters your data and gives you the registration confirmation (Anmeldebestätigung) on the spot. Check your name and address before you leave.",
        content: `A wrong letter in your name can follow you into your tax ID, your bank account and your residence permit, so have it corrected right there.

The forms are in German. In our experience staff help even if your German is limited, and you can bring a friend.

**Next:** your [tax ID](/guides/registration-documents-and-tax-id) comes by post, and you can now [apply for your residence permit](/guides/student-permit-first-application).`,
      },
    ],
    resources: [
      {
        id: "res-anmeldung-1",
        title: "Book a Bürgerbüro appointment",
        url: "https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475",
        type: "official",
        description: "All six offices in one calendar",
      },
      {
        id: "res-anmeldung-2",
        title: "Wohnungsgeberbestätigung form",
        url: "https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet",
        type: "document",
        description: "For your landlord to sign",
      },
      {
        id: "res-register-garching",
        title: "Register in Garching",
        url: "https://www.garching.de/verwaltung-politik/verwaltung/online-terminbuchung-einwohnermeldeamt",
        type: "official",
        description: "Appointments at the town's own office, in German",
      },
    ],
    /* Read on 2026-12-29: the city's Wohnsitzanmeldung page, BMG §§ 27, 29,
       wohnsitzanmeldung.gov.de, Garching's booking page. From 2026-12-23: BMG
       §§ 17, 19, 54 and the fees. The online service names the German ID and the
       eID card but not the electronic residence permit, so neither do we. */
    dossier: {
      documentsMode: "bring",
      facts: [
        {
          id: "deadline",
          kind: "deadline",
          value: "Within 14 days after you move in, not before.",
        },
        {
          id: "cost",
          kind: "cost",
          value: "Free. Changing the address in your vehicle papers costs 12.60 euros.",
        },
        {
          id: "where",
          kind: "where",
          value: "Any of Munich's six Bürgerbüros, by appointment only.",
        },
      ],
      documents: [
        {
          id: "valid-id",
          label: "Valid passport or ID card",
          note: "One for every person you register, children included.",
        },
        {
          id: "wohnungsgeberbestaetigung",
          label: "Wohnungsgeberbestätigung (landlord confirmation)",
          note: "Signed. If it is missing, bring the city's declaration instead.",
        },
        {
          id: "registration-form",
          label: "Registration form (Meldeschein)",
          note: "Saves time if you fill it in at home.",
          optional: true,
        },
        {
          id: "power-of-attorney",
          label: "Power of attorney (Vollmacht)",
          note: "Only if someone goes for you.",
          optional: true,
        },
        {
          id: "vehicle-papers",
          label: "Vehicle papers (Zulassungsbescheinigung Teil I)",
          note: "Only if you own a car and keep your number plate.",
          optional: true,
        },
      ],
      action: {
        title: "Book a Bürgerbüro appointment",
        url: "https://stadt.muenchen.de/buergerservice/terminvereinbarung.html#/services/1063475",
      },
    },
    relatedSlugs: [
      "registration-exceptions",
      "registration-documents-and-tax-id",
      "student-permit-first-application",
    ],
  },

  {
    slug: "registration-exceptions",
    parent: "anmeldung-city-registration",
    title: "Solve problems with your Anmeldung",
    metaTitle: "Solve problems with your Anmeldung in Munich",
    summary:
      "What to do if the landlord does not sign, if you only have a temporary place, or if someone offers you an address for money.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "urgent", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-29",
    primarySource: {
      title: "§ 27 BMG, exceptions (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/bmg/__27.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "landlord-refuses",
        title: "If the landlord does not sign",
        answer:
          "Register anyway. Bring the city's declaration on the missing confirmation, then hand in the signed one within two weeks.",
        content: `The law obliges the landlord to give you the confirmation. The owner, the property manager or the main tenant you rent from can sign it.

1. Ask for it in writing and keep the messages.
2. Fill in the city's [declaration](https://stadt.muenchen.de/dam/jcr%3A5ea6de2a-7d01-4b34-8902-63b853914c17/Erklaerung_fehlende_WGB.pdf) (Erklärung zur fehlenden Wohnungsgeberbestätigung) and take it to your appointment.
3. Send the signed confirmation within two weeks, through the [contact form](https://service.muenchen.de/intelliform/forms/01/02/02/buergerbuero_kontakt/index) or by post.
4. If the landlord still refuses, tell the office. A landlord who does not sign can be fined with up to 1,000 euros.`,
        warning:
          "Do not let the two weeks pass in silence. If you send nothing and do not get in touch, the city can start proceedings against you.",
      },
      {
        id: "temporary-housing",
        title: "If you only have a temporary place",
        answer:
          "A sublet counts as moving in, even for a few months. A hotel or a hostel does not at first.",
        content: `| Your situation | Register |
| --- | --- |
| You came to study or work and rent a room, flat or sublet | Within 14 days |
| You stay in a hotel or hostel and are not registered anywhere in Germany | Once the stay goes beyond three months |
| You are registered elsewhere in Germany and use a second flat here | Once you use it for more than six months |
| You normally live abroad and are only here for a while | After three months |

If a host tells you that you cannot register, take it seriously. You would live there without your tax ID and could not apply for your residence permit.`,
      },
      {
        id: "real-address",
        title: "Register only where you live",
        answer:
          "Do not buy an address or borrow one from a friend. Register where you really live.",
        content: `Some people sell registrations online to newcomers who have no flat yet. Your permit, your tax ID and your bank letters would then go to an address where you do not live.

If you have nothing yet, a sublet you can register at is worth more than a cheaper room you cannot. Our guide to [finding a room](/guides/find-a-room) shows where to look.`,
        warning: "Offering or providing a fake address can be fined with up to 50,000 euros.",
      },
    ],
    resources: [
      {
        id: "res-exceptions-form",
        title: "Declaration for a missing confirmation",
        url: "https://stadt.muenchen.de/dam/jcr%3A5ea6de2a-7d01-4b34-8902-63b853914c17/Erklaerung_fehlende_WGB.pdf",
        type: "document",
        description: "The city's form, in German",
      },
      {
        id: "res-anmeldung-2",
        title: "Wohnungsgeberbestätigung form",
        url: "https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet",
        type: "document",
        description: "For your landlord to sign",
      },
      {
        id: "res-exceptions-contact",
        title: "Contact form of the Bürgerbüro",
        url: "https://service.muenchen.de/intelliform/forms/01/02/02/buergerbuero_kontakt/index",
        type: "official",
        description: "Send the confirmation later, or report a refusal",
      },
    ],
    /* Read on 2026-12-29: the city's declaration form (two weeks to hand in the
       confirmation, who may sign it, both fines), its Wohnsitzanmeldung page,
       BMG §§ 27, 29. */
    dossier: {
      documentsMode: "bring",
      facts: [
        {
          id: "missing-paper",
          kind: "deadline",
          value: "Hand in the missing confirmation within two weeks of registering.",
        },
        {
          id: "temporary-home",
          kind: "rule",
          value: "A sublet counts as moving in. A hotel does so only after three months.",
        },
        {
          id: "contact",
          kind: "where",
          value: "Online through the Bürgerbüro's contact form, or by post.",
        },
      ],
      documents: [
        { id: "valid-id", label: "Valid passport or ID card", note: "The original." },
        {
          id: "missing-declaration",
          label: "Declaration on the missing confirmation",
          note: "Filled in and signed by you.",
        },
        {
          id: "landlord-messages",
          label: "Your messages to the landlord",
          note: "They show that you asked.",
          optional: true,
        },
      ],
      action: {
        title: "Open the city's declaration",
        url: "https://stadt.muenchen.de/dam/jcr%3A5ea6de2a-7d01-4b34-8902-63b853914c17/Erklaerung_fehlende_WGB.pdf",
      },
    },
    relatedSlugs: ["register-address", "registration-documents-and-tax-id", "find-a-room"],
  },

  {
    slug: "registration-documents-and-tax-id",
    parent: "anmeldung-city-registration",
    title: "Get your certificates and your tax ID",
    metaTitle: "Get your Meldebescheinigung and tax ID in Munich",
    summary:
      "Which paper you get at the appointment, which one you can order later, and what to do if your tax ID does not arrive.",
    categoryKey: "kvr-residence",
    tags: ["newcomer", "documents", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Meldebescheinigung (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/1063580/",
    },
    readingTime: 2,
    sections: [
      {
        id: "which-document",
        title: "Know which paper you have",
        answer:
          "You leave the appointment with the Anmeldebestätigung. In our experience it is enough for most banks and employers.",
        content: `| Paper | What it does | How you get it |
| --- | --- | --- |
| Anmeldebestätigung | Shows that you registered | At the appointment, free |
| Meldebescheinigung | A certificate of your current address, for offices that ask for it | Order it from the city |
| Letter with your tax ID | The number for your employer and your bank | By post, on its own |`,
      },
      {
        id: "meldebescheinigung",
        title: "Order a Meldebescheinigung",
        answer:
          "On paper it costs 5 euros. Online it is free, but only with an ID that has the online function switched on.",
        content: `For the [online version](https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/1063580/) you must be registered in Munich and have one of these:

- a German ID card
- an electronic residence permit (eAT)
- an eID card for EU citizens

If you only have a passport and a visa so far, order it on paper.`,
      },
      {
        id: "after-registration",
        title: "Wait for your tax ID",
        answer:
          "After your first registration in Germany, your tax ID comes by post in about two to four weeks. You keep the same number for life.",
        content: `- **Put your full name on the mailbox.** Without it the letter goes back.
- **Tell your employer** if you start work before it arrives. They need it for your first payslip.
- **If it has not come after three months,** ask the Federal Central Tax Office (BZSt) to [send it again](https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html). They only send it by post, not by phone or email.

A letter about the [broadcasting fee](/guides/letters-contracts-scams) will come too. It is real, so answer it.

When you move again, register the new address within 14 days. You only deregister if you leave Germany.`,
      },
    ],
    resources: [
      {
        id: "res-documents-melde",
        title: "Meldebescheinigung (City of Munich)",
        url: "https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/1063580/",
        type: "official",
        description: "Order it online or on paper, in German",
      },
      {
        id: "res-documents-taxid",
        title: "Ask for your tax ID again (BZSt)",
        url: "https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html",
        type: "official",
        description: "The official request, in German",
      },
    ],
    /* Read on 2026-12-29: the city's Meldebescheinigung page (fee, which IDs
       open the free online version), the BZSt page on sending the tax ID again.
       Two to four weeks is an estimate, not a promise by the BZSt. */
    dossier: {
      facts: [
        {
          id: "tax-id",
          kind: "duration",
          value: "About two to four weeks by post after your first registration.",
        },
        {
          id: "tax-id-missing",
          kind: "deadline",
          value: "Nothing after three months? Ask the BZSt to send it again.",
        },
        {
          id: "certificate",
          kind: "cost",
          value: "A Meldebescheinigung costs 5 euros on paper and nothing online.",
        },
      ],
      documents: [],
      action: {
        title: "Order a Meldebescheinigung",
        url: "https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/1063580/",
      },
    },
    relatedSlugs: ["banking-and-transfers", "student-pay-and-taxes", "register-address"],
  },

  {
    slug: "residence-permit-students",
    title: "Getting your residence permit as a student",
    metaTitle: "Getting your residence permit as a student in Munich",
    summary:
      "If you are not an EU citizen, you need a residence permit to study here. Apply before your visa or permit expires, and read up before you travel while you wait.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official", "urgent", "newcomer"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Residence permit for study (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
    },
    readingTime: 8,
    sections: [],
    relatedSlugs: [
      "anmeldung-city-registration",
      "change-or-leave-studies",
      "student-health-insurance",
      "stay-after-graduation",
    ],
  },

  {
    slug: "student-permit-first-application",
    parent: "residence-permit-students",
    title: "Apply for your first student permit",
    metaTitle: "Apply for your first student residence permit in Munich",
    summary:
      "Who needs a permit, which office is responsible for your address, which papers to collect, and how the online application works.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official", "urgent", "newcomer"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Residence permit for study (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
    },
    readingTime: 2,
    sections: [
      {
        id: "do-you-need-one",
        title: "Check if you need a permit",
        answer:
          "EU citizens do not. Everyone else does, including citizens of Morocco, Algeria and Tunisia.",
        content: `| You came | Apply |
| --- | --- |
| With a national D visa | Before the visa expires |
| Without a visa, for example from the USA, the UK, Canada or Japan | Within 90 days of entering Germany |

[Register your address](/guides/register-address) first.`,
        warning:
          "If you apply after your visa has expired, you lose the automatic right to stay while the office decides.",
      },
      {
        id: "which-office",
        title: "Find the office for your address",
        answer: "It depends on where you are registered, not on where you study.",
        content: `| You are registered in | Your office |
| --- | --- |
| The city of Munich | Servicestelle für Zuwanderung und Einbürgerung |
| Garching, Unterföhring or another town in the district of Munich | [Landratsamt München](https://www.landkreis-muenchen.de/buergerservice/dienstleistung/aufenthaltstitel-fuer-nicht-eu-buerger/) |
| Another district, for example Freising | The Landratsamt of that district |

Many people call all of them the Ausländerbehörde. The Bürgerbüro is a different office.

The form, the waiting time and the fees below are those of the city. The Landratsamt München has its own online portal.`,
      },
      {
        id: "documents-needed",
        title: "Collect your papers",
        answer:
          "Have every paper on the list ready as a PDF before you start. The office says missing papers are one of the main causes of delay.",
        content: `**Health insurance** must be valid for at least one year. The card of a statutory insurer is enough. Travel insurance is not.

**The photo** is taken by a certified photo studio or chemist's, which sends it to the office digitally. You can also use the paid kiosk at the Servicestelle.`,
        subsections: [
          {
            id: "proof-of-funds",
            title: "Blocked account and other proof of funds",
            content: `You must show ${f.monthlyFunds} euros a month. For a first application one of these is enough:

- a blocked account (Sperrkonto) with at least ${f.blockedAccount} euros. The amount is the same in 2026 and 2027.
- a scholarship letter
- a declaration of commitment from a sponsor (Verpflichtungserklärung)
- a notarised declaration from your parents, with proof of their income for the last three months`,
          },
        ],
      },
      {
        id: "application-process",
        title: "Apply online",
        answer:
          "Fill in the city's online form and upload your papers. The office checks them and then writes to you with an appointment.",
        content: `1. Open the [online form](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index) and upload your papers, as PDF files if possible.
2. Save the confirmation page as a PDF. It shows that you applied in time.
3. Answer if the office asks for more papers.
4. Go to the appointment. In our experience it helps to bring the originals.
5. Wait for your residence card (eAT). It takes about four to eight weeks after the appointment.
6. Check your name, the dates, and the extra sheet (Zusatzblatt) with your work rules.

**Time:** the city says up to 10 months in total. TUM tells its students to expect about a year.

**Cost:** ${f.permitFirst} euros. It is free if your scholarship comes from German public funds, a German foundation or an EU programme.

Do not plan a trip on the confirmation alone. Read [how to travel while you wait](/guides/permit-pending-travel).`,
      },
    ],
    faqs: [
      {
        id: "faq-permit-1",
        question: "Which blocked account provider should I choose?",
        answer:
          "Compare the fees and how long it takes to open the account. Fintiba and Expatrio are providers many students use. We do not recommend one, and nobody pays us to. Before you transfer money, check that the provider is on the list of the German mission that handles your visa.",
      },
    ],
    resources: [
      {
        id: "res-permit-1",
        title: "Residence permit for study (Munich)",
        url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
        type: "official",
        description: "Requirements, papers and the online form",
      },
      {
        id: "res-permit-county",
        title: "Residence permits in the district of Munich",
        url: "https://www.landkreis-muenchen.de/buergerservice/dienstleistung/aufenthaltstitel-fuer-nicht-eu-buerger/",
        type: "official",
        description: "For Garching, Unterföhring and the other towns, in German",
      },
      {
        id: "res-permit-3",
        title: "TUM for international students",
        url: "https://www.tum.de/en/studies/international-students",
        type: "official",
        description: "Visa and permit advice for TUM students",
      },
    ],
    /* Read on 2026-12-29: the city's student permit page and SZE FAQ, the
       Landkreis München page, AufenthG §§ 16b, 81. From 2026-12-23: AufenthV and
       the 2027 funds notice (BAnz AT 31.08.2026 B1). "A year" is from TUM's
       visa session of 24 March 2026. The city names 4 to 6 weeks for the card on
       one page and 6 to 8 on another. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "apply-before-expiry",
          kind: "deadline",
          value: "Apply before your visa expires. Then your stay remains legal.",
        },
        {
          id: "online-application",
          kind: "where",
          value: "Online, without an appointment. Register your address first.",
        },
        {
          id: "fees",
          kind: "cost",
          value: `${f.permitFirst} euros for a first permit in the city of Munich.`,
        },
        {
          id: "blocked-account",
          kind: "money",
          value: `A blocked account needs at least ${f.blockedAccount} euros.`,
        },
        { id: "processing-time", kind: "duration", value: "Up to 10 months, sometimes longer." },
      ],
      documents: [
        { id: "application-form", label: "Completed application form" },
        { id: "passport", label: "Valid passport" },
        {
          id: "biometric-photo",
          label: "Biometric photo, sent digitally",
          note: "From a certified studio, a chemist's, or the kiosk at the office.",
        },
        { id: "admission", label: "Admission letter or enrolment certificate" },
        {
          id: "health-insurance",
          label: "Proof of health insurance",
          note: "Valid for at least one year. Not travel insurance.",
        },
        {
          id: "proof-of-funds",
          label: "Proof of funds",
          note: "Blocked account, scholarship, sponsor or parents.",
        },
        {
          id: "entry-visa",
          label: "Your entry visa",
          note: "Only if you needed one.",
          optional: true,
        },
      ],
      action: {
        title: "Apply online",
        url: "https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index",
      },
    },
    relatedSlugs: ["permit-pending-travel", "student-work-rules", "student-health-insurance"],
  },

  {
    slug: "student-permit-renewal",
    parent: "residence-permit-students",
    title: "Renew your student permit",
    metaTitle: "Renew your student residence permit in Munich",
    summary:
      "When to apply for the extension, which papers are new compared with the first time, and what protects you while the office decides.",
    categoryKey: "kvr-residence",
    tags: ["documents", "official", "urgent", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Residence permit for study (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
    },
    readingTime: 2,
    sections: [
      {
        id: "renewing-permit",
        title: "Apply in time",
        answer:
          "Apply online before the permit expires, with the same form as the first time. TUM advises its students to do it a year ahead.",
        content: `1. Check the date on your card and the one in your passport. Renew the passport first if it runs out soon.
2. Upload your papers through the [online form](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index).
3. Save the confirmation page as a PDF.

The city says it can take up to 10 months. The extension costs ${f.permitExtension} euros, or ${f.permitShortExtension} euros if it is for three months or less.

If you have moved out of the city of Munich, [another office](/guides/student-permit-first-application) may be responsible.`,
        warning:
          "If you apply even one day after the permit has expired, your old rights do not continue by themselves. Contact the office at once.",
      },
      {
        id: "renewal-papers",
        title: "Upload the current papers",
        answer:
          "The office wants to see that you are enrolled, insured, able to pay for your life here, and making progress.",
        content: `- enrolment certificate for the current semester
- proof of funds and health insurance
- transcript of records, from the 4th semester
- a letter from your university about your progress, if you are past the standard period of study (Regelstudienzeit)

Are your exams going badly, or do you want to switch subjects? Read [this guide](/guides/change-or-leave-studies) before you apply.`,
      },
      {
        id: "while-you-wait",
        title: "Know what holds while you wait",
        answer:
          "If you applied in time, your old permit and its work rules stay valid in Germany until the office decides.",
        content: `Show the confirmation together with your old permit when your employer, your bank or an office asks. If they do not accept it, or if you want to leave Germany, read [travel and proof while you wait](/guides/permit-pending-travel).

Your ${f.workDays} work days are counted per calendar year. A new permit does not restart them.`,
      },
    ],
    faqs: [
      {
        id: "faq-permit-4",
        question: "My permit expires soon and the office has not answered. What can I do?",
        answer:
          "Check that you have the confirmation from your online application, because it shows that you applied in time. You do not need to apply again. If something urgent depends on it, such as a trip you cannot move or a job you would lose, the city has an emergency service for students. You need an appointment and proof of why it is urgent.",
      },
    ],
    resources: [
      {
        id: "res-permit-1",
        title: "Residence permit for study (Munich)",
        url: "https://stadt.muenchen.de/service/en-GB/info/servicestelle-fur-zuwanderung-und-einburgerung/10424886/",
        type: "official",
        description: "Requirements, papers and the online form",
      },
      {
        id: "res-permit-county",
        title: "Residence permits in the district of Munich",
        url: "https://www.landkreis-muenchen.de/buergerservice/dienstleistung/aufenthaltstitel-fuer-nicht-eu-buerger/",
        type: "official",
        description: "For Garching, Unterföhring and the other towns, in German",
      },
    ],
    /* Read on 2026-12-29: the city's student permit page (papers, fees, up to
       10 months), AufenthG § 81 (4). The advice to apply a year ahead is from
       TUM's visa session of 24 March 2026. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "apply-before-expiry",
          kind: "deadline",
          value: "Apply before the permit expires, better a year ahead.",
        },
        {
          id: "fees",
          kind: "cost",
          value: `${f.permitExtension} euros, or ${f.permitShortExtension} euros for three months or less.`,
        },
        { id: "processing-time", kind: "duration", value: "Up to 10 months, sometimes longer." },
      ],
      documents: [
        { id: "application-form", label: "Completed application form" },
        { id: "passport", label: "Valid passport" },
        {
          id: "biometric-photo",
          label: "Biometric photo, sent digitally",
          note: "From a certified studio, a chemist's, or the kiosk at the office.",
        },
        { id: "enrolment", label: "Enrolment certificate" },
        { id: "health-insurance", label: "Proof of health insurance" },
        { id: "proof-of-funds", label: "Proof of funds" },
        {
          id: "transcripts",
          label: "Transcript of records",
          note: "From the 4th semester.",
          optional: true,
        },
        {
          id: "progress-letter",
          label: "Letter about your progress",
          note: "If you are past the standard period of study.",
          optional: true,
        },
      ],
      action: {
        title: "Apply online",
        url: "https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index",
      },
    },
    relatedSlugs: ["permit-pending-travel", "change-or-leave-studies", "stay-after-graduation"],
  },

  {
    slug: "permit-pending-travel",
    parent: "residence-permit-students",
    title: "Travel and prove your status while you wait",
    metaTitle: "Travel while your German residence permit is pending",
    summary:
      "Your permit has expired and the new one is not here yet. Here is which paper lets you travel, which one does not, and where to go when it is urgent.",
    categoryKey: "kvr-residence",
    tags: ["official", "urgent", "documents"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-29",
    primarySource: {
      title: "FAQ of the immigration office (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/infos/sze-faq.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "travel-while-waiting",
        title: "Check before you book",
        answer:
          "Do not travel on the online confirmation alone. If your visa or permit has expired, you need a Fiktionsbescheinigung to come back.",
        content: `A **Fiktionsbescheinigung** is an official paper that says your stay is legal while the office decides. The safest time to travel is while your card or visa is still valid.

Take all your papers with you, also for trips inside the Schengen area.`,
        warning:
          "If you leave with only the online confirmation, you can be refused at the border and may need a new visa to come back.",
      },
      {
        id: "which-proof",
        title: "See what your paper allows",
        answer:
          "The online confirmation is made for offices and employers in Germany. It is not a travel document.",
        content: `| You have | In Germany | Coming back from abroad |
| --- | --- | --- |
| A visa or permit that is still valid | Valid as before | Yes, until it expires |
| An expired visa or permit and only the online confirmation | Shows that you applied in time | No |
| Fiktionsbescheinigung under § 81 (4), because you applied before your visa or permit expired | Your old rights continue | Yes, with your passport and your old permit |
| Fiktionsbescheinigung under § 81 (3), because you came without a visa | Your stay is allowed | No |

The paper shows which of the two you have. Some countries have rules of their own, so check with their embassy too.`,
      },
      {
        id: "get-fiktionsbescheinigung",
        title: "Ask for a Fiktionsbescheinigung",
        answer:
          "Ask the office that has your application, well before you travel. By law it has to give you the paper.",
        content: `1. Write to the office or call. In the city of Munich the number is +49 89 233-96010.
2. Give your name, date of birth, the date of your online application and your travel dates.
3. When you get the paper, check that your name is right and that § 81 (4) is ticked.
4. Check the line about work. Your permission to work has to be noted there.

If you live in the district of Munich, ask the Landratsamt. It charges 13 euros.`,
      },
      {
        id: "urgent-travel",
        title: "Use the emergency service",
        answer:
          "The city has a service for students with a proven emergency. You need an appointment, and booking it is free.",
        content: `It is meant for urgent trips, and for cases where you would lose your job or your benefits. A new job does not count as an emergency.

Bring your passport, your old permit, the confirmation of your application and proof of the emergency, for example a ticket and a medical letter. The office is at Ruppertstraße 19, entrance C.

The conditions change, so read the [city's page](https://stadt.muenchen.de/service/info/hilfe-bei-fehlendem-aufenthaltstitel-notfaelle-student-in-hochschulabsolvent-in-oder-selbststaendig/10339027/) before you book.`,
        warning: "Do not pay anyone for an appointment. The city does not charge for booking one.",
      },
    ],
    resources: [
      {
        id: "res-travel-faq",
        title: "Questions about permits (City of Munich)",
        url: "https://stadt.muenchen.de/infos/sze-faq.html",
        type: "official",
        description: "Travel, waiting times and proof, in German",
      },
      {
        id: "res-travel-emergency",
        title: "Emergency service for students (City of Munich)",
        url: "https://stadt.muenchen.de/service/info/hilfe-bei-fehlendem-aufenthaltstitel-notfaelle-student-in-hochschulabsolvent-in-oder-selbststaendig/10339027/",
        type: "official",
        description: "Who can come, what to bring, how to book, in German",
      },
      {
        id: "res-travel-law",
        title: "§ 81 AufenthG",
        url: "https://www.gesetze-im-internet.de/aufenthg_2004/__81.html",
        type: "official",
        description: "The law on applications and the Fiktionsbescheinigung, in German",
      },
    ],
    /* Read on 2026-12-29: the city's SZE FAQ, its emergency page for students,
       AufenthG § 81 (3) to (5a). The city's pages disagree on how soon a trip
       has to be to count as urgent (three weeks or seven days), so the guide
       names neither and links the page. */
    dossier: {
      documentsMode: "bring",
      facts: [
        {
          id: "no-travel-on-pdf",
          kind: "rule",
          value: "The online confirmation is not a travel document.",
        },
        {
          id: "who-to-call",
          kind: "where",
          value: "City of Munich: +49 89 233-96010. In the district, the Landratsamt.",
        },
      ],
      documents: [
        { id: "passport", label: "Passport" },
        { id: "old-permit", label: "Your old permit or visa", note: "Also when it has expired." },
        {
          id: "fiction-certificate",
          label: "Fiktionsbescheinigung under § 81 (4)",
          note: "If your visa or permit has expired.",
        },
        { id: "application-confirmation", label: "Confirmation of your online application" },
        { id: "enrolment", label: "Enrolment certificate", note: "Shows that you study here." },
      ],
    },
    relatedSlugs: ["student-permit-renewal", "student-permit-first-application"],
  },

  {
    slug: "student-visa-and-next-steps",
    parent: "residence-permit-students",
    title: "Understand your permit and what comes next",
    metaTitle: "German student residence permit: types, length and next steps",
    summary:
      "Which permit fits your stage, how long it lasts, and why you should plan the one after your degree early.",
    categoryKey: "kvr-residence",
    tags: ["official", "documents"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 16b AufenthG, permit for study (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "permit-types",
        title: "Find the right permit for you",
        answer:
          "Most students need the permit for study (§ 16b). Other stages of your path have their own.",
        content: `| Your situation | Permit |
| --- | --- |
| Admitted to a full-time degree | Study, § 16b |
| Accepted at a Studienkolleg, or a language course your admission requires | Also § 16b |
| Still looking for a study place | Applicants, § 17. Up to nine months. |
| Finished your degree | [Job search or work](/guides/stay-after-graduation) |`,
      },
      {
        id: "permit-length",
        title: "Check how long it lasts",
        answer:
          "In Munich the student permit is usually given for three years. The date on your card is the one that counts.",
        content: `The law speaks of two years as a rule and one year at least. If your studies end sooner, the permit is shorter.

The permit is tied to your degree. If you want to [change or stop your studies](/guides/change-or-leave-studies), talk to the office first.`,
      },
      {
        id: "after-your-degree",
        title: "Plan the switch after your degree",
        answer:
          "Your student permit does not turn into a work permit by itself. Apply for the next one before it expires.",
        content: `Which permit you need depends on what you have when you finish: a job that fits your degree, a job offer, or nothing yet. There is a permit to look for work for the last case.

Our guide on [staying after graduation](/guides/stay-after-graduation) compares them and tells you when to apply.`,
      },
    ],
    resources: [
      {
        id: "res-visa-law",
        title: "§ 16b AufenthG",
        url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html",
        type: "official",
        description: "The law on the student permit, in German",
      },
      {
        id: "res-visa-jobsearch",
        title: "Residence permit for looking for work (Munich)",
        url: "https://stadt.muenchen.de/service/en-GB/info/residence-permit-looking-for-work/10400882/n0/",
        type: "official",
        description: "For the time after your degree",
      },
    ],
    /* Read on 2026-12-29: AufenthG § 16b (2) (two years as a rule, at least
       one) and the city's student permit page (usually three years). From
       2026-12-23: AufenthG §§ 17, 20 and the city's job search page. */
    dossier: {
      facts: [
        {
          id: "permit-length",
          kind: "duration",
          value: "Usually three years in Munich, by law at least one.",
        },
        {
          id: "no-automatic-switch",
          kind: "rule",
          value: "It does not become a work permit when you graduate.",
        },
      ],
      documents: [],
    },
    relatedSlugs: ["stay-after-graduation", "change-or-leave-studies", "student-permit-renewal"],
  },

  {
    slug: "change-or-leave-studies",
    title: "Change or leave your studies without losing your permit",
    summary:
      "Your residence permit depends on your studies. If you want to switch, or your exams are going badly, talk to the immigration office before anything becomes final.",
    categoryKey: "kvr-residence",
    tags: ["urgent", "official", "documents", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-23",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Changing subject or university (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/en-GB/info/international-students-changing-subject-area-or-university/10422417/n0/",
    },
    readingTime: 5,
    sections: [
      {
        id: "check-your-permit",
        title: "Check what your permit is tied to",
        answer:
          "Look at the extra sheet (Zusatzblatt) that came with your residence card. It can tie your permit to one course or one university.",
        content: `- **If it is tied to your enrolment,** apply for a new permit before you are officially disenrolled. This is what TUM tells its students.
- **If it is not,** you still have to tell the immigration office. It then decides whether to keep, change or withdraw your permit.

EU citizens do not need a permit, so only the parts about insurance, housing and BAföG matter to them.`,
      },
      {
        id: "change-course",
        title: "Change your subject or university",
        answer:
          "You can usually change your major or university once before your 4th semester starts. After that it is only possible in exceptional cases. The immigration office has to agree.",
        content: `| When | What is possible |
| --- | --- |
| A new focus within the same field | No special approval needed |
| Before the 4th semester | One change is usually possible |
| From the 4th semester | Only with good reasons, and if you can still finish within 10 years in total |

1. Get the admission letter for the new course.
2. Send it to the immigration office with your transcript of records. From the 4th semester add your reasons, your study plan, and a letter on which credits are recognised.
3. From the 4th semester, wait for approval before you enrol.
4. Report the change at the latest 14 days after the new enrolment.

It costs 50 euros, or up to 93 euros together with an extension. If you move to another city, register there first. The office of that city is then responsible for you.`,
      },
      {
        id: "about-to-fail",
        title: "Act before you fail for good",
        answer:
          "You have the most options while you are still enrolled. Get advice as soon as one exam decides whether you can stay.",
        content: `Germany limits how often you can repeat an exam. When the attempts are used up, you have failed the course for good (endgültig nicht bestanden) and the university disenrols you.

1. **Ask your departmental student advisor** which attempts and deadlines you have left, and whether illness can extend them.
2. **Look for a different course now.** After a final fail you usually cannot continue in the same or a closely related subject. Ask the new university, because only it can tell you.
3. **Talk to the immigration office** about your options before the decision arrives.
4. **Get legal advice** if you think a decision is wrong. The deadline to object is in the letter.`,
      },
      {
        id: "after-exmatriculation",
        title: "If you are already disenrolled",
        answer:
          "Tell the immigration office straight away. The law requires it, because the reason for your stay no longer exists.",
        content: `Then sort out the rest in the same week:

- **Health insurance:** call your insurer. Your student rate depends on being enrolled.
- **Job:** tell your employer. A Werkstudent contract only works for enrolled students.
- **BAföG:** report it at once, or you will have to pay money back.
- **Student residence:** ask how long you can stay. TUM says former students can usually stay for three months after the next enrolment check in May or November.
- **Papers:** download your exmatriculation certificate and transcripts while your account still works.`,
        warning:
          "Not telling the office can have consequences for your permit and can even be a criminal matter, the city says.",
      },
      {
        id: "other-permits",
        title: "Switch to training or work",
        answer:
          "Without a degree you cannot switch to any permit you like, but some routes are open. The office decides case by case.",
        content: `The city names these routes:

- **Vocational training (Ausbildung)** in a shortage occupation, at a school or in a company. Nursing and many skilled trades are examples.
- **A permit you have a legal right to,** for example in some family cases, or an EU Blue Card if you already hold a recognised degree and have a matching job.

If your plan is not on this list, ask anyway. Do it before you sign a contract or give up your study place.

If you did finish your degree, other rules apply. See [staying after graduation](/guides/stay-after-graduation).`,
      },
      {
        id: "get-advice",
        title: "Get advice early, for free",
        answer:
          "You are not the first one this happens to. Talk to someone neutral before you talk yourself into giving up.",
        content: `- **Immigration office:** [contact form](https://service.muenchen.de/intelliform/forms/01/02/02/abhkontakt/index) or +49 89 233-96010. Ask for advice on your options to stay.
- **Studierendenwerk legal advice:** free, only by phone, +49 151 25734975. Tuesday 10 to 13, Wednesday and Thursday 15 to 18.
- **Studierendenwerk psychological counselling:** free and confidential.
- **General student advisors** of your university, if you doubt the subject and not the studies.

In a mental health crisis call Krisendienste Bayern on 0800 655 3000, free, day and night.`,
      },
    ],
    resources: [
      {
        id: "res-change-1",
        title: "Dropping out: what the city says",
        url: "https://stadt.muenchen.de/infos/studienabbruch-aufenthaltsrecht.html",
        type: "official",
        description: "Your duty to report and your options, in German",
      },
      {
        id: "res-change-2",
        title: "Final fail at TUM",
        url: "https://www.tum.de/studium/studienabschluss/exmatrikulation/enb/",
        type: "official",
        description: "What happens next and who to ask, in German",
      },
      {
        id: "res-change-3",
        title: "Free legal advice for students",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/advice-and-counselling/legal-advisory-service/",
        type: "official",
        description: "Studierendenwerk, by phone",
      },
    ],
    /* Checked on 2026-12-23: the city's pages on changing subject and on
       dropping out, AufenthG § 16b, TUM's page on final failure and TUM's visa
       session of 24 March 2026 (extra sheet, approval from the 4th semester),
       Studierendenwerk legal advice. The city's English page still quotes the
       old 120-day work rule; ignore that line. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "tell-office",
          kind: "deadline",
          value: "Report a change within 14 days of the new enrolment, and a disenrolment at once.",
        },
        {
          id: "fourth-semester",
          kind: "rule",
          value:
            "Before the 4th semester, one change is usually possible. Later it is an exception.",
        },
        { id: "change-fee", kind: "cost", value: "Changing the permit costs 50 euros." },
        {
          id: "who-to-call",
          kind: "where",
          value: "Immigration office: +49 89 233-96010. Free legal advice: +49 151 25734975.",
        },
      ],
      documents: [
        { id: "new-admission", label: "Admission letter for the new course" },
        { id: "transcript", label: "Transcript of records so far" },
        {
          id: "reasons",
          label: "Your reasons for the change, in writing",
          note: "From the 4th semester.",
          optional: true,
        },
        {
          id: "study-plan",
          label: "Plan for the rest of your studies",
          note: "From the 4th semester.",
          optional: true,
        },
        {
          id: "credits",
          label: "Letter on recognised credits",
          note: "From the 4th semester, from the new university.",
          optional: true,
        },
      ],
      action: {
        title: "Contact the immigration office",
        url: "https://service.muenchen.de/intelliform/forms/01/02/02/abhkontakt/index",
      },
    },
    relatedSlugs: [
      "university-courses-and-exams",
      "student-permit-renewal",
      "student-health-insurance",
      "stay-after-graduation",
    ],
  },

  // ─── HEALTH & INSURANCE ──────────────────────────────────────────────────────
  {
    slug: "student-health-insurance",
    title: "Health insurance and seeing a doctor as a student",
    summary:
      "You cannot enrol at a German university without health insurance, and one choice at the start cannot be undone. Here is what you need, what it costs, and what to do when you are ill.",
    categoryKey: "health-insurance",
    tags: ["newcomer", "urgent", "documents", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-23",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 5 SGB V, who must be insured (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/sgb_5/__5.html",
    },
    readingTime: 6,
    featured: true,
    updates: [
      {
        id: "care-rate-2027",
        from: "2027-01-01",
        text: "Care insurance rises from 35.91 to 38.48 euros a month if you are 23 or older and have no children. For everyone else it stays at 30.78 euros.",
      },
      {
        id: "pharmacy-2027",
        from: "2027-01-01",
        text: "At the pharmacy you pay at least 7.50 and at most 15 euros per prescribed medicine, instead of 5 to 10 euros.",
      },
    ],
    sections: [
      {
        id: "how-it-works",
        title: "Choose the right system",
        answer:
          "If you are under 30 and enrolled, you are normally in statutory insurance at a student rate. You choose the insurer, not the system.",
        content: `- **Statutory insurance (gesetzliche Krankenversicherung)** is run by non-profit insurers called Krankenkassen, such as TK, AOK, Barmer or DAK. They may not turn you down because of your age or health.
- **Private insurance (private Krankenversicherung)** is a contract with a company. The price depends on your age and health, and you often pay the doctor first and claim the money back.`,
        subsections: [
          {
            id: "insured-abroad",
            title: "If you are insured in another country",
            content: `Students from the EU can usually stay insured at home and use their European Health Insurance Card (EHIC). A few other countries have an agreement that covers students, for example Turkey and Tunisia.

If you are insured anywhere else outside the EU, ask a German insurer **in writing** if your cover counts before you rely on it. Travel insurance does not count, neither for the university nor for the residence permit.

> This includes insurance from Morocco. Ask a German insurer in writing before you rely on it.`,
          },
        ],
      },
      {
        id: "before-you-enrol",
        title: "Get insured before you enrol",
        answer:
          "Sign up with a statutory insurer and ask it to notify your university. Do it at least two weeks before the semester starts.",
        content: `1. Choose a statutory insurer. Most let you sign up online before you arrive.
2. Give them the name of your university. TUM's number for this is H0001558.
3. The insurer sends a digital notice. You do not hand in a paper.

You need this notice even if you are insured privately or in another EU country. Any statutory insurer then reports, free of charge, that you are exempt.

**If you arrive before the semester starts,** you need travel insurance from the day you land until your student insurance begins.`,
      },
      {
        id: "what-it-costs",
        title: "Know what it costs",
        answer:
          "Plan for roughly 140 to 160 euros a month. The care you get is almost the same everywhere, so compare the surcharge and the service.",
        content: `| Part | Per month |
| --- | --- |
| Health insurance | 87.38 euros, the same everywhere |
| Surcharge (Zusatzbeitrag) | Set by each insurer |
| Care insurance, under 23 or with a child | 30.78 euros |
| Care insurance, 23 or older without children | 38.48 euros from January 2027 |

You are bound to your insurer for 12 months. After that you can switch, and the new insurer cancels the old contract for you.`,
        warning:
          "If you fall two months behind, your cover can shrink to emergencies while the debt grows. Call your insurer before you miss a payment.",
      },
      {
        id: "public-or-private",
        title: "Think twice before you go private",
        answer:
          "You can opt out of statutory insurance in the first three months. TUM advises students against it.",
        content: `Private cover can look cheaper at 22. But premiums rise with age and illness, many cheap policies leave out important treatment, and the immigration office only accepts a private policy if its cover is adequate.

If someone pushes you to sign quickly, ask a statutory insurer or the Studierendenwerk first. Both are free.`,
        subsections: [
          {
            id: "turning-30",
            title: "If you are 30 or older",
            content: `The student rate ends with the semester in which you turn 30. After that you can usually stay as a voluntary member, which costs more.

If you start your studies at 30 or later, or do a doctorate, the student rate does not apply. Getting into statutory insurance can then be hard, so ask an insurer before you move.`,
          },
        ],
        warning: "You cannot take this exemption back for as long as you are a student.",
      },
      {
        id: "seeing-a-doctor",
        title: "See a doctor",
        answer:
          "Start with a GP (Hausarzt) and bring your health card. With statutory insurance you pay nothing for a normal visit.",
        content: `- **Find a GP while you are healthy.** Many practices only take new patients at certain times. Doctolib shows free appointments and lets you filter by language.
- **For a specialist** the GP gives you a referral (Überweisung).
- **At the pharmacy (Apotheke)** you pay 10 percent of the price of a prescribed medicine, from January 2027 at least 7.50 and at most 15 euros. You never pay more than the medicine costs.
- **Too ill to work?** Tell your employer on the first day. After three days you need a doctor's sick note, and your employer may ask for it sooner.
- **Too ill for an exam?** See a doctor the same day and check your examination rules. Some faculties want their own form.`,
        subsections: [
          {
            id: "specialist-appointments",
            title: "If no specialist has an appointment",
            content: `The appointment service (Terminservicestelle) finds you one, normally within four weeks. Call 116117 or use its website. You need a referral, except for eye doctors and gynaecologists. You cannot choose the practice.`,
          },
        ],
      },
      {
        id: "emergencies",
        title: "Know who to call in an emergency",
        answer:
          "Life in danger: 112. Cannot wait until the practice opens: 116117. Mental health crisis: 0800 655 3000.",
        content: `| Number | For |
| --- | --- |
| 112 | Ambulance and fire brigade |
| 116117 | On-call doctors, day and night, in German |
| 0800 655 3000 | Krisendienste Bayern: any mental health crisis, free, day and night, with interpreters |
| 0800 1110111 | TelefonSeelsorge: someone to talk to, free and anonymous |
| 030 443 509 821 | MuTeS: a helpline by Muslims, day and night |`,
        subsections: [
          {
            id: "mental-health",
            title: "If you feel depressed, alone or overwhelmed",
            content: `You do not have to be in danger to call. The crisis line and TelefonSeelsorge are there for loneliness, panic and exam stress too.

Asking for help is confidential. Your doctor and the helplines may not tell your university, your family or the immigration office. The Studierendenwerk also offers free psychological counselling, and you do not need a diagnosis.`,
          },
        ],
      },
    ],
    faqs: [
      {
        id: "faq-insurance-2",
        question: "Can my working student job replace my student insurance?",
        answer:
          "No. As a Werkstudent you pay no health insurance contributions from your wage, so you keep paying your student insurance yourself. If you regularly work more than 20 hours a week during lectures, you may count as a normal employee, and your contributions change. Talk to your insurer before you sign.",
      },
      {
        id: "faq-insurance-4",
        question: "Can I speak to a doctor in Arabic or French?",
        answer:
          "Often, yes. Filter by language on Doctolib or ask your insurer to help you search. In our experience it helps to write down your symptoms, medicines and allergies in German before the visit. Loubna, our health assistant, can help you prepare that note.",
      },
    ],
    resources: [
      {
        id: "res-insurance-1",
        title: "All statutory insurers and their surcharges",
        url: "https://www.gkv-spitzenverband.de/service/krankenkassen-37416.html",
        type: "official",
        description: "Official list by the national association of statutory insurers",
      },
      {
        id: "res-insurance-2",
        title: "116117 in English",
        url: "https://www.116117.de/de/englisch.php",
        type: "official",
        description: "On-call doctors and practices where English is spoken",
      },
      {
        id: "res-insurance-3",
        title: "Krisendienste Bayern",
        url: "https://krisendienste.bayern/",
        type: "official",
        description: "Free crisis support, day and night",
      },
      {
        id: "res-insurance-4",
        title: "Advice and counselling (Studierendenwerk)",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/advice-and-counselling/",
        type: "official",
        description: "Free psychological, social and legal advice for students",
      },
    ],
    /* Checked on 2026-12-23: SGB V §§ 5 (1) no. 9, 8 (2), 61, 75 (1a), 175,
       190, 199a; tk.de (student rates, care rate from January 2027); aok.de
       (co-payments from January 2027); TUM's page on insurance for enrolment;
       116117.de; krisendienste.bayern. The 140 to 160 euro total is our own
       sum across the surcharges we found. Whether Moroccan cover counts was
       not confirmed, so the guide tells readers to ask. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "notice",
          kind: "deadline",
          value: "Have the insurer notify your university two weeks before the semester starts.",
        },
        {
          id: "cost",
          kind: "cost",
          value: "Roughly 140 to 160 euros a month, depending on insurer and age.",
        },
        {
          id: "no-way-back",
          kind: "rule",
          value: "Opting out of statutory insurance cannot be reversed while you study.",
        },
        {
          id: "on-call",
          kind: "where",
          value: "Life in danger: 112. Cannot wait: 116117. Mental health crisis: 0800 655 3000.",
        },
      ],
      documents: [
        { id: "passport", label: "Passport or ID card" },
        {
          id: "admission",
          label: "Admission letter",
          note: "The insurer needs the name of your university and the start of your semester.",
        },
        {
          id: "address",
          label: "Your address in Germany",
          note: "Your health card arrives by post. Tell the insurer when you move.",
        },
        {
          id: "travel-insurance",
          label: "Travel insurance for the first weeks",
          note: "Only if you arrive before your student insurance starts.",
          optional: true,
        },
        {
          id: "foreign-cover",
          label: "EHIC or certificate of entitlement",
          note: "Only if you stay insured in another country.",
          optional: true,
        },
      ],
      action: {
        title: "Compare statutory insurers",
        url: "https://www.gkv-spitzenverband.de/service/krankenkassen-37416.html",
      },
    },
    relatedSlugs: [
      "university-enrollment",
      "student-permit-first-application",
      "first-30-days-munich",
    ],
  },

  // ─── UNIVERSITY LIFE ─────────────────────────────────────────────────────────
  {
    slug: "student-life-munich",
    title: "Your first semester",
    metaTitle: "Your first semester in Munich",
    summary:
      "What to sort out around the start of lectures at TUM, LMU or Hochschule München, from enrolment and your ticket to exams and the people who can help.",
    categoryKey: "university-life",
    tags: ["newcomer", "tips", "community-verified"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Tuition fees for international students (TUM)",
      url: "https://www.tum.de/en/studies/fees/tuition",
    },
    readingTime: 8,
    featured: true,
    sections: [],
    relatedSlugs: [
      "student-health-insurance",
      "find-werkstudent-job",
      "change-or-leave-studies",
      "first-30-days-munich",
    ],
  },

  {
    slug: "university-enrollment",
    parent: "student-life-munich",
    title: "Enrol at your university and pay the fees",
    metaTitle: "Enrol at TUM, LMU or HM in Munich and pay the fees",
    summary:
      "The steps at TUM and LMU, the semester fee and its deadlines, and who has to pay tuition.",
    categoryKey: "university-life",
    tags: ["newcomer", "documents", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Enrolment at TUM",
      url: "https://www.tum.de/en/studies/application/enrollment-info-portal/enrollment/",
    },
    readingTime: 2,
    updates: [
      {
        id: "tum-tuition-2027",
        from: "2027-10-01",
        text: "TUM raises tuition for non-EU students who start from the winter semester 2027/28. If you are already enrolled, your rate stays the same.",
      },
    ],
    sections: [
      {
        id: "enrol-steps",
        title: "Enrol after you accept your place",
        answer:
          "Your admission letter lists the papers and the deadline. Start with the health insurance notice, because it depends on someone else.",
        content: `Ask your insurer to notify the university. Allow at least two weeks before the semester starts. Our guide to [student health insurance](/guides/student-health-insurance) explains which insurance you need.

At Hochschule München (HM), follow the steps in your admission letter.`,
        subsections: [
          {
            id: "enrol-tum",
            title: "At TUM",
            content: `1. Accept the offer in TUMonline and add the missing data.
2. Print the application, sign it and upload it.
3. Upload the certificates it asks for. Papers in other languages need a sworn translation. No CV and no motivation letter this time.
4. Pay the semester fee, and tuition if you owe it.

Everything has to be there five weeks after lectures start at the latest. You will need your enrolment certificate much earlier, for your permit and your ticket.`,
          },
          {
            id: "enrol-lmu",
            title: "At LMU",
            content: `1. Accept your place in campusLMU and fill in the form.
2. Print it, sign it and upload it with a copy of your passport.
3. Add proof of German if your programme asks for it.
4. Pay the semester fee within a week of the email that asks for it.`,
          },
        ],
      },
      {
        id: "enrollment-and-id",
        title: "Pay the semester fee every semester",
        answer: `The semester fee (Semesterbeitrag) is ${f.semesterFee} euros at TUM, LMU and HM. You pay it when you enrol and again each time you re-register (Rückmeldung).`,
        content: `**For the summer semester 2027, pay by:**

| University | Deadline |
| --- | --- |
| LMU | 8 February 2027 |
| HM | 14 February 2027 |
| TUM | 15 February 2027 |

Copy the payment reference from your portal, because it changes. Pay a few days early.

**Your student card** comes after you enrol. It is your ID on campus, your library card and your proof of status in the Mensa. TUM sends it to the German address in TUMonline. Validate it again after each re-registration.`,
        warning:
          "If you miss the re-registration deadline, you can lose your place at the university.",
      },
      {
        id: "tuition",
        title: "Check if you have to pay tuition",
        answer:
          "It depends on your university and your nationality. EU citizens pay no tuition for regular degrees.",
        content: `**For students from outside the EU and EEA, per semester:**

| University | Bachelor's | Master's |
| --- | --- | --- |
| LMU | None | None |
| HM, first enrolled from winter 2026/27 | 500 euros | 700 euros |
| TUM, started from winter 2024/25 | Usually 2,000 or 3,000 euros | Usually 4,000 or 6,000 euros |
| TUM, starting from winter 2027/28 | 2,300 or 3,400 euros | 4,600 or 6,800 euros |

Some continuing education programmes cost extra everywhere. There are exemptions, for example at TUM if you have a German Abitur, and there are waivers and scholarships. You have to apply for those, and the deadlines are early. Read the fees page of your programme before you accept your place.`,
      },
    ],
    resources: [
      {
        id: "res-enrol-tum",
        title: "Enrolment at TUM",
        url: "https://www.tum.de/en/studies/application/enrollment-info-portal/enrollment/",
        type: "official",
        description: "Every step, with the papers for your programme",
      },
      {
        id: "res-enrol-lmu",
        title: "Registration at LMU",
        url: "https://www.lmu.de/en/study/degree-students/registration/",
        type: "official",
        description: "Steps and papers for degree students",
      },
      {
        id: "res-enrol-tuition",
        title: "Tuition fees at TUM",
        url: "https://www.tum.de/en/studies/fees/tuition",
        type: "official",
        description: "Rates, exemptions and scholarships",
      },
      {
        id: "res-enrol-lmu-renew",
        title: "Re-registration at LMU",
        url: "https://www.lmu.de/en/workspace-for-students/abc-study-guide/continuation-of-registration/",
        type: "official",
        description: "Deadline, amount and payment reference",
      },
    ],
    /* Read on 2026-12-29: TUM's pages on enrolment, insurance, tuition and the
       StudentCard, LMU's pages on registration and re-registration. From
       2026-12-23: hm.edu (fees and deadline) and TUM's re-registration date. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "insurance-notice",
          kind: "deadline",
          value: "Have your insurer notify the university two weeks before the semester starts.",
        },
        {
          id: "semester-fee",
          kind: "cost",
          value: `${f.semesterFee} euros at TUM, LMU and HM, every semester.`,
        },
        {
          id: "tuition",
          kind: "money",
          value: "TUM and HM charge new non-EU students tuition. LMU does not for regular degrees.",
        },
      ],
      documents: [
        { id: "admission", label: "Admission letter" },
        { id: "passport", label: "Passport or ID card" },
        {
          id: "certificates",
          label: "School and degree certificates",
          note: "As your admission letter says, with sworn translations.",
        },
        {
          id: "insurance",
          label: "Health insurance",
          note: "The insurer sends the notice digitally.",
        },
        {
          id: "fee",
          label: "Payment of the semester fee",
          note: "With the reference from your portal.",
        },
      ],
    },
    relatedSlugs: [
      "student-health-insurance",
      "student-deutschlandticket",
      "university-courses-and-exams",
    ],
  },

  {
    slug: "student-deutschlandticket",
    parent: "student-life-munich",
    title: "Get the student Deutschlandticket",
    metaTitle: "Get the student Deutschlandticket in Munich",
    summary:
      "Your student card is not a ticket. Here is who gets the cheaper Deutschlandticket, how to order it, and how to keep the discount.",
    categoryKey: "university-life",
    tags: ["newcomer", "budget-friendly", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-29",
    primarySource: {
      title: "Ermäßigungsticket (MVG)",
      url: "https://www.mvg.de/abos-tickets/abos/ermaessigungsticket",
    },
    readingTime: 2,
    updates: [
      {
        id: "ticket-2027",
        from: "2027-01-01",
        text: `The student ticket for all of Germany rises from 43 to ${f.studentTicket} euros a month.`,
      },
    ],
    sections: [
      {
        id: "semester-ticket",
        title: "Check if you can get it",
        answer: `Students at a university in Bavaria can get the Bayerisches Ermäßigungsticket. It costs ${f.studentTicket} euros a month from January 2027.`,
        content: `It is the Deutschlandticket at a lower price. You can use buses, trams, U-Bahn, S-Bahn and regional trains in all of Germany, but not the ICE or IC. The regular version costs ${f.deutschlandticket} euros.

Guest students and senior students cannot get it.

Older posts still say a semester ticket is included in your fee. That ended with the winter semester 2023/24.`,
      },
      {
        id: "order-ticket",
        title: "Order it online",
        answer:
          "Order by the 5th if you want to travel in the current month. You need a recent enrolment certificate.",
        content: `1. Download your enrolment certificate (Immatrikulationsbescheinigung). It must not be older than two months. Your student card does not count as proof.
2. Order at the [MVG](https://www.mvg.de/abos-tickets/abos/ermaessigungsticket) and upload the certificate.
3. Enter your bank details. The money is taken from your account every month.
4. Load the ticket on your phone before your first ride, and carry an ID.`,
      },
      {
        id: "keep-discount",
        title: "Keep the discount",
        answer:
          "Send a new certificate every six months, or the discount ends. Set a reminder when you order.",
        content: `You can cancel the ticket every month, for example before you spend the holidays abroad.

If you only ride a few times a month, compare the [other tickets](/guides/public-transport-apps) first.`,
      },
    ],
    resources: [
      {
        id: "res-ticket-mvg",
        title: "Ermäßigungsticket (MVG)",
        url: "https://www.mvg.de/abos-tickets/abos/ermaessigungsticket",
        type: "official",
        description: "Conditions and order form, in German",
      },
      {
        id: "res-student-4",
        title: "Discounted ticket for students (MVV)",
        url: "https://www.mvv-muenchen.de/tickets-abos-preise/bayerisches-ermaessigungsticket",
        type: "official",
        description: "Price, conditions and how to order, in German",
      },
    ],
    /* Read on 2026-12-29: the MVG's Ermäßigungsticket page (who, proof not
       older than two months, renewal every six months), the MVV's page (order by
       the 5th for the current month), the MVG's prices from January 2027. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        { id: "ticket", kind: "rule", value: "Your student card is not a ticket." },
        { id: "price", kind: "cost", value: `${f.studentTicket} euros a month from January 2027.` },
        {
          id: "order-by",
          kind: "deadline",
          value: "Order by the 5th to travel in the same month.",
        },
      ],
      documents: [
        { id: "enrolment", label: "Enrolment certificate", note: "Not older than two months." },
        {
          id: "bank-details",
          label: "IBAN of your bank account",
          note: "For the monthly payment.",
        },
      ],
      action: {
        title: "Order the student ticket",
        url: "https://www.mvg.de/abos-tickets/abos/ermaessigungsticket",
      },
    },
    relatedSlugs: ["public-transport-apps", "university-enrollment", "university-campus-services"],
  },

  {
    slug: "university-courses-and-exams",
    parent: "student-life-munich",
    title: "Register for courses and exams",
    metaTitle: "Register for courses and exams at TUM and LMU",
    summary:
      "Which portal you need, why a course and its exam are two registrations, and how studying here differs from what you may know.",
    categoryKey: "university-life",
    tags: ["newcomer", "tips", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Exams at the TUM School of CIT",
      url: "https://www.cit.tum.de/en/cit/studies/students/examination-matters-modules/",
    },
    readingTime: 2,
    sections: [
      {
        id: "course-portals",
        title: "Set up your portal in the first week",
        answer: "Log in, find your timetable, and write down every registration deadline.",
        content: `- **TUM:** TUMonline for courses, exams, grades and certificates. Moodle for slides and exercises.
- **LMU:** the new portal campusLMU has been replacing LSF since December 2026. Course registration is planned to move in summer 2027, and exams and grades in November 2027. Until then, ask your faculty which one to use.
- **HM:** ask your department which portal it uses.`,
      },
      {
        id: "exam-registration",
        title: "Register for the exam separately",
        answer:
          "Being in a course does not mean you are registered for its exam. Look up the dates of your own school or faculty.",
        content: `At TUM's School of Computation, Information and Technology, for example, you register for the exams of winter 2026/27 between 16 November 2026 and 15 January 2027. Registration for the repeat exams has its own period, from 8 to 22 March 2027.

For every course, write down four things:

- when registration opens and closes
- until when you can withdraw
- the date and place of the exam
- what you may bring`,
        warning:
          "If you miss the exam registration, you usually have to wait for the next exam date.",
      },
      {
        id: "academic-culture",
        title: "Learn how studying works here",
        answer:
          "Nobody checks if you keep up, and one exam often decides the whole course. Practise every week, not just before the exam.",
        content: `- **Go to the exercise classes.** The lecture (Vorlesung) explains, but the Übung or Tutorium is where you practise, even when it is optional.
- **Read your examination rules (Prüfungsordnung) now.** They say how often you can repeat an exam and how many credits you need by when.
- **Ask what is allowed.** Copying without a source, or handing in AI text where it is forbidden, can fail you.

If it goes wrong, act early. This guide shows [how to change or leave your studies](/guides/change-or-leave-studies) without losing your permit.`,
      },
    ],
    faqs: [
      {
        id: "faq-student-3",
        question: "Is teaching in German or English?",
        answer:
          "It depends on your programme. Many master's programmes, especially at TUM, are in English, while most bachelor's programmes are in German. Your programme page names the language and the certificate you need.",
      },
    ],
    resources: [
      {
        id: "res-exams-cit",
        title: "Exams at the TUM School of CIT",
        url: "https://www.cit.tum.de/en/cit/studies/students/examination-matters-modules/",
        type: "official",
        description: "Registration periods and rules",
      },
      {
        id: "res-exams-campuslmu",
        title: "Help with campusLMU",
        url: "https://www.lmu.de/en/workspace-for-students/student-support-services/campuslmu-support/",
        type: "official",
        description: "Which functions have moved to the new portal",
      },
    ],
    /* Read on 2026-12-29: TUM CIT's page on exams (separate registration, dates
       for winter 2026/27), LMU's campusLMU support page (rollout). Dates of
       other schools and faculties are not listed, so the guide says to check. How
       to study is our experience. */
    dossier: {
      facts: [
        {
          id: "two-registrations",
          kind: "rule",
          value: "A course and its exam are often two separate registrations.",
        },
        {
          id: "exam-window",
          kind: "deadline",
          value: "The dates differ by school and faculty. Look yours up in the first week.",
        },
      ],
      documents: [],
    },
    relatedSlugs: [
      "change-or-leave-studies",
      "university-campus-services",
      "university-enrollment",
    ],
  },

  {
    slug: "university-campus-services",
    parent: "student-life-munich",
    title: "Find help and study places on campus",
    metaTitle: "Find help and study places at Munich's universities",
    summary:
      "Who to ask about exams, money, housing or stress, where to study, and how to write to a professor.",
    categoryKey: "university-life",
    tags: ["newcomer", "tips", "community-verified"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Studierendenwerk München Oberbayern",
      url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/",
    },
    readingTime: 2,
    sections: [
      {
        id: "student-services",
        title: "Know who helps with what",
        answer:
          "Most help is free, and it works best early. Start with the student council of your department.",
        content: `| You need help with | Ask |
| --- | --- |
| Courses, old exams, what a professor expects | Student council (Fachschaft) |
| Credits, study plan, failed exams | Departmental student advisor |
| Arriving, enrolling, exchange semesters | International office |
| Housing, student finance (BAföG), legal or psychological advice | Studierendenwerk |
| German courses | Language centre. Places go fast. |
| Making friends | Student groups (Hochschulgruppen), from rockets to football |`,
      },
      {
        id: "libraries-and-study",
        title: "Find a place to study",
        answer:
          "Your student card is your library card. In our experience the famous reading rooms fill up early before exams, so try a few quieter ones.",
        content: `- **University libraries:** some branches let you reserve a seat.
- **Bayerische Staatsbibliothek:** open to everyone on Ludwigstraße. To borrow, you need its own library card.
- **Your department:** many buildings have rooms where students work. Ask the Fachschaft.`,
      },
      {
        id: "office-hours",
        title: "Write to a professor",
        answer:
          "Keep it short and polite. Say which course you are in, what you have already tried, and what you want to know.",
        content: `Professors have office hours (Sprechstunde) for questions like yours. An email could look like this:

*Dear Professor Weber, I am in your Analysis course and I am stuck on exercise 3. I tried it with induction, but the second step fails. May I come to your office hours on Tuesday? Kind regards, Salma Amrani*

Use your university address. In our experience emails from private accounts can end up in the spam folder.`,
      },
    ],
    faqs: [
      {
        id: "faq-student-2",
        question: "How does the Mensa work?",
        answer:
          "The Mensa is the university canteen, run by the Studierendenwerk. You pay without cash, and students pay less than guests when they show a valid student status. Labels show which dishes contain pork, meat or alcohol, and there is always something vegetarian or vegan.",
      },
    ],
    resources: [
      {
        id: "res-student-3",
        title: "Studierendenwerk München Oberbayern",
        url: "https://www.studierendenwerk-muenchen-oberbayern.de/en/",
        type: "official",
        description: "Housing, Mensa, BAföG and free advice",
      },
      {
        id: "res-student-1",
        title: "TUM for international students",
        url: "https://www.tum.de/en/studies/international-students",
        type: "official",
        description: "Arriving, enrolling and visa questions at TUM",
      },
      {
        id: "res-student-2",
        title: "LMU International Office",
        url: "https://www.lmu.de/en/study/important-contacts/international-office/",
        type: "official",
        description: "Support for international students at LMU",
      },
    ],
    /* Checked on 2026-12-23: the pages of the Studierendenwerk, TUM, LMU and
       the Bayerische Staatsbibliothek. Advice without an official source is
       worded as our experience. */
    dossier: {
      facts: [
        {
          id: "free-advice",
          kind: "cost",
          value: "The Studierendenwerk's social, legal and psychological advice is free.",
        },
        {
          id: "first-stop",
          kind: "where",
          value: "Start with the student council (Fachschaft) of your department.",
        },
      ],
      documents: [],
    },
    relatedSlugs: ["university-courses-and-exams", "find-a-room", "student-health-insurance"],
  },

  // ─── CAREER ──────────────────────────────────────────────────────────────────
  {
    slug: "find-werkstudent-job",
    title: "How to find a Werkstudent job",
    metaTitle: "How to find a Werkstudent job in Munich",
    summary:
      "How to apply for a student job, how many days you may work, and what is taken off your pay.",
    categoryKey: "career",
    tags: ["tips", "community-verified", "budget-friendly"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 16b AufenthG (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html",
    },
    readingTime: 7,
    featured: true,
    sections: [],
    relatedSlugs: [
      "first-tax-return",
      "stay-after-graduation",
      "residence-permit-students",
      "student-life-munich",
    ],
  },

  {
    slug: "werkstudent-application",
    parent: "find-werkstudent-job",
    title: "Apply for a Werkstudent job",
    metaTitle: "Apply for a Werkstudent job in Munich",
    summary:
      "Which kind of student job suits you, where companies look for students, what a German application contains, and what your contract has to give you.",
    categoryKey: "career",
    tags: ["tips", "community-verified"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Applying for a job (Federal Employment Agency)",
      url: "https://www.arbeitsagentur.de/vor-ort/zav/working-and-living-in-germany/newsletter-iss/06-2026/bewerbungsform",
    },
    readingTime: 3,
    sections: [
      {
        id: "what-is-werkstudent",
        title: "Choose the right kind of job",
        answer:
          "A Werkstudent job is a part-time job for enrolled students, with up to 20 hours a week during lectures. You keep more of your pay than a normal employee.",
        content: `| Job | Good if |
| --- | --- |
| Werkstudent | You want experience in your field and a steady income |
| Mini-job | You only want a few hours a week, up to ${f.miniJob} euros a month |
| Student assistant (HiWi) | You want to work at your university. It does not count toward the ${f.workDays} days on your permit. |
| Mandatory internship | Your study rules require one. It does not count toward the ${f.workDays} days either. |

The minimum wage is ${f.minimumWage} euros an hour from January 2027. In our experience most Werkstudent jobs in Munich pay between 15 and 25 euros.`,
      },
      {
        id: "where-to-find-jobs",
        title: "Search where students are wanted",
        answer:
          'Search for "Werkstudent" plus your field, and check your university\'s own job portal first.',
        content: `- **University portals:** the career services of TUM and LMU, and the notice boards of your chairs.
- **Job boards:** LinkedIn, Stepstone, Indeed and Xing.
- **Company websites:** many large firms list student jobs only on their own careers page.
- **People:** career fairs, professors, and Moroccan professional and student networks in Munich.

You can work in English at many tech and research companies. For jobs with customers, B2 German is often required.`,
      },
      {
        id: "german-application",
        title: "Write a German-style application",
        answer:
          "Send one PDF with a CV of one to two pages and your certificates. Add a cover letter if the ad asks for one, and write in the language of the ad.",
        content: `**CV (Lebenslauf):**

- newest entry first, with months and years, and no unexplained gaps
- your languages with their level, for example "German B2"
- software and tools that fit the job
- a photo is common but voluntary, and nobody may demand one

**Cover letter (Anschreiben),** at most one page: why this company, what you have done that fits, when you can start, and how many hours you can work.

If you hear nothing after two weeks, one short, friendly email is fine.`,
      },
      {
        id: "job-interview",
        title: "Prepare for the interview",
        answer:
          "Pick two things you have done and be ready to explain them: what the problem was, what you did, and what came out.",
        content: `A university project is a good example if you can say which part was yours.

You will probably be asked about your timetable. Know which days you can work, and how many hours in the semester break. Ask in return who will show you the work and how you are paid for extra hours.

You do not have to answer questions about pregnancy, religion or family plans.`,
      },
      {
        id: "your-rights",
        title: "Know what your contract has to give you",
        answer:
          "Student jobs are normal jobs. You have paid holiday, sick pay and a notice period like everyone else.",
        content: `- **Paid holiday:** at least four weeks a year, in proportion to the days you work.
- **Sick pay:** up to six weeks, once you have worked there for four weeks.
- **Contract:** you must get the main terms in writing. An email or PDF can be enough.
- **Being dismissed:** only valid on paper with a signature. You have three weeks to challenge it in court.

No serious employer asks you for money, for your online banking login, or to pass money on through your account.`,
      },
    ],
    resources: [
      {
        id: "res-werk-1",
        title: "TUM Career Service",
        url: "https://www.community.tum.de/en/career-service/",
        type: "official",
        description: "Job portal and application advice for TUM students",
      },
      {
        id: "res-werk-2",
        title: "Stepstone Jobs",
        url: "https://www.stepstone.de",
        type: "tool",
        description: 'Search for "Werkstudent München"',
      },
      {
        id: "res-werk-3",
        title: "LinkedIn Jobs",
        url: "https://www.linkedin.com/jobs",
        type: "tool",
        description: "Good for English-speaking roles",
      },
    ],
    /* Checked on 2026-12-23: the Arbeitsagentur on CV photos, the minimum wage
       for 2027, BUrlG, EFZG, NachwG, BGB § 623, KSchG § 4. Pay range, language
       level and interview advice are our experience. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "twenty-hours",
          kind: "rule",
          value: "Up to 20 hours a week during lectures, you only pay pension insurance.",
        },
        {
          id: "minimum-wage",
          kind: "money",
          value: `The minimum wage is ${f.minimumWage} euros an hour from January 2027.`,
        },
      ],
      documents: [
        {
          id: "cv",
          label: "German-style CV (Lebenslauf)",
          note: "One to two pages, newest first. A photo is voluntary.",
        },
        {
          id: "enrolment",
          label: "Enrolment certificate",
          note: "Your employer needs a new one every semester.",
        },
        {
          id: "certificates",
          label: "Certificates and transcript",
          note: "In the same PDF as your CV.",
        },
        {
          id: "cover-letter",
          label: "Cover letter (Anschreiben)",
          note: "One page, written for this company.",
          optional: true,
        },
        {
          id: "residence-permit",
          label: "Your residence permit with the extra sheet",
          note: "Only for non-EU students.",
          optional: true,
        },
      ],
    },
    relatedSlugs: ["student-work-rules", "student-pay-and-taxes", "stay-after-graduation"],
  },

  {
    slug: "student-work-rules",
    parent: "find-werkstudent-job",
    title: "Know how much you may work",
    metaTitle: "How much international students may work in Germany",
    summary:
      "Two limits apply at the same time, one for your insurance and one for your residence permit. Here is how to count both.",
    categoryKey: "career",
    tags: ["official", "urgent"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "§ 16b AufenthG (Federal Ministry of Justice)",
      url: "https://www.gesetze-im-internet.de/aufenthg_2004/__16b.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "work-hours-rules",
        title: "Keep two limits apart",
        answer: `Your insurance looks at 20 hours a week. Your residence permit looks at ${f.workDays} days a year. EU citizens only have the first limit.`,
        content: `| Limit | What counts | What happens above it |
| --- | --- | --- |
| 20 hours a week during lectures | All your jobs together | You count as a normal employee and pay full contributions |
| ${f.workDays} full or ${f.workHalfDays} half days per calendar year | Almost every job, in the semester break too | A fine, and trouble with your permit |

**More than 20 hours** is fine for your insurance in the semester break. During lectures it is only allowed at night, in the evening or at weekends, and for at most 26 weeks within a year.`,
      },
      {
        id: "working-as-student",
        title: "Count the days for your permit",
        answer:
          "There are two ways to count, by day or by week. Each week the better one for you applies.",
        content: `- **By day:** up to four hours is half a day. Anything longer is a full day.
- **By week:** a week counts as 2.5 days if you work up to 20 hours during lectures. In the semester break it does so however many hours you work.

| Your week | By day | By week | It counts as |
| --- | --- | --- | --- |
| 2 days of 8 hours, during lectures | 2 | 2.5 | 2 days |
| 4 days of 5 hours, during lectures | 4 | 2.5 | 2.5 days |
| 5 days of 5 hours, during lectures | 5 | Not possible, over 20 hours | 5 days |
| 5 days of 8 hours, in the semester break | 5 | 2.5 | 2.5 days |

At 2.5 days a week you use 130 days in 52 weeks. A normal Werkstudent job all year stays under the limit.

**Not counted:** student jobs at your university, internships your study rules require, holidays and sick days. **Counted:** voluntary internships, paid or not.

Write down your hours every week. The city's own page only explains the count by day, so your list helps if someone asks. The count starts again every January, not when you renew your permit.`,
        warning:
          "Working more than this without permission can cost you a fine of up to 5,000 euros and put your permit at risk.",
      },
      {
        id: "ask-first",
        title: "Ask before you do more",
        answer:
          "You need permission from the immigration office before you work beyond the limit or work freelance.",
        content: `Freelance work includes tutoring on your own account, delivery work as a self-employed rider and paid design jobs. Read the extra sheet (Zusatzblatt) of your permit, because it says what you may do.

Ask in writing and wait for the answer before you start.`,
      },
    ],
    faqs: [
      {
        id: "faq-werk-1",
        question: "Can I have two jobs at the same time?",
        answer: `Yes, but add up the hours. Together they should stay at 20 a week during lectures, or you lose the lower contributions. For your residence permit, both jobs count toward the same ${f.workDays} days. Tell both employers.`,
      },
    ],
    resources: [
      {
        id: "res-permit-4",
        title: "Work rules for international students (Munich)",
        url: "https://stadt.muenchen.de/infos/studium-arbeiten-aufenthaltsrecht.html",
        type: "official",
        description: `What counts toward the ${f.workDays} days, in German`,
      },
      {
        id: "res-rules-tk",
        title: "More than 20 hours a week (TK)",
        url: "https://www.tk.de/firmenkunden/versicherung/versicherung-richtig-einstufen/haeufige-fragen-zu-studenten-und-praktikanten/mehrarbeit-20-std-werkstudent-vorlesungsfreie-zeit-2036718",
        type: "official",
        description: "The exceptions for evenings, weekends and breaks, in German",
      },
    ],
    /* Read on 2026-12-29: AufenthG § 16b (3) (both ways of counting), the city's
       work rules page (shows the count by day only), TK on the 20 hours and 26
       weeks. From 2026-12-23: AufenthG § 98 (the fine). */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "work-limit",
          kind: "rule",
          value: `Non-EU students: ${f.workDays} full or ${f.workHalfDays} half days per calendar year, breaks included.`,
        },
        {
          id: "twenty-hours",
          kind: "rule",
          value: "Up to 20 hours a week during lectures, you only pay pension insurance.",
        },
        {
          id: "over-limit",
          kind: "cost",
          value: "Working more without permission can be fined with up to 5,000 euros.",
        },
      ],
      documents: [
        {
          id: "residence-permit",
          label: "Your residence permit with the extra sheet",
          note: "It says what work you may do.",
        },
        {
          id: "day-log",
          label: "A list of your days and hours",
          note: `So you can prove you stayed under ${f.workDays} days.`,
        },
      ],
    },
    relatedSlugs: ["student-pay-and-taxes", "werkstudent-application", "student-permit-renewal"],
  },

  {
    slug: "student-pay-and-taxes",
    parent: "find-werkstudent-job",
    title: "Understand your pay",
    metaTitle: "Student pay, tax and insurance in Germany",
    summary:
      "What your employer needs from you, what is taken off your wage, and when a mini-job is the better choice.",
    categoryKey: "career",
    tags: ["budget-friendly", "official"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Minimum wage from January 2027 (BMAS)",
      url: "https://www.bmas.de/DE/Service/Presse/Pressemitteilungen/2026/mindestlohn-steigt-zum-ersten-januar-2027.html",
    },
    readingTime: 2,
    updates: [
      {
        id: "minimum-wage-2027",
        from: "2027-01-01",
        text: `The minimum wage rises from 13.90 to ${f.minimumWage} euros an hour, and the mini-job limit from 603 to ${f.miniJob} euros a month.`,
      },
    ],
    sections: [
      {
        id: "taxes-and-insurance",
        title: "Read your payslip",
        answer:
          "As a Werkstudent you pay your share of pension insurance, and often no income tax in the end.",
        content: `- **Pension insurance:** 9.3 percent of your wage. Below 2,000 euros a month you usually pay less.
- **Health insurance:** you keep paying your student insurance yourself.
- **Income tax:** you owe none if your taxable income in 2026 stays below ${f.taxAllowance} euros.

Your employer needs your [tax ID](/guides/registration-documents-and-tax-id) and your social security number. The Deutsche Rentenversicherung sends you the second one when you start your first job.`,
      },
      {
        id: "mini-job-or-werkstudent",
        title: "Choose between a mini-job and a Werkstudent job",
        answer: `A mini-job suits a few hours a week. If you want to earn more than ${f.miniJob} euros a month, look for a Werkstudent job.`,
        content: `| | Mini-job | Werkstudent |
| --- | --- | --- |
| Pay | Up to ${f.miniJob} euros a month from January 2027 | No upper limit |
| Hours | About 43 a month at the minimum wage | Up to 20 a week during lectures |
| Your permit | Counts toward the ${f.workDays} days | Counts toward the ${f.workDays} days |

The minimum wage of ${f.minimumWage} euros an hour applies to both. If you have two mini-jobs, their pay is added up.`,
      },
      {
        id: "tax-refund",
        title: "Get your tax back",
        answer:
          "If tax was taken from your wage, you can often get it back with a tax return. Keep every payslip.",
        content:
          "Your employer sends you a yearly summary (Lohnsteuerbescheinigung) after December or when you leave. You need its figures for [your first tax return](/guides/first-tax-return).",
      },
    ],
    faqs: [
      {
        id: "faq-werk-2",
        question: "How much is left at the end of the month?",
        answer:
          "At 20 hours a week and 16 euros an hour you earn roughly 1,380 euros a month before deductions. Pension insurance is taken off, and possibly some income tax. You also pay your student health insurance yourself.",
      },
    ],
    resources: [
      {
        id: "res-pay-minijob",
        title: "Mini-job limit in 2027 (Minijob-Zentrale)",
        url: "https://magazin.minijob-zentrale.de/minijob-grenze-2027/",
        type: "official",
        description: "What you can earn and when you may go over, in German",
      },
      {
        id: "res-pay-wage",
        title: "Minimum wage from January 2027 (BMAS)",
        url: "https://www.bmas.de/DE/Service/Presse/Pressemitteilungen/2026/mindestlohn-steigt-zum-ersten-januar-2027.html",
        type: "official",
        description: "The announcement by the labour ministry, in German",
      },
    ],
    /* Checked on 2026-12-23: the 2027 minimum wage (BMAS), EStG § 32a, the
       pension share. Read on 2026-12-29: the Minijob-Zentrale on the 2027 limit.
       The allowance is for 2026; the one for 2027 is not law yet. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "minimum-wage",
          kind: "money",
          value: `${f.minimumWage} euros an hour from January 2027.`,
        },
        {
          id: "mini-job",
          kind: "money",
          value: `A mini-job pays at most ${f.miniJob} euros a month from January 2027.`,
        },
        {
          id: "tax-allowance",
          kind: "money",
          value: `No income tax up to ${f.taxAllowance} euros of taxable income in 2026.`,
        },
      ],
      documents: [
        { id: "tax-id", label: "Tax ID", note: "Comes by post after your first Anmeldung." },
        {
          id: "social-security",
          label: "Social security number",
          note: "Sent to you when you start your first job.",
        },
        { id: "iban", label: "IBAN of your bank account" },
        { id: "enrolment", label: "Enrolment certificate", note: "A new one every semester." },
      ],
    },
    relatedSlugs: ["first-tax-return", "registration-documents-and-tax-id", "student-work-rules"],
  },

  {
    slug: "stay-after-graduation",
    title: "Stay in Germany after you graduate",
    summary:
      "With a German degree you have good options to stay. Which permit you need depends on whether you already have a job offer.",
    categoryKey: "career",
    tags: ["official", "documents", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Residence permit to look for work (Landeshauptstadt München)",
      url: "https://stadt.muenchen.de/service/en-GB/info/residence-permit-looking-for-work/10400882/n0/",
    },
    readingTime: 7,
    updates: [
      {
        id: "blue-card-2027",
        from: "2027-01-01",
        text: "The minimum salary for the EU Blue Card rises from 50,700 to 53,100 euros a year. For recent graduates it rises from 45,934.20 to 48,108.60 euros.",
      },
    ],
    sections: [
      {
        id: "choose-permit",
        title: "Choose your permit",
        answer:
          "No job yet: apply for the job search permit. Job offer in hand: apply for the EU Blue Card or the permit for skilled workers.",
        content: `| Your situation | Permit | Valid for |
| --- | --- | --- |
| Degree, no job yet | Job search (§ 20) | Up to 18 months |
| Job that fits your degree, with a high enough salary | EU Blue Card (§ 18g) | Up to 4 years |
| Any qualified job, lower salary | Skilled worker with a degree (§ 18b) | Up to 4 years |
| You want to start a business | Self-employment (§ 21) | Ask the immigration office |

Apply before your study permit ends. EU citizens need none of these.`,
        warning:
          "If your study permit expires before you apply, you lose the right to stay while the office decides.",
      },
      {
        id: "job-search-permit",
        title: "Get time to look for a job",
        answer:
          "After a German degree you can stay up to 18 months to look for work. During that time you can take any job, without a limit on hours.",
        content: `1. Get proof that you passed. A preliminary certificate from your university can be enough.
2. Prepare your passport, a digital biometric photo, proof of health insurance, proof of funds, and your rent.
3. [Apply online](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index) before your study permit ends.

It costs 100 euros and can take up to six months. The permit cannot be extended, so change to a work permit as soon as you sign a contract.

Offices do not all count the 18 months from the same day. Ask which date applies to you before you plan with the last weeks.

Your student health insurance ends too. Talk to your insurer before you leave the university.`,
      },
      {
        id: "blue-card",
        title: "Check if you qualify for the EU Blue Card",
        answer:
          "Compare your gross yearly salary with the minimum. If you graduated in the last three years, the lower amount applies.",
        content: `| Minimum gross salary per year | 2026 | 2027 |
| --- | --- | --- |
| Standard | 50,700 euros | 53,100 euros |
| Degree at most three years old, or a shortage occupation | 45,934.20 euros | 48,108.60 euros |

- The job must fit your degree and last at least six months.
- Part-time does not lower the minimum.
- For the lower amount, the Employment Agency has to agree. The immigration office asks it for you.
- IT specialists can qualify without a degree, with at least three years of experience.

It costs 100 euros. In Munich it can take up to seven months.

**Below the minimum?** The permit for skilled workers (§ 18b) covers any qualified job and has no general minimum salary. If you are 45 or older, a minimum salary or a pension plan is required.`,
      },
      {
        id: "before-you-sign",
        title: "Check your contract before you sign",
        answer:
          "Look at the salary, the probation period, the notice period, and whether the contract ends on a date. Your permit depends on this job.",
        content: `- **Salary:** contracts state it before tax. Ask for a yearly amount, because the Blue Card uses it.
- **Probation (Probezeit):** at most six months. During it, either side can leave with two weeks' notice.
- **After that:** by law four weeks to the 15th or the end of a month, unless your contract says longer.
- **Holiday:** at least 20 days a year in a five-day week. Many contracts offer more.
- **Sick pay:** up to six weeks, once you have worked there for four weeks.

If your contract ends, register as looking for work (arbeitsuchend) three months before. If you hear about it later, do it within three days.`,
        warning:
          "If you are dismissed, you have only three weeks to challenge it in court. If you may lose your job, tell the immigration office too.",
      },
      {
        id: "change-employer",
        title: "Change your employer the right way",
        answer:
          "Check your extra sheet (Zusatzblatt) before you resign. In the first months or years, the immigration office has a say.",
        content: `| Permit | What you must do |
| --- | --- |
| EU Blue Card, first 12 months | Report the change. The office can pause it for 30 days and refuse it. |
| Skilled worker (§ 18b), first two years | Get approval before you start. It costs 50 euros and takes 10 to 12 weeks. |

Sign the new contract first and keep the old job until the change is cleared. After these periods you are much freer. Your extra sheet says what applies to you.`,
      },
      {
        id: "settle",
        title: "Plan for a permanent stay",
        answer:
          "With a German degree you can get a settlement permit after two years in a skilled job. Learning German early makes the biggest difference.",
        content: `**Settlement permit (Niederlassungserlaubnis),** 113 euros, can take up to 12 months:

| You have | After | German |
| --- | --- | --- |
| A German degree and a skilled job | 2 years, with 24 months of pension contributions | B1 |
| EU Blue Card | 21 months | B1 |
| EU Blue Card | 27 months | A1 |

**Citizenship** is usually possible after five years of legal residence. You can keep your previous nationality as far as Germany is concerned. The fee is 255 euros for an adult, and Munich says it takes 18 months or longer. You cannot get it while you hold a study or job search permit, so switch to a work permit first.`,
      },
    ],
    resources: [
      {
        id: "res-graduate-1",
        title: "EU Blue Card in Munich",
        url: "https://stadt.muenchen.de/service/info/hauptabteilung-ii-buergerangelegenheiten/1080627/",
        type: "official",
        description: "Papers, cost and how to apply",
      },
      {
        id: "res-graduate-2",
        title: "Make it in Germany",
        url: "https://www.make-it-in-germany.com/en/",
        type: "official",
        description: "The government's portal for skilled workers",
      },
      {
        id: "res-graduate-3",
        title: "Register as looking for work",
        url: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/ihre-schritte-wenn-sie-arbeitslos-werden",
        type: "official",
        description: "What to do when your contract ends, in German",
      },
    ],
    /* Checked on 2026-12-23: the city's pages on job search, Blue Card,
       skilled workers, employer change, settlement permit and naturalisation;
       AufenthG §§ 18b, 18c, 18g, 20; the 2027 salary notice (BAnz AT
       22.12.2026 B2); BGB § 622, BUrlG, EFZG, KSchG § 4, SGB III § 38. Offices
       disagree on when the 18 months start, so the guide tells readers to ask. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "apply-in-time",
          kind: "deadline",
          value: "Apply before your study permit ends.",
        },
        {
          id: "eighteen-months",
          kind: "duration",
          value: "Up to 18 months to look for a job, not extendable.",
        },
        {
          id: "blue-card-salary",
          kind: "money",
          value:
            "Blue Card from 2027: 53,100 euros a year, or 48,108.60 euros for recent graduates.",
        },
        { id: "fee", kind: "cost", value: "100 euros for the job search permit or the Blue Card." },
      ],
      documents: [
        { id: "application-form", label: "Completed application form" },
        { id: "passport", label: "Valid passport" },
        { id: "photo", label: "Biometric photo, sent digitally" },
        {
          id: "degree",
          label: "Degree certificate",
          note: "Or a preliminary certificate from your university.",
        },
        { id: "insurance", label: "Proof of health insurance" },
        {
          id: "funds",
          label: "Proof of funds and your rent",
          note: "For the job search permit.",
          optional: true,
        },
        {
          id: "contract",
          label: "Work contract or binding offer",
          note: "For the Blue Card or a work permit.",
          optional: true,
        },
      ],
      action: {
        title: "Apply online",
        url: "https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index",
      },
    },
    relatedSlugs: [
      "student-visa-and-next-steps",
      "permit-pending-travel",
      "first-tax-return",
      "letters-contracts-scams",
    ],
  },

  {
    slug: "first-tax-return",
    title: "Your first tax return",
    summary:
      "If tax was taken from your wage and you earned little over the year, you can usually get money back. It is free, and you can go back four years.",
    categoryKey: "career",
    tags: ["budget-friendly", "official", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-23",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Abgabepflichten und Fristen (Finanzverwaltung NRW)",
      url: "https://www.finanzamt.nrw.de/steuerinfos/weitere-themen/steuererklaerung/abgabepflichten-und-fristen",
    },
    readingTime: 5,
    ordered: true,
    updates: [
      {
        id: "allowance-2027",
        text: "The government plans to raise the tax-free amount to 12,564 euros for 2027. Parliament has not passed it yet.",
      },
    ],
    sections: [
      {
        id: "worth-it",
        title: "Check if it is worth it",
        answer:
          'Look at your yearly wage statement (Lohnsteuerbescheinigung). If it shows an amount next to "Lohnsteuer", filing usually pays off.',
        content: `For 2026 you owe no income tax on taxable income up to ${f.taxAllowance} euros. Your employer still takes tax off every month, as if you earned that much all year. If you only worked for a few months, or your pay went up and down, you probably paid too much.

You will not get pension contributions back this way. They are not a tax.`,
      },
      {
        id: "must-you-file",
        title: "Check if you have to file",
        answer:
          "Most students with one job do not have to. If you do, a deadline applies and filing late can cost you money.",
        content: `You have to file, for example, if:

- you had two or more employers at the same time and one of them used tax class VI
- you had more than 410 euros of other income, for example from freelance work
- you received more than 410 euros in benefits such as unemployment or parental benefit
- the tax office asks you to

If none of this applies, you file voluntarily.`,
      },
      {
        id: "deadlines",
        title: "Note your deadline",
        answer:
          "Voluntary: you have four years. If you want money back for 2022, your return must arrive by 31 December 2026.",
        content: `| Tax year | If voluntary | If you have to file |
| --- | --- | --- |
| 2022 | 31 December 2026 | Passed |
| 2023 | 31 December 2027 | Passed |
| 2024 | 31 December 2028 | Passed |
| 2025 | 31 December 2029 | Passed (31 July 2026) |
| 2026 | 31 December 2030 | 2 August 2027 |

If a tax adviser or a tax association files for you, you get more time.`,
        warning:
          "The return has to be at the tax office by that day. After it, the money for that year is gone.",
      },
      {
        id: "collect-papers",
        title: "Collect your papers",
        answer:
          "You need your tax ID, your IBAN, and the Lohnsteuerbescheinigung from every employer. You only send receipts if the tax office asks.",
        content: `**Keep receipts for:**

- a laptop, software, books and other things you need for work or studies
- tuition and semester fees
- job applications, moving for a job, and work clothes your job requires

Make a list of the days you went to the office and the days you worked from home. Employers send the Lohnsteuerbescheinigung at the start of the new year. Ask for it if it does not come.`,
      },
      {
        id: "claim-costs",
        title: "Claim your costs",
        answer:
          "The tax office deducts 1,230 euros for work costs without any receipts. List your real costs only if they are higher.",
        content: `| Cost | How much counts |
| --- | --- |
| Way to work | 0.38 euros per kilometre, one way, for each day you went |
| Working from home | 6 euros a day, up to 1,260 euros a year |
| Things you need for work | Your real costs, for the share you use for work |

**Your studies count too, but differently:**

- **First degree:** up to 6,000 euros a year as special expenses. This only helps in a year in which you owe tax.
- **A master's, or any degree after your first:** as work costs. If they are higher than your income, you can carry the loss into later years and pay less tax once you work.

> If you are a Moroccan citizen, the tax treaty with Germany has its own rule for students. Ask the tax office or a tax association if it helps you.`,
      },
      {
        id: "file-with-elster",
        title: "File online with ELSTER",
        answer:
          "ELSTER is the tax office's own portal. It is free. Register early, because the activation code comes by post.",
        content: `1. [Register at ELSTER](https://www.elster.de/eportal/start) with your tax ID and wait for the letter with your code.
2. Start an income tax return (Einkommensteuererklärung) and let ELSTER fill in the data the tax office already has.
3. Check the numbers against your Lohnsteuerbescheinigung, add your costs, and enter your IBAN.
4. Send it and save the confirmation.
5. Read the decision (Steuerbescheid). If something is wrong, you can object within one month.

**If you want help:** a tax association (Lohnsteuerhilfeverein) prepares it for its members, for a yearly fee based on your income. Paid apps ask simpler questions than ELSTER, but compare their price with what you expect back.`,
      },
    ],
    faqs: [
      {
        id: "faq-tax-1",
        question: "Will a tax return cause problems with my residence permit?",
        answer:
          "Filing is normal and has nothing to do with your permit. But your wages are on record, so they should match the days you were allowed to work.",
      },
      {
        id: "faq-tax-2",
        question: "I have left Germany. Can I still get my money back?",
        answer:
          "Yes, within the same four years. Keep access to ELSTER and give a bank account the tax office can pay into. If you were only here for part of a year, you may have to declare income from abroad for that year too.",
      },
    ],
    resources: [
      {
        id: "res-tax-1",
        title: "ELSTER",
        url: "https://www.elster.de/eportal/start",
        type: "official",
        description: "The tax office's free online portal, in German",
      },
      {
        id: "res-tax-2",
        title: "Deadlines and who has to file",
        url: "https://www.finanzamt.nrw.de/steuerinfos/weitere-themen/steuererklaerung/abgabepflichten-und-fristen",
        type: "official",
        description: "Clear overview, valid in all of Germany, in German",
      },
    ],
    /* Checked on 2026-12-23: EStG §§ 4, 9, 9a, 10, 32a, 46, AO §§ 149, 169,
       355, the NRW tax administration's deadlines page, elster.de, and
       Article 20 of the Germany-Morocco tax treaty. The rule for students in
       the treaty has conditions we cannot judge, so the guide says to ask. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "voluntary",
          kind: "deadline",
          value: "Voluntary returns: four years. For 2022, by 31 December 2026.",
        },
        {
          id: "compulsory",
          kind: "deadline",
          value: "If you have to file for 2026: by 2 August 2027.",
        },
        { id: "cost", kind: "cost", value: "Free with ELSTER." },
        {
          id: "allowance",
          kind: "money",
          value: `No income tax up to ${f.taxAllowance} euros of taxable income in 2026.`,
        },
      ],
      documents: [
        {
          id: "wage-statement",
          label: "Lohnsteuerbescheinigung (yearly wage statement)",
          note: "One from every employer.",
        },
        { id: "tax-id", label: "Tax ID" },
        { id: "iban", label: "Your IBAN", note: "For the refund." },
        {
          id: "receipts",
          label: "Receipts for work and study costs",
          note: "Keep them. Send them only if asked.",
          optional: true,
        },
        {
          id: "work-days",
          label: "List of your office and home days",
          optional: true,
        },
      ],
      action: { title: "Open ELSTER", url: "https://www.elster.de/eportal/start" },
    },
    relatedSlugs: ["student-pay-and-taxes", "stay-after-graduation", "letters-contracts-scams"],
  },

  // ─── EVERYDAY LIFE & APPS ────────────────────────────────────────────────────
  {
    slug: "letters-contracts-scams",
    title: "Letters, contracts and scams",
    summary:
      "Germany runs on letters, and a deadline can start the day one arrives. Learn which letters to answer, how to get out of a contract, and how to spot a fraud.",
    categoryKey: "useful-apps",
    tags: ["newcomer", "tips", "time-sensitive"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Students and apprentices (ARD ZDF Deutschlandradio Beitragsservice)",
      url: "https://www.rundfunkbeitrag.de/welcome/english/students-and-apprentices",
    },
    readingTime: 6,
    sections: [
      {
        id: "broadcasting-fee",
        title: "Answer the broadcasting fee letter",
        answer: `The Rundfunkbeitrag is real: ${f.broadcastingFee} euros a month per flat, even without a TV. In a shared flat only one person pays.`,
        content: `- **Someone in your flat already pays?** Send their contribution number (Beitragsnummer) through the [official website](https://www.rundfunkbeitrag.de/welcome/english).
- **Nobody pays yet?** Register one person and split the cost.
- **Student residence?** A room that opens onto a hallway everyone can use counts as its own flat. Rooms inside a shared unit count as one.
- **You receive BAföG?** Apply for an exemption. You have to do it yourself.
- **You move out?** Deregister, or you may keep paying.

Low income alone is usually not enough for an exemption if you are an international student without BAföG.`,
        warning:
          "If you ignore the letters, the debt grows from the month you moved in, and it can be collected by force.",
      },
      {
        id: "debt-letters",
        title: "React to demands for money",
        answer:
          "Check first if you really owe it. The most urgent letter is a court order in a yellow envelope: you have two weeks to object.",
        content: `| Letter | What to do |
| --- | --- |
| Reminder (Mahnung) | Pay if it is right. If not, object in writing. |
| Debt collector (Inkasso) | Ask what the claim is based on. Do not sign anything that says you accept the debt. |
| Court payment order (Mahnbescheid) | If the claim is wrong, send back the enclosed objection form (Widerspruch). It must reach the court within two weeks. |

The court does **not** check if the claim is right before it sends a Mahnbescheid. The date on the yellow envelope starts the clock, so keep the envelope.

**You cannot pay?** Write to the company early and ask for instalments. The Studierendenwerk's advice services are free for students.`,
        warning:
          "If you do not object in time, the company can get an order to take money from your account or wages, even if the claim was wrong.",
      },
      {
        id: "contracts",
        title: "Get out of a contract",
        answer:
          "Cancel in writing and keep proof. Most contracts you made online have a cancel button on the company's website.",
        content: `- **Within 14 days:** you can withdraw from most contracts made online, by phone or at your door, without a reason.
- **During the first term:** phone, internet and gym contracts can run for up to 24 months. You usually cannot leave early.
- **After the first term:** these contracts can be cancelled with one month's notice at any time.
- **The cancel button (Kündigungsbutton):** required for contracts you can sign online, but not for insurance or financial services. Save the confirmation.

If a company ignores you, the consumer advice centre (Verbraucherzentrale Bayern) can help.

**Before you sign,** ask yourself if you will still be in Munich in two years. If not, choose monthly or prepaid.`,
      },
      {
        id: "liability-insurance",
        title: "Get liability insurance",
        answer:
          "Private liability insurance (Haftpflichtversicherung) is voluntary, but it is the one extra insurance consumer advisers recommend to everyone.",
        content: `In Germany you are liable for damage you cause, without an upper limit. That can be a stranger's laptop, or a serious bicycle accident.

- Choose cover of at least 10 million euros.
- Check that it includes lost keys and damage to a rented flat.
- Ask if you are covered by your parents' policy, if they live in Germany.

You usually do not need the phone, luggage or accident insurance that shops and apps offer you.`,
      },
      {
        id: "spot-scams",
        title: "Spot a scam",
        answer:
          "Three signs appear in almost every scam: pressure, secrecy, and a payment you cannot get back. Stop, hang up, and check for yourself.",
        content: `- **Fake police or office:** real officers never ask for money, card details or a PIN on the phone. Hang up and call the official number.
- **"Easy job" with your account:** if you receive money and pass it on, you may be helping to launder it. You can be punished even if you were only careless.
- **Fake job checks:** someone asks you to open a bank account or do a video ID "as a test". The account will be used for fraud in your name.
- **Links in messages:** a parcel fee, a bank "security update". Open the app or website yourself instead.
- **A flat you cannot view:** see [how to spot a rental scam](/guides/rental-viewing-and-scams).

**If it happened:** block your cards on 116 116, call your bank, change your passwords, and [report it to the police online](https://portal.onlinewache.polizei.de/de/by/). It is not your fault, and reporting quickly helps.`,
      },
      {
        id: "leave-munich",
        title: "Leave Munich without open bills",
        answer:
          "Give notice on your flat about three months ahead. Deregister from one week before to two weeks after you move out if you leave Germany.",
        content: `1. **Flat:** give notice on paper with your signature. Take photos when you hand over the keys.
2. **Contracts:** cancel phone, internet, electricity and gym. A move abroad does not end every contract, so ask early.
3. **City:** [deregister](https://stadt.muenchen.de/service/info/wohnsitzabmeldung/1063476/n0/) (Abmeldung). You can do it online. Keep the confirmation, because others will ask for it.
4. **Broadcasting fee:** deregister with that confirmation.
5. **Health insurance and university:** tell both when you leave.
6. **Blocked account:** ask the [immigration office](https://stadt.muenchen.de/service/en-GB/info/cancellation-of-the-blocked-account/10424907/n0/) to release what is left. This can take six to eight weeks.
7. **Bank account:** close it last. Your deposit and [tax refund](/guides/first-tax-return) may still arrive.

If you only move within Germany, you do not deregister. You register at the new address.`,
      },
    ],
    faqs: [
      {
        id: "faq-letters-1",
        question: "I do not understand a letter. What should I do first?",
        answer:
          "Look for a date and the word Frist, which means deadline. Then find out who sent it and what they want. A translation app gives you the idea, but do not sign on the basis of it alone. The Welcome Center at Ruppertstraße 11 helps newcomers without an appointment.",
      },
    ],
    resources: [
      {
        id: "res-letters-1",
        title: "Broadcasting fee in English",
        url: "https://www.rundfunkbeitrag.de/welcome/english",
        type: "official",
        description: "Register your flat or report who already pays",
      },
      {
        id: "res-letters-2",
        title: "Verbraucherzentrale Bayern",
        url: "https://www.verbraucherzentrale-bayern.de/",
        type: "official",
        description: "Independent consumer advice, in German",
      },
      {
        id: "res-letters-3",
        title: "Report a crime online",
        url: "https://portal.onlinewache.polizei.de/de/by/",
        type: "official",
        description: "Bavarian police, for cases that are not urgent. In danger, call 110.",
      },
    ],
    /* Checked on 2026-12-23: rundfunkbeitrag.de (English pages), ZPO §§ 692,
       694, BGB §§ 309 no. 9, 312k, 355, Verbraucherzentrale (debt collection,
       liability insurance), the police on money mules, 116116.eu, the city's
       pages on deregistering and blocked accounts. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "court-order",
          kind: "deadline",
          value: "Objection to a court payment order (Mahnbescheid): two weeks.",
        },
        {
          id: "withdrawal",
          kind: "deadline",
          value: "Withdraw from a contract made online: 14 days.",
        },
        {
          id: "broadcasting",
          kind: "money",
          value: `The broadcasting fee is ${f.broadcastingFee} euros a month per flat, not per person.`,
        },
        { id: "block-cards", kind: "where", value: "Block bank cards, day and night: 116 116." },
      ],
      documents: [
        {
          id: "letters",
          label: "Every official letter, with its envelope",
          note: "Scan it the day it arrives.",
        },
        { id: "contracts", label: "Your contracts and their start dates" },
        {
          id: "cancellations",
          label: "Confirmations of everything you cancelled",
          note: "Keep them until the last bill is settled.",
        },
      ],
    },
    relatedSlugs: ["rental-viewing-and-scams", "banking-and-transfers", "first-30-days-munich"],
  },

  {
    slug: "essential-apps-munich",
    title: "Essential apps for daily life",
    metaTitle: "Essential apps for daily life in Munich",
    summary:
      "The apps and accounts you use every week: tickets, bank, phone, shopping and paperwork.",
    categoryKey: "useful-apps",
    tags: ["tips", "community-verified", "budget-friendly"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "MVV, Munich transport network",
      url: "https://www.mvv-muenchen.de/en/",
    },
    readingTime: 8,
    sections: [],
    relatedSlugs: ["letters-contracts-scams", "student-life-munich", "first-30-days-munich"],
  },

  {
    slug: "public-transport-apps",
    parent: "essential-apps-munich",
    title: "Get around with the right ticket",
    metaTitle: "Public transport in Munich: apps and tickets",
    summary:
      "Two apps show every connection and sell tickets. Which ticket is cheapest depends on how often you ride.",
    categoryKey: "useful-apps",
    tags: ["newcomer", "tips", "budget-friendly"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Prices from January 2027 (MVG)",
      url: "https://www.mvg.de/news/tarifwechsel",
    },
    readingTime: 2,
    updates: [
      {
        id: "tickets-2027",
        from: "2027-01-01",
        text: `The Deutschlandticket rises from 63 to ${f.deutschlandticket} euros a month, and the student version in Bavaria from 43 to ${f.studentTicket} euros.`,
      },
      {
        id: "u-bahn-2027",
        from: "2027-04-12",
        text: "The U3 and U6 are planned to be closed between Sendlinger Tor and Implerstraße until 1 August 2027. Check your route in the app.",
      },
    ],
    sections: [
      {
        id: "transport-apps",
        title: "Install one of the two apps",
        answer:
          "Take the MVV-App or MVGO. Both show routes and sell tickets for the whole Munich network.",
        content: `- **MVV-App:** its swipe function works out the fare for you. Check in when you board, check out when you get off.
- **MVGO:** the same tickets, plus bikes and scooters nearby.
- **DB Navigator:** for trains beyond Munich.
- **MyRadl:** the city's shared bikes. 1 euro per 30 minutes, at most 9 euros for 24 hours. Return the bike at an official station, or you pay 20 euros extra.`,
      },
      {
        id: "which-ticket",
        title: "Choose your ticket",
        answer:
          "If you ride on five days a month or more, the student ticket is already cheaper than day tickets for zone M.",
        content: `**Prices from January 2027:**

| You ride | Take | Price |
| --- | --- | --- |
| Most days, as a student | [Student Deutschlandticket](/guides/student-deutschlandticket) | ${f.studentTicket} euros a month |
| Most days, not a student | Deutschlandticket | ${f.deutschlandticket} euros a month |
| A lot on one day | Day ticket, zone M | 10.80 euros |
| Now and then | Strip ticket (Streifenkarte) | 21 euros, or 19.50 euros in the app |

Zone M covers the city. For places further out, such as the airport, you need more zones. The app works them out for you.

Stamp a paper strip ticket before you ride. In our experience inspectors do not accept an unstamped one.`,
      },
    ],
    resources: [
      {
        id: "res-apps-1",
        title: "MVV",
        url: "https://www.mvv-muenchen.de/en/",
        type: "official",
        description: "Routes, tickets and prices for Munich",
      },
      {
        id: "res-apps-5",
        title: "MyRadl",
        url: "https://www.myradl.de/de/",
        type: "official",
        description: "Munich's bike sharing scheme, stations and prices",
      },
    ],
    /* Read on 2026-12-29: the MVG's prices from January 2027. From 2026-12-23:
       the U3/U6 works, mvv-muenchen.de, myradl.de. The MVV
       pages we read do not explain stamping, so it is worded as our experience. */
    dossier: {
      facts: [
        {
          id: "ticket",
          kind: "cost",
          value: `Deutschlandticket: ${f.deutschlandticket} euros a month from 2027. Students in Bavaria: ${f.studentTicket} euros.`,
        },
        {
          id: "day-ticket",
          kind: "cost",
          value: "A day ticket for zone M costs 10.80 euros from 2027.",
        },
      ],
      documents: [],
    },
    relatedSlugs: ["student-deutschlandticket", "daily-life-apps"],
  },

  {
    slug: "banking-and-transfers",
    parent: "essential-apps-munich",
    title: "Open a bank account and send money",
    metaTitle: "Open a bank account in Munich and send money to Morocco",
    summary:
      "What to compare before you choose a bank, what to do if a bank says no, and how to send money to Morocco without losing out on the exchange rate.",
    categoryKey: "useful-apps",
    tags: ["newcomer", "documents", "budget-friendly"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Basic payment account (BaFin)",
      url: "https://www.bafin.de/EN/verbraucherinnen-verbraucher/themen-finanzprodukte/konten-zahlungen/konten/basiskonto/basiskonto_node_en.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "banking-apps",
        title: "Choose a bank",
        answer:
          "You need an account with an IBAN for rent, salary and insurance. First check that the bank accepts your passport and your residence status.",
        content: `| | Good for | Check first |
| --- | --- | --- |
| Online bank, such as N26 or DKB | Opening it by app or video call | If your passport is on the bank's list. It is shown when you sign up. |
| Branch bank, such as the Stadtsparkasse München | Unusual papers and talking to a person | The monthly fee |

Then compare the monthly fee, until when it stays free, and where you can take out cash. Some accounts are free only up to a certain age or with a regular income. The official [comparison site](https://kontenvergleich.bafin.de/en) shows the fees side by side.

A **blocked account** only pays a fixed amount each month into your normal account. You need both.`,
      },
      {
        id: "basic-account",
        title: "Ask for a basic account if a bank refuses",
        answer:
          "Anyone legally in the EU has the right to a basic account (Basiskonto), even without a fixed address.",
        content: `1. Ask the bank for its form for a basic account. It has to offer you the account within ten business days.
2. Bring your passport. A Fiktionsbescheinigung is not accepted as ID.
3. If the bank says no, ask for the reason in writing. It may refuse if you already have a working account in Germany.
4. You can complain to the financial regulator, BaFin, for free.`,
      },
      {
        id: "send-money-home",
        title: "Send money to Morocco",
        answer:
          "Compare how many dirhams arrive, not the fee alone. A bad exchange rate costs more than most fees.",
        content: `1. Ask your family for the 24-digit account number (RIB), and for the name exactly as the bank has it.
2. Enter the same amount with two or three providers on the same day. Services such as Wise show the fee and the rate before you send.
3. Compare the amount in dirhams that arrives. The bank in Morocco may take up to 20 dirhams more.
4. Send a small amount first.`,
        warning:
          "Never pass on money for someone you do not know, even for a commission. It can be money laundering, and your account can be closed.",
      },
    ],
    resources: [
      {
        id: "res-bank-bafin",
        title: "Basic payment account (BaFin)",
        url: "https://www.bafin.de/EN/verbraucherinnen-verbraucher/themen-finanzprodukte/konten-zahlungen/konten/basiskonto/basiskonto_node_en.html",
        type: "official",
        description: "Your rights, the form and how to complain",
      },
      {
        id: "res-bank-compare",
        title: "Account comparison (BaFin)",
        url: "https://kontenvergleich.bafin.de/en",
        type: "official",
        description: "The regulator's list of accounts and fees",
      },
      {
        id: "res-bank-n26",
        title: "Accepted IDs (N26)",
        url: "https://support.n26.com/en-de/account-and-personal-details/verifying-my-identity/how-to-prove-my-identity",
        type: "tool",
        description: "Which documents work for your nationality",
      },
      {
        id: "res-bank-wise",
        title: "Send money to Morocco (Wise)",
        url: "https://wise.com/de/send-money/send-money-to-morocco",
        type: "tool",
        description: "Shows the fee and the rate before you send",
      },
    ],
    /* Read on 2026-12-29: BaFin on the basic account (ten business days, reasons
       to refuse, no Fiktionsbescheinigung as ID), N26 on accepted IDs, DKB on its
       student account, Wise on transfers to Morocco. We name providers as
       examples, and nobody pays us to. */
    dossier: {
      documentsMode: "prepare",
      facts: [
        {
          id: "bank",
          kind: "rule",
          value: "Anyone legally in the EU can ask for a basic bank account.",
        },
        {
          id: "bank-deadline",
          kind: "duration",
          value: "The bank has to offer a basic account within ten business days.",
        },
        {
          id: "transfer",
          kind: "money",
          value: "Compare the amount that arrives in dirhams, not the fee alone.",
        },
      ],
      documents: [
        { id: "passport", label: "Passport" },
        {
          id: "registration",
          label: "Registration confirmation from your Anmeldung",
          note: "Many banks ask for it. Not needed for a basic account.",
          optional: true,
        },
        {
          id: "residence-permit",
          label: "Residence permit or visa",
          note: "Many banks ask for it.",
          optional: true,
        },
        {
          id: "tax-id",
          label: "Tax ID",
          note: "You can usually hand it in later.",
          optional: true,
        },
      ],
    },
    relatedSlugs: [
      "registration-documents-and-tax-id",
      "student-permit-first-application",
      "letters-contracts-scams",
    ],
  },

  {
    slug: "mobile-and-communication",
    parent: "essential-apps-munich",
    title: "Get a SIM card and stay in touch",
    metaTitle: "Get a SIM card in Germany and stay in touch",
    summary:
      "Which mobile plan to start with, how to check the network at your address, and when a message is not enough.",
    categoryKey: "useful-apps",
    tags: ["newcomer", "tips"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Mobile coverage (Bundesnetzagentur)",
      url: "https://www.bundesnetzagentur.de/DE/Vportal/TK/InternetTelefon/Mobilfunkversorgung/start.html",
    },
    readingTime: 2,
    sections: [
      {
        id: "mobile-contracts",
        title: "Choose a mobile plan",
        answer:
          "Start with a prepaid SIM and your passport. If you may leave next year, stay with prepaid.",
        content: `You can buy a prepaid SIM in a supermarket, drugstore or online, and stop any time. By law you have to prove your identity, usually by video call or in a post office. Check first that the provider accepts your passport.

The networks are Telekom, Vodafone, O2 and 1&1. Cheaper brands use the same networks: Congstar runs on Telekom, ALDI TALK on O2.`,
        warning:
          "A 24-month contract with a phone usually cannot be cancelled early, even if you leave Germany.",
      },
      {
        id: "coverage-check",
        title: "Check the network at your address",
        answer:
          "Look up your home and your campus on the official coverage map before you sign for a long time.",
        content: `The [map of the Bundesnetzagentur](https://www.bundesnetzagentur.de/GIGA/DE/MobilfunkMonitoring/Vollbild/start.html) compares all networks. It shows coverage outdoors, so thick walls and basements can still be a problem.

The surest test is a prepaid SIM on that network for a month.`,
      },
      {
        id: "right-channel",
        title: "Choose message, email or letter",
        answer:
          "Friends and flatmates write on WhatsApp. Offices, professors and employers expect an email, and some things only count on paper.",
        content: `| What | How |
| --- | --- |
| Flatmates, study groups, community | WhatsApp |
| Professors, employers, landlords | Email, with your full name and a clear subject |
| Offices | Their online form if there is one. The answer often comes by post. |
| Giving notice on your flat | Signed letter on paper |

Put your full name on the mailbox, or letters go back. If you want to end a contract or answer a claim, read [letters and contracts](/guides/letters-contracts-scams).`,
      },
    ],
    resources: [
      {
        id: "res-mobile-map",
        title: "Mobile coverage map (Bundesnetzagentur)",
        url: "https://www.bundesnetzagentur.de/GIGA/DE/MobilfunkMonitoring/Vollbild/start.html",
        type: "official",
        description: "All networks at any address, in German",
      },
    ],
    /* Read on 2026-12-29: the Bundesnetzagentur on its coverage map (outdoor
       coverage, reported by the operators). From 2026-12-23: the identity check
       and contract terms. How people write to each other is our experience. */
    dossier: {
      facts: [
        {
          id: "identity",
          kind: "rule",
          value: "You must prove your identity to activate a SIM card.",
        },
        {
          id: "long-contract",
          kind: "rule",
          value: "A 24-month contract does not end because you leave Germany.",
        },
      ],
      documents: [],
    },
    relatedSlugs: [
      "letters-contracts-scams",
      "university-campus-services",
      "banking-and-transfers",
    ],
  },

  {
    slug: "daily-life-apps",
    parent: "essential-apps-munich",
    title: "Shop, eat and keep your papers in order",
    metaTitle: "Useful apps for daily life in Munich",
    summary:
      "The apps we use ourselves for groceries, doctors, scans and German letters, and what to watch out for with each.",
    categoryKey: "useful-apps",
    tags: ["tips", "community-verified", "budget-friendly"],
    author: "Atlas Munich Team",
    lastUpdated: "2026-12-29",
    lastVerified: "2026-12-23",
    primarySource: {
      title: "Retirement of Microsoft Lens (Microsoft)",
      url: "https://support.microsoft.com/en-us/lens/retirement-of-microsoft-lens",
    },
    readingTime: 2,
    sections: [
      {
        id: "food-apps",
        title: "Order food and save on groceries",
        answer:
          "Shops are closed on Sundays and public holidays, so shop on Saturday. Supermarket apps have prices the shelf does not give everyone.",
        content: `- **Lieferando and Wolt:** delivery. Restaurants set the "halal" label themselves, so ask if it matters to you.
- **Too Good To Go:** leftover food from bakeries and cafes for a small price. You cannot choose, so read the description if you avoid pork or alcohol.
- **Lidl Plus, REWE, Edeka, Penny, Kaufland:** weekly offers and coupons.

On Sundays you still find shops in the big train stations, petrol stations and some bakeries.

Carry some cash. Small cafes, bakeries and some offices do not take cards.

> For halal butchers and Moroccan restaurants, look at [our map](/map).`,
      },
      {
        id: "admin-and-study",
        title: "Handle paperwork, doctors and German",
        answer:
          "Install your health insurer's app, Doctolib, a scanner and a translation app. They cover most of what offices and doctors ask for.",
        content: `- **Scanning:** Files or Notes on an iPhone, Google Drive on Android. Microsoft Lens was shut down in 2026.
- **DeepL:** good for understanding a German letter. Do not rely on it alone for something you sign, and leave out passport numbers and medical details.
- **Health insurer's app:** certificates, sick notes and messages.
- **Doctolib:** doctors' appointments, with a language filter.
- **NINA or KATWARN:** warnings about storms and large fires.
- **Learning German:** Deutsche Welle has free courses from beginner level up. Combine them with a course where you speak.`,
      },
    ],
    resources: [
      {
        id: "res-apps-4",
        title: "Deutsche Welle German courses",
        url: "https://learngerman.dw.com/en/learn-german/s-9528",
        type: "community",
        description: "Free structured German courses for all levels",
      },
    ],
    /* Checked on 2026-12-23: Microsoft's notice on Lens. The apps are examples
       we use ourselves. Their features and prices change, so the guide quotes
       neither. */
    dossier: {
      facts: [
        { id: "sunday", kind: "rule", value: "Shops are closed on Sundays and public holidays." },
        {
          id: "sensitive-papers",
          kind: "rule",
          value: "Leave passport numbers and medical details out of translation apps.",
        },
      ],
      documents: [],
    },
    relatedSlugs: ["public-transport-apps", "student-health-insurance", "letters-contracts-scams"],
  },
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/** The tasks of an overview, in reading order. Empty for every other guide. */
export function getChildGuides(slug: string): Guide[] {
  return guides.filter((g) => g.parent === slug);
}

export const isOverview = (guide: Guide): boolean => getChildGuides(guide.slug).length > 0;

/**
 * Where each section and question of an overview lives now, by id: "travel-while-waiting" →
 * "permit-pending-travel". The overviews were long guides once, and links to
 * their sections are out there. Section ids moved with the text, so only the
 * sections that ended up under another overview are named by hand.
 */
export function getMovedSections(slug: string): Record<string, string> {
  return {
    ...MOVED_ELSEWHERE[slug],
    ...Object.fromEntries(
      getChildGuides(slug).flatMap((child) =>
        [
          ...child.sections.flatMap((section) => [section, ...(section.subsections ?? [])]),
          ...(child.faqs ?? []),
        ].map(({ id }) => [id, child.slug])
      )
    ),
  };
}

const MOVED_ELSEWHERE: Record<string, Record<string, string>> = {
  "residence-permit-students": { "working-as-student": "student-work-rules" },
};

export function getFeaturedGuides(): Guide[] {
  return guides.filter((g) => g.featured);
}

/** What to read next: the guides named by hand first, then neighbours. */
export function getRelatedGuides(guide: Guide, limit = 4): Guide[] {
  const named = (guide.relatedSlugs ?? []).flatMap((slug) => getGuideBySlug(slug) ?? []);
  const near = guide.parent
    ? getChildGuides(guide.parent)
    : guides.filter((g) => g.categoryKey === guide.categoryKey && !g.parent);
  return [...new Set([...named, ...near])].filter((g) => g !== guide).slice(0, limit);
}
