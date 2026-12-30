import { GuideTranslation } from "@/types";
import { figuresIn } from "./facts";

const f = figuresIn("fr");

export const guideTranslations: Record<string, GuideTranslation> = {
  "find-apartment-munich": {
    title: "Comment trouver un logement",
    metaTitle: "Comment trouver un logement à Munich",
    summary:
      "Chercher, postuler, visiter, signer. Quatre guides courts vous mènent du premier message aux clés, et vous montrent à quoi ressemble une arnaque.",
    sections: [],
  },
  "find-a-room": {
    title: "Trouver une chambre ou un logement",
    metaTitle: "Trouver une chambre ou un logement à Munich",
    summary:
      "Ce que coûte un loyer à Munich, où chercher une chambre et pourquoi demander une résidence étudiante le jour même.",
    updates: [
      {
        id: "rent-index-2027",
        text: "La ville renouvelle son indice des loyers tous les deux ans. L'actuel date de mars 2025, un nouveau loyer moyen est donc attendu en 2027.",
      },
    ],
    sections: [
      {
        id: "the-munich-market",
        title: "Savoir ce que coûte un logement ici",
        answer:
          "La LMU estime une chambre ou un logement privé à 700 à 1 000 euros par mois, et une résidence étudiante à 400 à 600 euros, charges comprises.",
        content: `**Le loyer hors charges (Kaltmiete)** ne couvre que le logement. **Le loyer charges comprises (Warmmiete)** ajoute les charges (Nebenkosten), comme le chauffage et l'eau. L'électricité et internet sont en général en plus. Comparez les offres avec le loyer charges comprises.

Le loyer moyen hors charges à Munich est de ${f.averageRent} euros par mètre carré. Ce chiffre vient de contrats signés ou modifiés entre février 2018 et janvier 2024. Les nouvelles annonces demandent donc souvent plus.

D'après notre expérience, deux à trois mois de recherche sont normaux. Commencez avant de déménager.`,
      },
      {
        id: "where-to-search",
        title: "Chercher à plusieurs endroits à la fois",
        answer:
          "Créez des alertes sur deux ou trois portails et répondez aux nouvelles annonces en quelques heures.",
        content: `- **WG-Gesucht :** le premier endroit pour une chambre en colocation (WG).
- **ImmobilienScout24 :** le plus grand portail, pour les logements entiers et les meublés.
- **Immowelt et Kleinanzeigen :** plus de propriétaires privés. Soyez très prudent sur Kleinanzeigen.
- **Les panneaux d'affichage des universités** et la liste de chambres privées du Studierendenwerk.

Avant de signer une sous-location, demandez si vous pouvez y [déclarer votre adresse](/guides/register-address). Votre numéro fiscal et votre titre de séjour en dépendent.

> Les groupes d'étudiants marocains ont souvent les chambres et sous-locations en premier. Demandez dans [notre communauté](https://chat.whatsapp.com/BjITbXHnM9Q6xapvC1Q3rX).`,
        subsections: [
          {
            id: "wg-vs-private",
            title: "Colocation ou logement à vous ?",
            content: `Pour la plupart des nouveaux arrivants, une **WG** est plus facile au début. Elle coûte moins cher, beaucoup de chambres sont meublées, et ce sont les colocataires qui choisissent, pas une société qui veut trois fiches de paie.

Un **logement à vous** est plus facile à obtenir avec un revenu régulier. Une sous-location (Zwischenmiete) de quelques mois est aussi un bon début.`,
          },
        ],
      },
      {
        id: "student-residences",
        title: "Demander une résidence étudiante",
        answer:
          "Faites la demande dès que possible et continuez à chercher. L'attente est d'un à sept semestres.",
        content: `Le Studierendenwerk a plus de 9 000 places, à environ ${f.residenceRent} euros par mois en moyenne.

En première année, vous pouvez postuler tôt :

- dès le 15 mai pour le semestre d'hiver
- dès le 15 novembre pour le semestre d'été`,
      },
    ],
    resources: [
      {
        id: "res-apartment-1",
        title: "ImmobilienScout24",
        description: "Le plus grand portail immobilier d'Allemagne",
      },
      {
        id: "res-apartment-2",
        title: "WG-Gesucht",
        description: "Chambres en colocation et sous-locations",
      },
      {
        id: "res-apartment-3",
        title: "Résidences étudiantes du Studierendenwerk",
        description: "Prix, délais d'attente et candidature",
      },
      {
        id: "res-room-private",
        title: "Chambres privées du Studierendenwerk",
        description: "Offres de propriétaires privés pour étudiants",
      },
    ],
    dossier: {
      facts: [
        {
          id: "average-rent",
          value: `Le loyer moyen hors charges est de ${f.averageRent} euros par mètre carré. Les nouvelles annonces demandent souvent plus.`,
        },
        {
          id: "residence-wait",
          value: "Un à sept semestres pour une place en résidence étudiante.",
        },
        {
          id: "can-register",
          value: "Avant de signer, demandez si vous pouvez y déclarer votre adresse.",
        },
      ],
      action: { title: "Demander une résidence étudiante" },
    },
  },
  "rental-application": {
    title: "Postuler pour une chambre ou un logement",
    metaTitle: "Postuler pour une chambre ou un logement à Munich",
    summary:
      "Un premier message à adapter, les documents à garder prêts et ce qu'un propriétaire peut demander à chaque étape.",
    sections: [
      {
        id: "first-message",
        title: "Écrire un court premier message",
        answer:
          "Cinq ou six phrases en allemand suffisent : qui vous êtes, ce que vous faites, quand vous voulez emménager, pour combien de temps et pourquoi ce logement.",
        content: `Voici un exemple pour une chambre en colocation :

*Hallo Lena, ich bin Salma, 22, und beginne im April mein Informatikstudium an der TUM. Ich suche ab dem 1. April ein Zimmer für mindestens ein Jahr. Dass ihr sonntags zusammen kocht, klingt nach der WG, die ich suche. Ich rauche nicht und kann jederzeit zur Besichtigung oder zu einem Videoanruf kommen. Viele Grüße, Salma*

Salma donne ses études, sa date et la durée, et elle reprend un détail de l'annonce : les colocataires cuisinent ensemble le dimanche. Ce détail montre qu'elle l'a lue. Pour un logement entier, ajoutez combien de personnes emménagent.

Notre assistant logement [Riad](/chat/housing) peut vous aider à écrire le vôtre.`,
      },
      {
        id: "your-application",
        title: "Envoyer les documents au bon moment",
        answer:
          "Gardez vos documents prêts en un seul PDF, mais ne donnez la preuve de revenus qu'une fois que le propriétaire vous a choisi.",
        content: `Les autorités allemandes de protection des données distinguent trois étapes :

| Étape | Ce qu'un propriétaire peut demander |
| --- | --- |
| À la visite | Votre nom et vos coordonnées. Il peut regarder votre pièce d'identité, pas la copier. |
| Vous dites que vous voulez le logement | Combien de personnes emménagent, votre métier et votre employeur, votre revenu net, une procédure d'insolvabilité en cours |
| Il vous a choisi | Une preuve de revenus et un rapport de solvabilité pour bailleurs |

Vous pouvez laisser vides les questions sur la nationalité, la religion, une grossesse, un projet de mariage, le casier judiciaire ou votre ancien propriétaire. Répondez honnêtement aux questions autorisées.

D'après notre expérience, beaucoup de propriétaires demandent tout d'un coup. Vous pouvez répondre que vous enverrez volontiers la preuve de revenus dès qu'ils se décident pour vous.`,
        warning:
          "N'envoyez pas de copie de votre passeport à quelqu'un que vous n'avez pas rencontré. Les escrocs s'en servent pour usurper des identités.",
      },
      {
        id: "no-schufa",
        title: "Expliquer l'absence de dossier SCHUFA",
        answer:
          "Dites que vous venez d'arriver en Allemagne, et proposez plutôt un relevé bancaire, une fiche de paie ou une attestation de bourse.",
        content: `La SCHUFA est une agence privée de solvabilité. À votre arrivée, elle ne sait rien de vous, et c'est normal.

Masquez ce dont le propriétaire n'a pas besoin, par exemple vos autres paiements sur un relevé bancaire.

La SCHUFA doit vous donner une copie gratuite de vos données (Datenkopie). Elle est pour vous et contient plus que ce qu'un propriétaire devrait voir. Il ne peut donc pas l'exiger.`,
      },
    ],
    resources: [
      {
        id: "res-application-dsk",
        title: "Ce qu'un propriétaire peut demander (DSK)",
        description: "Guide des autorités de protection des données, en allemand",
      },
      {
        id: "res-apartment-4",
        title: "Copie gratuite des données SCHUFA",
        description: "Voyez ce que la SCHUFA a enregistré sur vous (art. 15 RGPD)",
      },
    ],
    dossier: {
      facts: [
        {
          id: "stages",
          value:
            "Vous ne donnez une preuve de revenus qu'une fois que le propriétaire vous a choisi.",
        },
        {
          id: "id-copy",
          value: "Un propriétaire peut regarder votre pièce d'identité, pas la copier.",
        },
      ],
      documents: [
        {
          id: "cover-letter",
          label: "Courte lettre de présentation",
          note: "Qui vous êtes, combien de personnes emménagent et pourquoi ce logement.",
        },
        {
          id: "job-or-enrolment",
          label: "Certificat de scolarité ou informations sur votre emploi",
          note: "Où vous étudiez, ou votre métier et votre employeur.",
        },
        {
          id: "selbstauskunft",
          label: "Fiche de renseignements (Selbstauskunft)",
          note: "Le propriétaire a souvent son propre formulaire.",
        },
        {
          id: "proof-of-income",
          label: "Preuve de revenus",
          note: "Fiche de paie, relevé bancaire ou attestation de bourse. Seulement une fois choisi.",
        },
        {
          id: "tenant-credit-report",
          label: "Rapport de solvabilité pour bailleurs",
          note: "Seulement si vous avez déjà un historique en Allemagne.",
        },
        {
          id: "passport-or-id",
          label: "Passeport ou carte d'identité",
          note: "Montrez-le en personne. N'envoyez pas de copie.",
        },
      ],
    },
  },
  "rental-viewing-and-scams": {
    title: "Visiter un logement et éviter les arnaques",
    metaTitle: "Visiter un logement à Munich et éviter les arnaques",
    summary:
      "Quoi vérifier pendant la visite, quand il faut payer et comment reconnaître une fausse annonce.",
    sections: [
      {
        id: "viewing-and-deciding",
        title: "Voir le logement en personne",
        answer:
          "Voyez le logement avant de décider. Un appel vidéo est un bon premier aperçu, mais il ne remplace pas une visite.",
        content: `**Vérifiez :**

- les fenêtres, le chauffage, la pression de l'eau, l'humidité ou les moisissures
- quels meubles et appareils restent
- le loyer charges comprises, la caution et ce que couvrent les charges
- si vous pouvez y déclarer votre adresse

Si vous êtes encore à l'étranger, réservez d'abord un logement temporaire et décidez une fois sur place.`,
      },
      {
        id: "rental-scam-signs",
        title: "Reconnaître une arnaque",
        answer:
          "Arrêtez dès que quelqu'un veut de l'argent ou une copie de votre passeport avant que vous ayez vu le logement.",
        content: `- Le propriétaire est "à l'étranger" et vous enverra les clés.
- Le loyer est bien trop bas pour le quartier.
- On vous demande une caution ou des "frais de réservation" avant la visite.
- Quelqu'un vous pousse à payer aujourd'hui.

Cherchez l'adresse sur une carte et les photos sur internet. Les fausses annonces copient souvent les deux ailleurs.`,
        warning:
          "Si vous avez déjà payé un escroc, appelez tout de suite votre banque, prévenez le portail et [portez plainte en ligne](https://portal.onlinewache.polizei.de/de/by/).",
      },
      {
        id: "when-to-pay",
        title: "Savoir quand il faut payer",
        answer:
          "Ne payez rien avant d'avoir vu le logement et signé le contrat. La caution n'est due qu'au début de la location.",
        content: `| Paiement | Quand |
| --- | --- |
| Frais de visite ou de "réservation" | Ne les payez pas |
| Premier tiers de la caution | Au début de la location |
| Le reste de la caution | Avec les deux loyers suivants |
| Agent immobilier (Makler) | Seulement si vous l'avez mandaté vous-même, et après la signature |

La caution entière (Kaution) est de trois mois de loyer hors charges au maximum.

Si le propriétaire a mandaté l'agent, c'est lui qui paie. Un agent ne peut jamais demander d'avance.`,
      },
    ],
    resources: [
      {
        id: "res-viewing-police",
        title: "Porter plainte en ligne (police bavaroise)",
        description: "Pour les fausses annonces et l'argent déjà envoyé",
      },
      {
        id: "res-apartment-5",
        title: "Conseil aux locataires de la ville (Mietberatung)",
        description: "Conseil gratuit pour les locataires à Munich, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "no-prepayment",
          value: "Ne payez rien avant d'avoir vu le logement en personne et signé le contrat.",
        },
        {
          id: "deposit",
          value:
            "La caution est de trois mois de loyer hors charges au maximum, payable en trois fois.",
        },
        { id: "broker-fee", value: "Vous ne payez un agent que si vous l'avez mandaté vous-même." },
      ],
    },
  },
  "rental-contract": {
    title: "Signer le contrat et emménager",
    metaTitle: "Signer un contrat de location à Munich et emménager",
    summary:
      "Quoi lire avant de signer, comment marche le plafonnement des loyers, quoi faire le jour des clés et qui aide en cas de problème.",
    updates: [
      {
        id: "rent-reform",
        text: "Le 17 décembre 2026, le Bundestag a adopté de nouvelles règles pour les logements meublés, les locations de courte durée et les loyers indexés. Le Bundesrat doit encore voter, et elles ne concerneraient que les nouveaux contrats.",
      },
    ],
    sections: [
      {
        id: "your-rental-contract",
        title: "Lire le contrat avant de signer",
        answer:
          "Vérifiez quatre choses : le loyer charges comprises, la caution, le préavis et si le contrat se termine à une date fixe.",
        content: `La caution (Kaution) est de trois mois de loyer hors charges au maximum. Vous pouvez la payer en trois mensualités, la première au début de la location. Elle vous est rendue après votre départ, moins les sommes justifiées.

En général, vous ne pouvez pas quitter plus tôt un contrat à durée déterminée. Demandez donc ce qui se passe si vous devez partir.`,
        subsections: [
          {
            id: "giving-notice",
            title: "Comment résilier",
            content: `Envoyez une lettre sur papier avec votre signature. Un e-mail ou WhatsApp ne compte pas.

| Votre contrat | Préavis |
| --- | --- |
| Durée indéterminée | Environ trois mois. La lettre doit arriver au plus tard le troisième jour ouvrable du mois pour que ce mois compte. |
| Chambre meublée dans le logement du propriétaire | La lettre doit arriver au plus tard le 15, et vous partez à la fin du mois. |
| Durée déterminée | En général, pas de départ anticipé |`,
          },
        ],
      },
      {
        id: "rent-brake",
        title: "Vérifier le loyer",
        answer:
          "Le loyer de départ peut dépasser le loyer de référence local de 10 pour cent au maximum, mais il y a beaucoup d'exceptions. Demandez un conseil gratuit avant de réclamer.",
        content: `Calculez le loyer de référence avec le [calculateur gratuit de la ville](https://2025.mietspiegel-muenchen.de/). Le plafonnement (Mietpreisbremse) s'applique jusqu'au 31 décembre 2029.

Il ne s'applique pas :

- aux logements loués pour la première fois après le 1er octobre 2014
- à la première location après une rénovation complète
- aux locations pour un usage temporaire et aux places en résidence étudiante
- aux chambres meublées dans le logement du propriétaire

Le loyer peut aussi être plus élevé si l'ancien locataire payait déjà plus, ou si le logement a été rénové dans les trois dernières années. Le propriétaire doit vous donner cette raison par écrit avant la signature.

Si le loyer reste trop élevé, réclamez par écrit. Un e-mail suffit. Si vous le faites dans les 30 mois après l'emménagement, vous pouvez récupérer tout ce que vous avez payé en trop depuis le début. Ensuite, seuls les loyers suivants comptent.`,
      },
      {
        id: "moving-in",
        title: "Tout noter le jour des clés",
        answer:
          "Notez chaque rayure et tous les compteurs, prenez des photos et faites signer les deux parties.",
        content: `D'après notre expérience, cet état des lieux (Übergabeprotokoll) est ce qui sauve votre caution plus tard.

Demandez le même jour l'attestation d'emménagement du propriétaire (Wohnungsgeberbestätigung). Vous en avez besoin pour [déclarer votre adresse](/guides/register-address) dans les deux semaines.`,
      },
      {
        id: "problems-and-help",
        title: "Trouver de l'aide en cas de problème",
        answer:
          "Le conseil aux locataires de la ville est gratuit. Demandez-leur avant de payer une somme que vous ne comprenez pas ou de renoncer à votre caution.",
        content: `- **Conseil de la ville (Mietberatung) :** gratuit, pour les logements à Munich. Franziskanerstraße 8, téléphone 089 233-40200.
- **Association de locataires (Mieterverein München) :** 120 euros par an, deux ans au minimum, conseil juridique compris.
- **Conseil juridique du Studierendenwerk :** gratuit pour les étudiants, par téléphone.

**Le décompte annuel des charges** doit vous parvenir dans les 12 mois après la fin de la période concernée. Ensuite, le propriétaire ne peut en général plus réclamer de supplément. Vous avez alors 12 mois pour contester.`,
      },
    ],
    resources: [
      {
        id: "res-apartment-5",
        title: "Conseil aux locataires de la ville (Mietberatung)",
        description: "Conseil gratuit pour les locataires à Munich, en allemand",
      },
      {
        id: "res-contract-calculator",
        title: "Calculateur de l'indice des loyers 2025",
        description: "Le loyer de référence de votre logement, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "deposit",
          value:
            "La caution est de trois mois de loyer hors charges au maximum, payable en trois fois.",
        },
        {
          id: "notice",
          value:
            "Pour un contrat à durée indéterminée, le préavis est d'environ trois mois, par lettre signée.",
        },
        {
          id: "registration",
          value: "Déclarez votre adresse dans les deux semaines après l'emménagement.",
        },
      ],
      documents: [
        {
          id: "signed-contract",
          label: "Contrat signé par les deux parties",
          note: "Gardez votre propre exemplaire.",
        },
        {
          id: "handover-record",
          label: "État des lieux (Übergabeprotokoll)",
          note: "Signé, avec les compteurs et le nombre de clés.",
        },
        { id: "photos", label: "Photos de chaque pièce", note: "Prises le jour des clés." },
        {
          id: "landlord-confirmation",
          label: "Attestation d'emménagement (Wohnungsgeberbestätigung)",
          note: "Il vous la faut pour l'Anmeldung.",
        },
      ],
    },
  },

  "first-30-days-munich": {
    title: "Vos 30 premiers jours",
    metaTitle: "Vos 30 premiers jours à Munich",
    summary:
      "Chaque document obtenu les premières semaines ouvre la porte au suivant. Suivez ces étapes dans l'ordre et vous ne manquerez aucun délai.",
    sections: [
      {
        id: "before-you-land",
        title: "Préparer ces choses avant le voyage",
        answer:
          "Réglez une première adresse, l'assurance maladie et l'argent du départ. Ce sont les trois choses les plus longues une fois sur place.",
        content: `- **Une adresse que vous pouvez déclarer.** Avant de réserver, demandez si le propriétaire signera l'attestation d'emménagement (Wohnungsgeberbestätigung). Un hôtel ou une auberge ne compte pas comme un emménagement.
- **L'assurance maladie.** Les étudiants choisissent une caisse publique, qui informe ensuite l'université. Il vous faut aussi une assurance voyage pour les jours avant le début du semestre.
- **Une résidence étudiante.** Postulez le plus tôt possible. L'attente dure souvent plusieurs semestres.
- **Vos originaux.** Acte de naissance, diplômes et relevés, avec des traductions certifiées. D'après notre expérience, ils sont bien plus difficiles à obtenir depuis l'étranger.
- **De l'argent pour les premières semaines.** La caution et le premier loyer arrivent avant le premier versement du compte bloqué.`,
      },
      {
        id: "register-address",
        title: "Déclarer votre adresse",
        answer:
          "Réservez un rendez-vous au Bürgerbüro dès que vous connaissez votre date d'emménagement. Vous devez vous déclarer dans les 14 jours après l'emménagement.",
        content: `1. Faites signer la Wohnungsgeberbestätigung quand vous recevez les clés.
2. Réservez un rendez-vous dans l'un des six Bürgerbüros. Rien n'est possible sans rendez-vous.
3. Apportez votre passeport et l'attestation signée.
4. Gardez l'attestation d'enregistrement que vous recevez. Banques et administrations la demanderont.
5. Mettez votre nom complet sur la boîte aux lettres le jour même. Les documents suivants arrivent par courrier.

Tous les détails sont dans notre [guide de l'Anmeldung](/guides/register-address). Si vous habitez hors de la ville, par exemple à Garching, vous vous déclarez dans votre commune.`,
        warning: "Une déclaration tardive peut vous coûter une amende jusqu'à 1 000 euros.",
      },
      {
        id: "bank-and-sim",
        title: "Ouvrir un compte et prendre une carte SIM",
        answer:
          "Il vous faut un compte (IBAN) pour le loyer, le salaire et l'assurance, et un numéro allemand pour presque chaque formulaire.",
        content: `- **Carte SIM :** commencez par une carte prépayée. Il faut prouver votre identité pour l'activer, gardez donc votre passeport à portée de main.
- **Compte bancaire :** beaucoup de banques demandent l'attestation d'enregistrement. Toute personne en séjour légal dans l'UE peut demander un compte de base (Basiskonto), même sans adresse fixe.
- **Compte bloqué :** donnez votre nouvel IBAN au prestataire pour recevoir le versement mensuel.

Plus de détails dans nos guides sur le [compte bancaire](/guides/banking-and-transfers) et la [carte SIM](/guides/mobile-and-communication).`,
      },
      {
        id: "finish-enrolment",
        title: "Terminer votre inscription, si vous étudiez",
        answer:
          "Votre lettre d'admission fixe le délai. Ce qui bloque le plus souvent, c'est l'avis de l'assurance et les frais de semestre.",
        content: `1. Demandez à votre caisse d'envoyer l'avis numérique à votre université.
2. Payez les frais de semestre avec la référence exacte.
3. Déposez ou envoyez les documents listés dans votre lettre d'admission.
4. Téléchargez votre certificat de scolarité. Il vous le faut pour l'abonnement étudiant et le titre de séjour.

Vous n'avez pas à attendre l'Anmeldung pour vous inscrire. Voir [comment vous inscrire](/guides/university-enrollment).`,
      },
      {
        id: "apply-permit",
        title: "Demander votre titre de séjour",
        answer:
          "Faites la demande en ligne juste après l'Anmeldung, et toujours avant l'expiration de votre visa. Aucun rendez-vous n'est nécessaire pour la demande.",
        content: `À Munich, le traitement peut durer jusqu'à 10 mois. Si vous faites la demande à temps, votre séjour reste légal jusqu'à la décision.

Enregistrez la page de confirmation en PDF dès l'envoi du formulaire. C'est votre preuve pour l'employeur et les autres administrations.

Les citoyens de l'UE sautent cette étape. Les autres trouvent les documents, les coûts et le bon office dans notre [guide du titre de séjour](/guides/student-permit-first-application).`,
        warning:
          "Si votre visa expire avant la demande, vous perdez cette protection et votre séjour n'est peut-être plus légal.",
      },
      {
        id: "open-letters",
        title: "Ouvrir chaque lettre",
        answer:
          "Dans les semaines après l'Anmeldung, plusieurs lettres arrivent. Certaines font courir un délai, regardez donc la boîte aux lettres tous les jours ou tous les deux jours.",
        content: `| Lettre | Quoi faire |
| --- | --- |
| Numéro fiscal (Steuer-ID), après 2 à 4 semaines environ | À garder toute la vie. Votre employeur en a besoin. |
| Redevance audiovisuelle (Rundfunkbeitrag) | Répondre. Une seule personne paie par logement. |
| Carte d'assurance maladie | À prendre à chaque visite chez le médecin. |
| Office des étrangers | Envoyer ce qui est demandé avant la date indiquée. |

Notre guide des [lettres et contrats](/guides/letters-contracts-scams) montre comment répondre.`,
      },
      {
        id: "free-help",
        title: "Trouver de l'aide gratuite sur place",
        answer:
          "Le Welcome Center de la ville, Ruppertstraße 11, aide les nouveaux arrivants pour les démarches, le travail, la langue et le logement. Sans rendez-vous.",
        content: `**Horaires :** lundi et vendredi de 9 à 13 h, mardi et jeudi de 9 à 13 h et de 14 à 17 h, mercredi de 10 à 15 h.

**Pour un suivi plus long, aussi gratuit :**

- **à partir de 27 ans :** conseil en migration pour adultes (MBE)
- **moins de 27 ans :** service de migration pour les jeunes (JMD)
- **étudiants :** conseil social, juridique et psychologique du Studierendenwerk

Appelez ou écrivez avant d'y aller, et demandez quelles langues y sont parlées.`,
      },
    ],
    faqs: [
      {
        id: "faq-first-1",
        question: "J'ai une sous-location de deux mois seulement. Dois-je quand même me déclarer ?",
        answer:
          "Si vous vous installez à Munich, oui : dans les 14 jours, puis de nouveau quand vous changez d'adresse. Il existe une exception pour les personnes qui vivent normalement à l'étranger et ne restent qu'un temps. Elles doivent se déclarer après trois mois. Si vous êtes venu étudier ou travailler, ne comptez pas dessus, car le titre de séjour, le numéro fiscal et le compte bancaire dépendent de cette déclaration.",
      },
      {
        id: "faq-first-2",
        question: "Je ne trouve aucun rendez-vous au Bürgerbüro dans les 14 jours. Que faire ?",
        answer:
          "Réservez le premier rendez-vous disponible dans l'un des six bureaux et continuez à guetter les annulations. Gardez une capture d'écran qui montre que vous avez essayé.",
      },
    ],
    resources: [
      {
        id: "res-first-1",
        title: "Welcome Center München",
        description: "Conseil gratuit pour les nouveaux arrivants, sans rendez-vous",
      },
      {
        id: "res-first-2",
        title: "Conseil en migration pour adultes (MBE)",
        description: "Adresses et contacts, à partir de 27 ans",
      },
      {
        id: "res-first-3",
        title: "Service de migration pour les jeunes (JMD)",
        description: "Adresses et contacts, moins de 27 ans",
      },
    ],
    dossier: {
      facts: [
        {
          id: "register",
          value: "Déclarez votre adresse dans les 14 jours après l'emménagement.",
        },
        {
          id: "permit",
          value: "Demandez votre titre de séjour avant l'expiration de votre visa.",
        },
        {
          id: "help",
          value: "Aide gratuite sans rendez-vous : Welcome Center, Ruppertstraße 11.",
        },
      ],
      documents: [
        { id: "passport", label: "Passeport, avec votre visa s'il vous en fallait un" },
        {
          id: "landlord-confirmation",
          label: "Wohnungsgeberbestätigung (attestation du propriétaire)",
          note: "Signée quand vous emménagez.",
        },
        { id: "admission", label: "Lettre d'admission ou contrat de travail" },
        { id: "insurance", label: "Preuve d'assurance maladie" },
        { id: "funds", label: "Preuve de ressources", note: "Par exemple votre compte bloqué." },
        {
          id: "certificates",
          label: "Acte de naissance et diplômes, avec traductions",
          note: "Les originaux. Ils peuvent servir plus tard pour le séjour, un emploi ou un mariage.",
        },
      ],
      action: { title: "Réserver un rendez-vous au Bürgerbüro" },
    },
  },

  "anmeldung-city-registration": {
    title: "Comment faire votre Anmeldung",
    metaTitle: "Comment faire votre Anmeldung à Munich",
    summary:
      "L'Anmeldung déclare votre adresse à la ville. Elle est gratuite et obligatoire, et votre numéro fiscal, votre compte bancaire et votre titre de séjour en dépendent.",
    sections: [],
  },
  "register-address": {
    title: "Déclarer votre adresse (Anmeldung)",
    metaTitle: "Déclarer votre adresse à Munich (Anmeldung)",
    summary:
      "Quand vous devez vous déclarer, comment obtenir un rendez-vous et les deux documents à apporter.",
    sections: [
      {
        id: "when-to-register",
        title: "Vérifier quand vous devez vous déclarer",
        answer:
          "Déclarez-vous dans les 14 jours après l'emménagement. Pas avant, car la ville n'accepte pas de date future.",
        content: `Cela vaut pour une chambre, un logement ou une sous-location. C'est aussi vrai si vous déménagez dans Munich, même à un autre étage du même immeuble.

**Si vous habitez hors de la ville,** déclarez-vous dans votre commune. Garching, par exemple, a [son propre bureau](https://www.garching.de/verwaltung-politik/verwaltung/online-terminbuchung-einwohnermeldeamt).

Vous êtes à l'hôtel, ou ici pour peu de temps ? Voyez les [cas particuliers](/guides/registration-exceptions).`,
        warning: "Une déclaration tardive peut coûter une amende jusqu'à 1 000 euros.",
      },
      {
        id: "the-appointment",
        title: "Réserver un rendez-vous",
        answer:
          "Réservez en ligne sur stadt.muenchen.de. Vous pouvez choisir n'importe lequel des six Bürgerbüros, et aucun ne reçoit sans rendez-vous.",
        content: `Les six bureaux sont Orleansplatz, Leonrodstraße, Scheidplatz, Forstenrieder Allee, Pasing et Ruppertstraße.

Si rien n'est libre dans vos 14 jours, réservez le premier créneau dans n'importe quel bureau. Gardez une capture d'écran qui montre que vous avez essayé à temps, et regardez plus tard si des créneaux ont été annulés. D'après notre expérience, octobre et avril sont les mois les plus difficiles.`,
        subsections: [
          {
            id: "online-option",
            title: "Se déclarer en ligne à la place",
            content: `C'est possible si vous **déménagez à l'intérieur de l'Allemagne** et avez une carte d'identité allemande ou une carte eID pour citoyens de l'UE avec la fonction en ligne activée. C'est gratuit sur [wohnsitzanmeldung.gov.de](https://wohnsitzanmeldung.gov.de).

Si vous arrivez de l'étranger avec un passeport, allez-y en personne.`,
          },
        ],
      },
      {
        id: "what-you-need",
        title: "Apporter ces documents",
        answer:
          "Apportez le passeport ou la pièce d'identité de chaque personne en original, et l'attestation d'emménagement du propriétaire. Votre contrat de location ne la remplace pas.",
        content: `**Wohnungsgeberbestätigung.** La personne qui vous donne le logement doit la signer dans les deux semaines après l'emménagement. Utilisez le [formulaire de la ville](https://stadt.muenchen.de/dms/Home/Stadtverwaltung/Kreisverwaltungsreferat/fachspezifisch/HA-II/Buergerbuero/Dokumente/Wohnungsgeberbestaetigung_Internet). Si personne ne signe, [déclarez-vous quand même](/guides/registration-exceptions).

**Le formulaire de déclaration (Meldeschein)** est facultatif, mais le remplir chez vous fait gagner du temps.

Une famille qui emménage ensemble peut utiliser un seul formulaire, et une personne peut y aller pour tous. Les colocataires y vont chacun pour soi. Quelqu'un d'autre peut y aller pour vous avec une procuration signée (Vollmacht), sa pièce d'identité et la vôtre en original.`,
      },
      {
        id: "what-is-anmeldung",
        title: "Aller au rendez-vous",
        answer:
          "L'agent saisit vos données et vous donne l'attestation d'enregistrement (Anmeldebestätigung) sur place. Vérifiez votre nom et votre adresse avant de partir.",
        content: `Une lettre fausse dans votre nom peut vous suivre dans le numéro fiscal, le compte bancaire et le titre de séjour. Faites-la corriger tout de suite.

Les formulaires sont en allemand. D'après notre expérience, le personnel aide même si votre allemand est limité, et vous pouvez venir accompagné.

**Ensuite :** votre [numéro fiscal](/guides/registration-documents-and-tax-id) arrive par courrier, et vous pouvez [demander votre titre de séjour](/guides/student-permit-first-application).`,
      },
    ],
    resources: [
      {
        id: "res-anmeldung-1",
        title: "Réserver un rendez-vous au Bürgerbüro",
        description: "Les six bureaux dans un seul calendrier",
      },
      {
        id: "res-anmeldung-2",
        title: "Formulaire Wohnungsgeberbestätigung",
        description: "À faire signer par votre propriétaire",
      },
      {
        id: "res-register-garching",
        title: "Se déclarer à Garching",
        description: "Rendez-vous au bureau de la commune, en allemand",
      },
    ],
    dossier: {
      facts: [
        { id: "deadline", value: "Dans les 14 jours après l'emménagement, pas avant." },
        { id: "cost", value: "Gratuit. Changer l'adresse sur la carte grise coûte 12,60 euros." },
        {
          id: "where",
          value: "Dans l'un des six Bürgerbüros de Munich, sur rendez-vous uniquement.",
        },
      ],
      documents: [
        {
          id: "valid-id",
          label: "Passeport ou carte d'identité valide",
          note: "Pour chaque personne déclarée, enfants compris.",
        },
        {
          id: "wohnungsgeberbestaetigung",
          label: "Wohnungsgeberbestätigung (attestation du propriétaire)",
          note: "Signée. Si elle manque, apportez la déclaration de la ville.",
        },
        {
          id: "registration-form",
          label: "Formulaire de déclaration (Meldeschein)",
          note: "Fait gagner du temps si vous le remplissez chez vous.",
        },
        {
          id: "power-of-attorney",
          label: "Procuration (Vollmacht)",
          note: "Seulement si quelqu'un y va pour vous.",
        },
        {
          id: "vehicle-papers",
          label: "Carte grise (Zulassungsbescheinigung Teil I)",
          note: "Seulement si vous avez une voiture et gardez votre plaque.",
        },
      ],
      action: { title: "Réserver un rendez-vous au Bürgerbüro" },
    },
  },
  "registration-exceptions": {
    title: "Régler un problème d'Anmeldung",
    metaTitle: "Régler un problème d'Anmeldung à Munich",
    summary:
      "Que faire si le propriétaire ne signe pas, si votre logement est temporaire ou si quelqu'un vous propose une adresse contre de l'argent.",
    sections: [
      {
        id: "landlord-refuses",
        title: "Si le propriétaire ne signe pas",
        answer:
          "Déclarez-vous quand même. Apportez la déclaration de la ville sur l'attestation manquante, puis remettez l'attestation signée dans les deux semaines.",
        content: `La loi oblige le propriétaire à vous donner l'attestation. Le propriétaire, la gérance ou le locataire principal qui vous loue la chambre peut la signer.

1. Demandez-la par écrit et gardez les messages.
2. Remplissez la [déclaration de la ville](https://stadt.muenchen.de/dam/jcr%3A5ea6de2a-7d01-4b34-8902-63b853914c17/Erklaerung_fehlende_WGB.pdf) (Erklärung zur fehlenden Wohnungsgeberbestätigung) et apportez-la au rendez-vous.
3. Envoyez l'attestation signée dans les deux semaines, par le [formulaire de contact](https://service.muenchen.de/intelliform/forms/01/02/02/buergerbuero_kontakt/index) ou par courrier.
4. Si le propriétaire refuse toujours, prévenez le bureau. Un propriétaire qui ne signe pas risque jusqu'à 1 000 euros d'amende.`,
        warning:
          "Ne laissez pas passer les deux semaines sans rien dire. Si vous n'envoyez rien et ne donnez pas de nouvelles, la ville peut ouvrir une procédure contre vous.",
      },
      {
        id: "temporary-housing",
        title: "Si votre logement est temporaire",
        answer:
          "Une sous-location compte comme un emménagement, même pour quelques mois. Un hôtel ou une auberge, pas au début.",
        content: `| Votre situation | Déclarez-vous |
| --- | --- |
| Vous êtes venu étudier ou travailler et louez une chambre, un logement ou une sous-location | Dans les 14 jours |
| Vous êtes à l'hôtel ou en auberge et n'êtes déclaré nulle part en Allemagne | Dès que le séjour dépasse trois mois |
| Vous êtes déclaré ailleurs en Allemagne et utilisez un deuxième logement ici | Dès que vous l'utilisez plus de six mois |
| Vous vivez normalement à l'étranger et n'êtes ici que pour un temps | Après trois mois |

Si on vous dit que vous ne pouvez pas vous déclarer, prenez-le au sérieux. Vous y vivriez sans numéro fiscal et ne pourriez pas demander votre titre de séjour.`,
      },
      {
        id: "real-address",
        title: "Vous déclarer seulement là où vous vivez",
        answer:
          "N'achetez pas d'adresse et n'empruntez pas celle d'un ami. Déclarez-vous là où vous vivez vraiment.",
        content: `Sur internet, des gens vendent des déclarations à des nouveaux arrivants sans logement. Votre titre, votre numéro fiscal et les lettres de la banque iraient alors à une adresse où vous n'habitez pas.

Si vous n'avez encore rien, une sous-location avec Anmeldung vaut mieux qu'une chambre moins chère sans. Notre guide pour [trouver une chambre](/guides/find-a-room) montre où chercher.`,
        warning:
          "Proposer ou fournir une fausse adresse peut coûter jusqu'à 50 000 euros d'amende.",
      },
    ],
    resources: [
      {
        id: "res-exceptions-form",
        title: "Déclaration pour attestation manquante",
        description: "Le formulaire de la ville, en allemand",
      },
      {
        id: "res-anmeldung-2",
        title: "Formulaire Wohnungsgeberbestätigung",
        description: "À faire signer par votre propriétaire",
      },
      {
        id: "res-exceptions-contact",
        title: "Formulaire de contact du Bürgerbüro",
        description: "Envoyer l'attestation plus tard ou signaler un refus",
      },
    ],
    dossier: {
      facts: [
        {
          id: "missing-paper",
          value: "Remettez l'attestation manquante dans les deux semaines après l'Anmeldung.",
        },
        {
          id: "temporary-home",
          value:
            "Une sous-location compte comme un emménagement. Un hôtel seulement après trois mois.",
        },
        {
          id: "contact",
          value: "En ligne par le formulaire de contact du Bürgerbüro, ou par courrier.",
        },
      ],
      documents: [
        { id: "valid-id", label: "Passeport ou carte d'identité valide", note: "En original." },
        {
          id: "missing-declaration",
          label: "Déclaration sur l'attestation manquante",
          note: "Remplie et signée par vous.",
        },
        {
          id: "landlord-messages",
          label: "Vos messages au propriétaire",
          note: "Ils montrent que vous avez demandé.",
        },
      ],
      action: { title: "Ouvrir la déclaration de la ville" },
    },
  },
  "registration-documents-and-tax-id": {
    title: "Obtenir vos certificats et votre numéro fiscal",
    metaTitle: "Meldebescheinigung et numéro fiscal à Munich",
    summary:
      "Quel papier vous recevez au rendez-vous, lequel vous commandez plus tard et que faire si le numéro fiscal n'arrive pas.",
    sections: [
      {
        id: "which-document",
        title: "Savoir quel papier vous avez",
        answer:
          "Vous repartez du rendez-vous avec l'Anmeldebestätigung. D'après notre expérience, elle suffit à la plupart des banques et des employeurs.",
        content: `| Papier | Ce qu'il montre | Comment l'obtenir |
| --- | --- | --- |
| Anmeldebestätigung | Que vous vous êtes déclaré | Au rendez-vous, gratuit |
| Meldebescheinigung | Votre adresse actuelle, pour les administrations qui la demandent | À commander à la ville |
| Lettre avec le numéro fiscal | Le numéro pour l'employeur et la banque | Arrive seule, par courrier |`,
      },
      {
        id: "meldebescheinigung",
        title: "Commander une Meldebescheinigung",
        answer:
          "Sur papier, elle coûte 5 euros. En ligne, elle est gratuite, mais seulement avec une pièce d'identité dont la fonction en ligne est activée.",
        content: `Pour la [version en ligne](https://stadt.muenchen.de/service/info/burgerburo-ruppertstrasse/1063580/), vous devez être déclaré à Munich et avoir l'une de ces cartes :

- une carte d'identité allemande
- un titre de séjour électronique (eAT)
- une carte eID pour citoyens de l'UE

Si vous n'avez encore qu'un passeport et un visa, commandez-la sur papier.`,
      },
      {
        id: "after-registration",
        title: "Attendre votre numéro fiscal",
        answer:
          "Après votre première déclaration en Allemagne, le numéro fiscal arrive par courrier en deux à quatre semaines environ. Il reste le même toute votre vie.",
        content: `- **Mettez votre nom complet sur la boîte aux lettres.** Sinon, la lettre repart.
- **Prévenez votre employeur** si vous commencez avant de le recevoir. Il en a besoin pour la première paie.
- **S'il n'est pas là après trois mois,** demandez au service fiscal fédéral (BZSt) de [le renvoyer](https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html). Il ne l'envoie que par courrier, pas par téléphone ni par e-mail.

Une lettre sur la [redevance audiovisuelle](/guides/letters-contracts-scams) arrivera aussi. Elle est vraie, répondez-y.

Au prochain déménagement, déclarez la nouvelle adresse dans les 14 jours. Vous ne faites une Abmeldung que si vous quittez l'Allemagne.`,
      },
    ],
    resources: [
      {
        id: "res-documents-melde",
        title: "Meldebescheinigung (ville de Munich)",
        description: "À commander en ligne ou sur papier, en allemand",
      },
      {
        id: "res-documents-taxid",
        title: "Redemander le numéro fiscal (BZSt)",
        description: "La demande officielle, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "tax-id",
          value: "Environ deux à quatre semaines par courrier après la première Anmeldung.",
        },
        { id: "tax-id-missing", value: "Rien après trois mois ? Demandez au BZSt de le renvoyer." },
        {
          id: "certificate",
          value: "Une Meldebescheinigung coûte 5 euros sur papier et rien en ligne.",
        },
      ],
      action: { title: "Commander une Meldebescheinigung" },
    },
  },

  "residence-permit-students": {
    title: "Obtenir votre titre de séjour étudiant",
    metaTitle: "Obtenir votre titre de séjour étudiant à Munich",
    summary:
      "Sans nationalité de l'UE, il vous faut un titre de séjour pour étudier ici. Faites la demande avant l'expiration du visa ou du titre, et renseignez-vous avant de voyager pendant l'attente.",
    sections: [],
  },
  "student-permit-first-application": {
    title: "Demander votre premier titre de séjour étudiant",
    metaTitle: "Demander votre premier titre de séjour étudiant à Munich",
    summary:
      "Qui a besoin d'un titre, quel office s'occupe de votre adresse, quels documents rassembler et comment se passe la demande en ligne.",
    sections: [
      {
        id: "do-you-need-one",
        title: "Vérifier s'il vous faut un titre",
        answer:
          "Les citoyens de l'UE n'en ont pas besoin. Tous les autres si, y compris les citoyens du Maroc, de l'Algérie et de la Tunisie.",
        content: `| Vous êtes arrivé | Faites la demande |
| --- | --- |
| Avec un visa national (D) | Avant l'expiration du visa |
| Sans visa, par exemple des États-Unis, du Royaume-Uni, du Canada ou du Japon | Dans les 90 jours après l'entrée en Allemagne |

[Déclarez d'abord votre adresse](/guides/register-address).`,
        warning:
          "Si vous faites la demande après l'expiration du visa, vous perdez le droit automatique de rester jusqu'à la décision.",
      },
      {
        id: "which-office",
        title: "Trouver l'office de votre adresse",
        answer: "C'est votre adresse déclarée qui compte, pas le lieu de vos études.",
        content: `| Vous êtes déclaré à | Votre office |
| --- | --- |
| La ville de Munich | Servicestelle für Zuwanderung und Einbürgerung |
| Garching, Unterföhring ou une autre commune de l'arrondissement de Munich | [Landratsamt München](https://www.landkreis-muenchen.de/buergerservice/dienstleistung/aufenthaltstitel-fuer-nicht-eu-buerger/) |
| Un autre arrondissement, par exemple Freising | Le Landratsamt de cet arrondissement |

Beaucoup de gens les appellent tous Ausländerbehörde. Le Bürgerbüro est un autre bureau.

Le formulaire, le délai et les frais ci-dessous sont ceux de la ville. Le Landratsamt München a son propre portail en ligne.`,
      },
      {
        id: "documents-needed",
        title: "Rassembler vos documents",
        answer:
          "Ayez tous les documents de la liste en PDF avant de commencer. Selon l'office, les documents manquants sont l'une des principales causes de retard.",
        content: `**L'assurance maladie** doit être valable au moins un an. La carte d'une caisse publique suffit. Une assurance voyage ne suffit pas.

**La photo** est prise par un studio ou une droguerie certifiés, qui l'envoient à l'office en numérique. Vous pouvez aussi utiliser la borne payante à la Servicestelle.`,
        subsections: [
          {
            id: "proof-of-funds",
            title: "Compte bloqué et autres preuves de ressources",
            content: `Vous devez prouver ${f.monthlyFunds} euros par mois. Pour une première demande, une seule de ces preuves suffit :

- un compte bloqué (Sperrkonto) avec au moins ${f.blockedAccount} euros. Le montant est le même en 2026 et 2027.
- une attestation de bourse
- un engagement de prise en charge par un garant (Verpflichtungserklärung)
- une déclaration notariée de vos parents, avec leurs revenus des trois derniers mois`,
          },
        ],
      },
      {
        id: "application-process",
        title: "Faire la demande en ligne",
        answer:
          "Remplissez le formulaire en ligne de la ville et déposez vos documents. L'office les vérifie, puis vous écrit avec un rendez-vous.",
        content: `1. Ouvrez le [formulaire en ligne](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index) et déposez vos documents, si possible en PDF.
2. Enregistrez la page de confirmation en PDF. Elle montre que vous avez fait la demande à temps.
3. Répondez si l'office demande d'autres documents.
4. Allez au rendez-vous. D'après notre expérience, il est utile d'apporter les originaux.
5. Attendez votre carte (eAT). Il faut environ quatre à huit semaines après le rendez-vous.
6. Vérifiez votre nom, les dates et la feuille annexe (Zusatzblatt) avec vos règles de travail.

**Durée :** la ville parle de 10 mois au maximum en tout. La TUM dit à ses étudiants de compter environ un an.

**Coût :** ${f.permitFirst} euros. C'est gratuit si votre bourse vient de fonds publics allemands, d'une fondation allemande ou d'un programme de l'UE.

Ne prévoyez pas de voyage avec la seule confirmation. Lisez [comment voyager pendant l'attente](/guides/permit-pending-travel).`,
      },
    ],
    faqs: [
      {
        id: "faq-permit-1",
        question: "Quel prestataire choisir pour le compte bloqué ?",
        answer:
          "Comparez les frais et le temps d'ouverture. Fintiba et Expatrio sont des prestataires que beaucoup d'étudiants utilisent. Nous n'en recommandons aucun, et personne ne nous paie pour cela. Avant de virer l'argent, vérifiez que le prestataire figure sur la liste de la représentation allemande qui traite votre visa.",
      },
    ],
    resources: [
      {
        id: "res-permit-1",
        title: "Titre de séjour pour études (Munich)",
        description: "Conditions, documents et formulaire en ligne",
      },
      {
        id: "res-permit-county",
        title: "Titres de séjour dans l'arrondissement de Munich",
        description: "Pour Garching, Unterföhring et les autres communes, en allemand",
      },
      {
        id: "res-permit-3",
        title: "TUM pour les étudiants internationaux",
        description: "Conseils visa et séjour pour les étudiants de la TUM",
      },
    ],
    dossier: {
      facts: [
        {
          id: "apply-before-expiry",
          value: "Faites la demande avant l'expiration du visa. Votre séjour reste alors légal.",
        },
        {
          id: "online-application",
          value: "En ligne, sans rendez-vous. Déclarez d'abord votre adresse.",
        },
        {
          id: "fees",
          value: `${f.permitFirst} euros pour un premier titre dans la ville de Munich.`,
        },
        {
          id: "blocked-account",
          value: `Un compte bloqué doit contenir au moins ${f.blockedAccount} euros.`,
        },
        { id: "processing-time", value: "Jusqu'à 10 mois, parfois plus." },
      ],
      documents: [
        { id: "application-form", label: "Formulaire de demande rempli" },
        { id: "passport", label: "Passeport valide" },
        {
          id: "biometric-photo",
          label: "Photo biométrique, envoyée en numérique",
          note: "D'un studio certifié, d'une droguerie ou de la borne à l'office.",
        },
        { id: "admission", label: "Lettre d'admission ou certificat de scolarité" },
        {
          id: "health-insurance",
          label: "Preuve d'assurance maladie",
          note: "Valable au moins un an. Pas une assurance voyage.",
        },
        {
          id: "proof-of-funds",
          label: "Preuve de ressources",
          note: "Compte bloqué, bourse, garant ou parents.",
        },
        {
          id: "entry-visa",
          label: "Votre visa d'entrée",
          note: "Seulement s'il vous en fallait un.",
        },
      ],
      action: { title: "Faire la demande en ligne" },
    },
  },
  "student-permit-renewal": {
    title: "Renouveler votre titre de séjour étudiant",
    metaTitle: "Renouveler votre titre de séjour étudiant à Munich",
    summary:
      "Quand demander la prolongation, quels documents s'ajoutent par rapport à la première fois et ce qui vous protège jusqu'à la décision.",
    sections: [
      {
        id: "renewing-permit",
        title: "Faire la demande à temps",
        answer:
          "Faites la demande en ligne avant l'expiration du titre, avec le même formulaire que la première fois. La TUM conseille à ses étudiants de le faire un an à l'avance.",
        content: `1. Regardez la date sur votre carte et celle de votre passeport. Si le passeport expire bientôt, renouvelez-le d'abord.
2. Déposez vos documents avec le [formulaire en ligne](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index).
3. Enregistrez la page de confirmation en PDF.

La ville dit que cela peut prendre jusqu'à 10 mois. La prolongation coûte ${f.permitExtension} euros, ou ${f.permitShortExtension} euros si elle est de trois mois au maximum.

Si vous avez quitté la ville de Munich, [un autre office](/guides/student-permit-first-application) est peut-être compétent.`,
        warning:
          "Si vous faites la demande ne serait-ce qu'un jour après l'expiration, vos anciens droits ne continuent pas automatiquement. Contactez l'office tout de suite.",
      },
      {
        id: "renewal-papers",
        title: "Déposer les documents à jour",
        answer:
          "L'office veut voir que vous êtes inscrit et assuré, que vous pouvez payer votre vie ici et que vos études avancent.",
        content: `- certificat de scolarité du semestre en cours
- preuve de ressources et assurance maladie
- relevé de notes, à partir du 4e semestre
- une lettre de votre université sur votre avancement, si vous dépassez la durée normale des études (Regelstudienzeit)

Vos examens se passent mal, ou vous voulez changer de matière ? Lisez [ce guide](/guides/change-or-leave-studies) avant de faire la demande.`,
      },
      {
        id: "while-you-wait",
        title: "Savoir ce qui vaut pendant l'attente",
        answer:
          "Si vous avez fait la demande à temps, votre ancien titre et ses règles de travail restent valables en Allemagne jusqu'à la décision.",
        content: `Montrez la confirmation avec votre ancien titre si votre employeur, votre banque ou une administration le demande. Si cela ne suffit pas, ou si vous voulez quitter l'Allemagne, lisez [voyages et preuves pendant l'attente](/guides/permit-pending-travel).

Vos ${f.workDays} jours de travail se comptent par année civile. Un nouveau titre ne les remet pas à zéro.`,
      },
    ],
    faqs: [
      {
        id: "faq-permit-4",
        question: "Mon titre expire bientôt et l'office n'a pas répondu. Que puis-je faire ?",
        answer:
          "Vérifiez que vous avez la confirmation de votre demande en ligne, car elle montre que vous l'avez faite à temps. Pas besoin de refaire la demande. Si quelque chose d'urgent en dépend, comme un voyage impossible à déplacer ou un emploi que vous perdriez, la ville a un service d'urgence pour les étudiants. Il faut un rendez-vous et une preuve de l'urgence.",
      },
    ],
    resources: [
      {
        id: "res-permit-1",
        title: "Titre de séjour pour études (Munich)",
        description: "Conditions, documents et formulaire en ligne",
      },
      {
        id: "res-permit-county",
        title: "Titres de séjour dans l'arrondissement de Munich",
        description: "Pour Garching, Unterföhring et les autres communes, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "apply-before-expiry",
          value: "Faites la demande avant l'expiration du titre, de préférence un an à l'avance.",
        },
        {
          id: "fees",
          value: `${f.permitExtension} euros, ou ${f.permitShortExtension} euros pour trois mois au maximum.`,
        },
        { id: "processing-time", value: "Jusqu'à 10 mois, parfois plus." },
      ],
      documents: [
        { id: "application-form", label: "Formulaire de demande rempli" },
        { id: "passport", label: "Passeport valide" },
        {
          id: "biometric-photo",
          label: "Photo biométrique, envoyée en numérique",
          note: "D'un studio certifié, d'une droguerie ou de la borne à l'office.",
        },
        { id: "enrolment", label: "Certificat de scolarité" },
        { id: "health-insurance", label: "Preuve d'assurance maladie" },
        { id: "proof-of-funds", label: "Preuve de ressources" },
        { id: "transcripts", label: "Relevé de notes", note: "À partir du 4e semestre." },
        {
          id: "progress-letter",
          label: "Lettre sur votre avancement",
          note: "Si vous dépassez la durée normale des études.",
        },
      ],
      action: { title: "Faire la demande en ligne" },
    },
  },
  "permit-pending-travel": {
    title: "Voyager et prouver votre statut pendant l'attente",
    metaTitle: "Voyager quand votre titre de séjour allemand est en cours",
    summary:
      "Votre titre a expiré et le nouveau n'est pas encore là. Voici quel papier permet de voyager, lequel ne suffit pas et où aller en cas d'urgence.",
    sections: [
      {
        id: "travel-while-waiting",
        title: "Vérifier avant de réserver",
        answer:
          "Ne voyagez pas avec la seule confirmation en ligne. Si votre visa ou titre a expiré, il vous faut une Fiktionsbescheinigung pour revenir.",
        content: `Une **Fiktionsbescheinigung** est un document officiel qui dit que votre séjour est légal jusqu'à la décision. Le plus sûr est de voyager tant que votre carte ou visa est encore valable.

Emportez tous vos papiers, même dans l'espace Schengen.`,
        warning:
          "Si vous partez avec la seule confirmation en ligne, on peut vous refuser à la frontière. Il vous faudra peut-être un nouveau visa pour revenir.",
      },
      {
        id: "which-proof",
        title: "Voir ce que votre papier permet",
        answer:
          "La confirmation en ligne sert auprès des administrations et des employeurs en Allemagne. Ce n'est pas un document de voyage.",
        content: `| Vous avez | En Allemagne | Retour de l'étranger |
| --- | --- | --- |
| Un visa ou un titre encore valable | Valable comme avant | Oui, jusqu'à son expiration |
| Un visa ou un titre expiré et seulement la confirmation en ligne | Montre que vous avez fait la demande à temps | Non |
| Une Fiktionsbescheinigung selon le § 81, al. 4, car vous avez fait la demande avant l'expiration | Vos anciens droits continuent | Oui, avec le passeport et l'ancien titre |
| Une Fiktionsbescheinigung selon le § 81, al. 3, car vous êtes venu sans visa | Votre séjour est autorisé | Non |

Le papier indique laquelle des deux vous avez. Certains pays ont leurs propres règles, demandez donc aussi à leur ambassade.`,
      },
      {
        id: "get-fiktionsbescheinigung",
        title: "Demander une Fiktionsbescheinigung",
        answer:
          "Demandez-la à l'office qui a votre dossier, bien avant le voyage. La loi l'oblige à vous donner ce papier.",
        content: `1. Écrivez à l'office ou appelez. Dans la ville de Munich, c'est le +49 89 233-96010.
2. Donnez votre nom, votre date de naissance, la date de votre demande en ligne et vos dates de voyage.
3. À la réception, vérifiez votre nom et que le § 81, al. 4 est coché.
4. Lisez la ligne sur le travail. Votre droit de travailler doit y figurer.

Si vous habitez dans l'arrondissement de Munich, demandez au Landratsamt. Il facture 13 euros.`,
      },
      {
        id: "urgent-travel",
        title: "Utiliser le service d'urgence",
        answer:
          "La ville a un service pour les étudiants avec une urgence prouvée. Il faut un rendez-vous, et la réservation est gratuite.",
        content: `Il est prévu pour les voyages urgents et pour les cas où vous perdriez votre emploi ou vos aides. Un nouvel emploi n'est pas une urgence.

Apportez votre passeport, l'ancien titre, la confirmation de la demande et une preuve de l'urgence, par exemple un billet et une lettre médicale. L'office est au Ruppertstraße 19, entrée C.

Les conditions changent, lisez donc la [page de la ville](https://stadt.muenchen.de/service/info/hilfe-bei-fehlendem-aufenthaltstitel-notfaelle-student-in-hochschulabsolvent-in-oder-selbststaendig/10339027/) avant de réserver.`,
        warning:
          "Ne payez personne pour un rendez-vous. La ville ne fait rien payer pour la réservation.",
      },
    ],
    resources: [
      {
        id: "res-travel-faq",
        title: "Questions sur le séjour (ville de Munich)",
        description: "Voyages, délais et preuves, en allemand",
      },
      {
        id: "res-travel-emergency",
        title: "Service d'urgence pour étudiants (ville de Munich)",
        description: "Qui peut venir, quoi apporter, comment réserver, en allemand",
      },
      {
        id: "res-travel-law",
        title: "§ 81 AufenthG",
        description: "La loi sur la demande et la Fiktionsbescheinigung, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "no-travel-on-pdf",
          value: "La confirmation en ligne n'est pas un document de voyage.",
        },
        {
          id: "who-to-call",
          value: "Ville de Munich : +49 89 233-96010. Dans l'arrondissement, le Landratsamt.",
        },
      ],
      documents: [
        { id: "passport", label: "Passeport" },
        { id: "old-permit", label: "Votre ancien titre ou visa", note: "Même expiré." },
        {
          id: "fiction-certificate",
          label: "Fiktionsbescheinigung selon le § 81, al. 4",
          note: "Si votre visa ou titre a expiré.",
        },
        { id: "application-confirmation", label: "Confirmation de votre demande en ligne" },
        { id: "enrolment", label: "Certificat de scolarité", note: "Montre que vous étudiez ici." },
      ],
    },
  },
  "student-visa-and-next-steps": {
    title: "Comprendre votre titre et préparer la suite",
    metaTitle: "Titre de séjour étudiant en Allemagne : types, durée et suite",
    summary:
      "Quel titre correspond à votre étape, combien de temps il dure et pourquoi préparer tôt celui d'après le diplôme.",
    sections: [
      {
        id: "permit-types",
        title: "Trouver le bon titre pour vous",
        answer:
          "La plupart des étudiants ont besoin du titre pour études (§ 16b). D'autres étapes ont leur propre titre.",
        content: `| Votre situation | Titre |
| --- | --- |
| Admis dans un cursus à temps plein | Études, § 16b |
| Accepté dans un Studienkolleg ou un cours de langue exigé par votre admission | Aussi § 16b |
| Encore à la recherche d'une place d'études | Candidats aux études, § 17. Neuf mois au maximum. |
| Diplôme obtenu | [Recherche d'emploi ou travail](/guides/stay-after-graduation) |`,
      },
      {
        id: "permit-length",
        title: "Vérifier combien de temps il dure",
        answer:
          "À Munich, le titre étudiant est en général donné pour trois ans. C'est la date sur votre carte qui compte.",
        content: `La loi parle de deux ans en règle générale et d'un an au minimum. Si vos études finissent plus tôt, le titre est plus court.

Le titre est lié à vos études. Si vous voulez [en changer ou les arrêter](/guides/change-or-leave-studies), parlez d'abord à l'office.`,
      },
      {
        id: "after-your-degree",
        title: "Préparer le changement après le diplôme",
        answer:
          "Votre titre étudiant ne devient pas tout seul un titre de travail. Demandez le suivant avant qu'il expire.",
        content: `Le bon titre dépend de ce que vous avez à la fin : un emploi lié à votre diplôme, une offre ou encore rien. Pour ce dernier cas, il existe un titre de recherche d'emploi.

Notre guide pour [rester après le diplôme](/guides/stay-after-graduation) les compare et vous dit quand faire la demande.`,
      },
    ],
    resources: [
      {
        id: "res-visa-law",
        title: "§ 16b AufenthG",
        description: "La loi sur le titre étudiant, en allemand",
      },
      {
        id: "res-visa-jobsearch",
        title: "Titre de recherche d'emploi (Munich)",
        description: "Pour la période après le diplôme, en anglais",
      },
    ],
    dossier: {
      facts: [
        {
          id: "permit-length",
          value: "En général trois ans à Munich, un an au minimum selon la loi.",
        },
        {
          id: "no-automatic-switch",
          value: "Il ne devient pas un titre de travail avec le diplôme.",
        },
      ],
    },
  },

  "change-or-leave-studies": {
    title: "Changer ou arrêter vos études sans perdre votre titre de séjour",
    summary:
      "Votre titre de séjour dépend de vos études. Si vous voulez changer, ou si vos examens se passent mal, parlez à l'office des étrangers avant que quoi que ce soit ne soit définitif.",
    sections: [
      {
        id: "check-your-permit",
        title: "Vérifier à quoi votre titre est lié",
        answer:
          "Regardez la feuille annexe (Zusatzblatt) remise avec votre carte. Elle peut lier votre titre à un cursus ou à une université.",
        content: `- **S'il est lié à votre inscription,** demandez un nouveau titre avant d'être officiellement désinscrit. C'est ce que la TUM dit à ses étudiants.
- **S'il ne l'est pas,** vous devez quand même informer l'office des étrangers. Il décide alors de garder, modifier ou retirer votre titre.

Les citoyens de l'UE n'ont pas besoin de titre. Seules les parties sur l'assurance, le logement et le BAföG les concernent.`,
      },
      {
        id: "change-course",
        title: "Changer de matière ou d'université",
        answer:
          "Un changement est en général possible une fois avant le début du 4e semestre. Ensuite, seulement dans des cas exceptionnels. L'office des étrangers doit être d'accord.",
        content: `| Quand | Ce qui est possible |
| --- | --- |
| Nouvelle spécialité dans la même matière | Pas d'accord particulier nécessaire |
| Avant le 4e semestre | Un changement est en général possible |
| À partir du 4e semestre | Seulement avec de bonnes raisons, et si vous pouvez finir en 10 ans au total |

1. Obtenez la lettre d'admission pour les nouvelles études.
2. Envoyez-la à l'office avec votre relevé de notes. À partir du 4e semestre, ajoutez vos raisons, votre plan d'études et une lettre sur les crédits reconnus.
3. À partir du 4e semestre, attendez l'accord avant de vous inscrire.
4. Signalez le changement au plus tard 14 jours après la nouvelle inscription.

Cela coûte 50 euros, ou jusqu'à 93 euros avec une prolongation. Si vous changez de ville, déclarez-y d'abord votre adresse. C'est alors l'office de cette ville qui s'occupe de vous.`,
      },
      {
        id: "about-to-fail",
        title: "Agir avant l'échec définitif",
        answer:
          "C'est tant que vous êtes inscrit que vous avez le plus d'options. Demandez conseil dès qu'un examen décide si vous pouvez rester.",
        content: `En Allemagne, le nombre de tentatives par examen est limité. Quand elles sont épuisées, l'échec est définitif (endgültig nicht bestanden) et l'université vous désinscrit.

1. **Demandez au conseil d'études de votre département** quelles tentatives et quels délais il vous reste, et si une maladie peut les prolonger.
2. **Cherchez une autre formation maintenant.** Après un échec définitif, vous ne pouvez en général pas continuer dans la même matière ou une matière très proche. Demandez à la nouvelle université, elle seule peut vous le dire.
3. **Parlez à l'office des étrangers** de vos options avant que la décision n'arrive.
4. **Prenez un conseil juridique** si vous pensez qu'une décision est fausse. Le délai de recours est dans la lettre.`,
      },
      {
        id: "after-exmatriculation",
        title: "Si vous êtes déjà désinscrit",
        answer:
          "Prévenez l'office des étrangers tout de suite. La loi l'exige, car la raison de votre séjour n'existe plus.",
        content: `Réglez ensuite le reste dans la même semaine :

- **Assurance maladie :** appelez votre caisse. Le tarif étudiant dépend de l'inscription.
- **Emploi :** prévenez votre employeur. Un contrat de Werkstudent n'est possible qu'avec une inscription.
- **BAföG :** signalez-le tout de suite, sinon vous devrez rembourser.
- **Résidence étudiante :** demandez combien de temps vous pouvez rester. Selon la TUM, les anciens étudiants ont en général trois mois après le prochain contrôle d'inscription en mai ou novembre.
- **Documents :** téléchargez votre certificat de désinscription et vos relevés tant que votre compte marche encore.`,
        warning:
          "Ne pas prévenir l'office peut avoir des conséquences pour votre titre et peut même être une infraction pénale, selon la ville.",
      },
      {
        id: "other-permits",
        title: "Passer à une formation ou à un emploi",
        answer:
          "Sans diplôme, vous ne pouvez pas passer à n'importe quel titre, mais certaines voies sont ouvertes. L'office décide au cas par cas.",
        content: `La ville cite ces voies :

- **Une formation professionnelle (Ausbildung)** dans un métier en pénurie, à l'école ou en entreprise. Les soins et beaucoup de métiers manuels en sont des exemples.
- **Un titre auquel vous avez droit,** par exemple dans certains cas familiaux, ou une carte bleue européenne si vous avez déjà un diplôme reconnu et un emploi qui correspond.

Si votre projet n'est pas dans la liste, demandez quand même. Faites-le avant de signer un contrat ou d'abandonner votre place.

Si vous avez obtenu votre diplôme, d'autres règles s'appliquent. Voir [rester après le diplôme](/guides/stay-after-graduation).`,
      },
      {
        id: "get-advice",
        title: "Prendre conseil tôt et gratuitement",
        answer:
          "Vous n'êtes pas la première personne à qui cela arrive. Parlez à quelqu'un de neutre avant de vous convaincre que tout est fini.",
        content: `- **Office des étrangers :** [formulaire de contact](https://service.muenchen.de/intelliform/forms/01/02/02/abhkontakt/index) ou +49 89 233-96010. Demandez un conseil sur vos possibilités de rester.
- **Conseil juridique du Studierendenwerk :** gratuit, seulement par téléphone, +49 151 25734975. Mardi de 10 à 13 h, mercredi et jeudi de 15 à 18 h.
- **Conseil psychologique du Studierendenwerk :** gratuit et confidentiel.
- **Conseil d'études général** de votre université, si vous doutez de la matière et non des études.

En cas de crise psychique, appelez Krisendienste Bayern au 0800 655 3000, gratuit, jour et nuit.`,
      },
    ],
    resources: [
      {
        id: "res-change-1",
        title: "Arrêt des études : ce que dit la ville",
        description: "Votre obligation d'informer et vos options, en allemand",
      },
      {
        id: "res-change-2",
        title: "Échec définitif à la TUM",
        description: "Ce qui se passe ensuite et à qui parler, en allemand",
      },
      {
        id: "res-change-3",
        title: "Conseil juridique gratuit pour étudiants",
        description: "Studierendenwerk, par téléphone",
      },
    ],
    dossier: {
      facts: [
        {
          id: "tell-office",
          value:
            "Signalez un changement dans les 14 jours après la nouvelle inscription, et une désinscription tout de suite.",
        },
        {
          id: "fourth-semester",
          value:
            "Avant le 4e semestre, un changement est en général possible. Ensuite, c'est une exception.",
        },
        { id: "change-fee", value: "Modifier le titre coûte 50 euros." },
        {
          id: "who-to-call",
          value:
            "Office des étrangers : +49 89 233-96010. Conseil juridique gratuit : +49 151 25734975.",
        },
      ],
      documents: [
        { id: "new-admission", label: "Lettre d'admission pour les nouvelles études" },
        { id: "transcript", label: "Relevé de notes actuel" },
        {
          id: "reasons",
          label: "Vos raisons du changement, par écrit",
          note: "À partir du 4e semestre.",
        },
        {
          id: "study-plan",
          label: "Plan pour le reste de vos études",
          note: "À partir du 4e semestre.",
        },
        {
          id: "credits",
          label: "Lettre sur les crédits reconnus",
          note: "À partir du 4e semestre, de la nouvelle université.",
        },
      ],
      action: { title: "Contacter l'office des étrangers" },
    },
  },

  "student-health-insurance": {
    title: "Assurance maladie et médecin pendant les études",
    summary:
      "Sans assurance maladie, pas d'inscription dans une université allemande, et un choix du début est définitif. Voici ce qu'il vous faut, ce que cela coûte et quoi faire si vous êtes malade.",
    updates: [
      {
        id: "care-rate-2027",
        text: "L'assurance dépendance passe de 35,91 à 38,48 euros par mois si vous avez 23 ans ou plus et pas d'enfant. Pour les autres, elle reste à 30,78 euros.",
      },
      {
        id: "pharmacy-2027",
        text: "En pharmacie, vous payez au moins 7,50 et au plus 15 euros par médicament prescrit, au lieu de 5 à 10 euros.",
      },
    ],
    sections: [
      {
        id: "how-it-works",
        title: "Choisir le bon système",
        answer:
          "Si vous avez moins de 30 ans et êtes inscrit, vous êtes normalement dans l'assurance publique, au tarif étudiant. Vous choisissez la caisse, pas le système.",
        content: `- **L'assurance publique (gesetzliche Krankenversicherung)** est gérée par des caisses à but non lucratif, les Krankenkassen, comme TK, AOK, Barmer ou DAK. Elles ne peuvent pas vous refuser à cause de votre âge ou de votre santé.
- **L'assurance privée (private Krankenversicherung)** est un contrat avec une entreprise. Le prix dépend de l'âge et de la santé, et souvent vous payez d'abord le médecin puis demandez le remboursement.`,
        subsections: [
          {
            id: "insured-abroad",
            title: "Si vous êtes assuré dans un autre pays",
            content: `Les étudiants de l'UE peuvent en général rester assurés chez eux et utiliser leur carte européenne d'assurance maladie (EHIC). Quelques autres pays ont un accord qui couvre les étudiants, par exemple la Turquie et la Tunisie.

Si vous êtes assuré ailleurs hors de l'UE, demandez **par écrit** à une caisse allemande si votre couverture compte avant de vous y fier. Une assurance voyage ne compte pas, ni pour l'université ni pour le titre de séjour.

> Cela vaut aussi pour une assurance marocaine. Demandez une réponse écrite à une caisse allemande avant de vous y fier.`,
          },
        ],
      },
      {
        id: "before-you-enrol",
        title: "S'assurer avant de s'inscrire",
        answer:
          "Inscrivez-vous dans une caisse publique et demandez-lui d'informer votre université. Faites-le au moins deux semaines avant le début du semestre.",
        content: `1. Choisissez une caisse publique. La plupart acceptent une inscription en ligne avant votre arrivée.
2. Donnez-lui le nom de votre université. Le numéro de la TUM pour cela est H0001558.
3. La caisse envoie un avis numérique. Vous ne remettez aucun papier.

Il vous faut cet avis même si vous avez une assurance privée ou une assurance dans un autre pays de l'UE. N'importe quelle caisse publique signale alors, gratuitement, que vous êtes exempté.

**Si vous arrivez avant le début du semestre,** il vous faut une assurance voyage du jour de l'arrivée jusqu'au début de votre assurance étudiante.`,
      },
      {
        id: "what-it-costs",
        title: "Savoir ce que cela coûte",
        answer:
          "Comptez environ 140 à 160 euros par mois. Les soins sont presque les mêmes partout, comparez donc le supplément et le service.",
        content: `| Élément | Par mois |
| --- | --- |
| Assurance maladie | 87,38 euros, partout pareil |
| Supplément (Zusatzbeitrag) | Fixé par chaque caisse |
| Assurance dépendance, moins de 23 ans ou avec un enfant | 30,78 euros |
| Assurance dépendance, 23 ans ou plus sans enfant | 38,48 euros dès janvier 2027 |

Vous êtes lié à votre caisse pendant 12 mois. Ensuite vous pouvez changer, et la nouvelle caisse résilie l'ancien contrat pour vous.`,
        warning:
          "Avec deux mois de retard, votre couverture peut se réduire aux urgences pendant que la dette augmente. Appelez votre caisse avant de manquer un paiement.",
      },
      {
        id: "public-or-private",
        title: "Bien réfléchir avant de passer au privé",
        answer:
          "Vous pouvez sortir de l'assurance publique pendant les trois premiers mois. La TUM le déconseille aux étudiants.",
        content: `Une assurance privée peut sembler moins chère à 22 ans. Mais les primes augmentent avec l'âge et la maladie, beaucoup de contrats bon marché excluent des soins importants, et l'office des étrangers n'accepte le privé que si la couverture est suffisante.

Si quelqu'un vous pousse à signer vite, demandez d'abord à une caisse publique ou au Studierendenwerk. Les deux sont gratuits.`,
        subsections: [
          {
            id: "turning-30",
            title: "Si vous avez 30 ans ou plus",
            content: `Le tarif étudiant se termine avec le semestre de vos 30 ans. Ensuite, vous pouvez en général rester comme membre volontaire, ce qui coûte plus cher.

Si vous commencez vos études à 30 ans ou plus, ou faites un doctorat, le tarif étudiant ne s'applique pas. Entrer dans l'assurance publique peut alors être difficile. Demandez donc à une caisse avant de déménager.`,
          },
        ],
        warning: "Vous ne pouvez pas revenir sur cette exemption tant que vous êtes étudiant.",
      },
      {
        id: "seeing-a-doctor",
        title: "Aller chez le médecin",
        answer:
          "Commencez par un généraliste (Hausarzt) et apportez votre carte d'assurance. Avec l'assurance publique, une visite normale ne vous coûte rien.",
        content: `- **Cherchez un généraliste tant que vous allez bien.** Beaucoup de cabinets n'acceptent de nouveaux patients qu'à certaines périodes. Doctolib montre les rendez-vous libres et permet de filtrer par langue.
- **Pour un spécialiste,** le généraliste vous donne une lettre (Überweisung).
- **À la pharmacie (Apotheke),** vous payez 10 pour cent du prix d'un médicament prescrit, dès janvier 2027 au moins 7,50 et au plus 15 euros. Vous ne payez jamais plus que le prix du médicament.
- **Trop malade pour travailler ?** Prévenez votre employeur le premier jour. Après trois jours, il faut un arrêt de travail, et l'employeur peut le demander plus tôt.
- **Trop malade pour un examen ?** Voyez un médecin le jour même et vérifiez votre règlement d'examens. Certaines facultés veulent leur propre formulaire.`,
        subsections: [
          {
            id: "specialist-appointments",
            title: "Si aucun spécialiste n'a de rendez-vous",
            content: `Le service de rendez-vous (Terminservicestelle) vous en trouve un, normalement en quatre semaines. Appelez le 116117 ou utilisez son site. Il faut une Überweisung, sauf pour les ophtalmologues et les gynécologues. Vous ne pouvez pas choisir le cabinet.`,
          },
        ],
      },
      {
        id: "emergencies",
        title: "Savoir qui appeler en urgence",
        answer:
          "Vie en danger : 112. Impossible d'attendre l'ouverture du cabinet : 116117. Crise psychique : 0800 655 3000.",
        content: `| Numéro | Pour |
| --- | --- |
| 112 | Ambulance et pompiers |
| 116117 | Médecins de garde, jour et nuit, en allemand |
| 0800 655 3000 | Krisendienste Bayern : toute crise psychique, gratuit, jour et nuit, avec interprètes |
| 0800 1110111 | TelefonSeelsorge : quelqu'un à qui parler, gratuit et anonyme |
| 030 443 509 821 | MuTeS : une ligne d'écoute musulmane, jour et nuit |`,
        subsections: [
          {
            id: "mental-health",
            title: "Si vous vous sentez déprimé, seul ou dépassé",
            content: `Vous n'avez pas besoin d'être en danger pour appeler. La ligne de crise et TelefonSeelsorge sont aussi là pour la solitude, l'angoisse et le stress des examens.

Demander de l'aide est confidentiel. Votre médecin et les lignes d'écoute ne peuvent rien dire à votre université, à votre famille ou à l'office des étrangers. Le Studierendenwerk offre aussi un conseil psychologique gratuit, sans diagnostic nécessaire.`,
          },
        ],
      },
    ],
    faqs: [
      {
        id: "faq-insurance-2",
        question: "Mon emploi de Werkstudent peut-il remplacer mon assurance étudiante ?",
        answer:
          "Non. Comme Werkstudent, vous ne payez pas de cotisation maladie sur votre salaire, vous continuez donc à payer votre assurance étudiante vous-même. Si vous travaillez régulièrement plus de 20 heures par semaine pendant les cours, vous pouvez être considéré comme salarié normal, et vos cotisations changent. Parlez à votre caisse avant de signer.",
      },
      {
        id: "faq-insurance-4",
        question: "Puis-je parler arabe ou français avec un médecin ?",
        answer:
          "Souvent, oui. Filtrez par langue sur Doctolib ou demandez à votre caisse de vous aider. D'après notre expérience, il est utile de noter vos symptômes, médicaments et allergies en allemand avant la visite. Loubna, notre assistante santé, peut vous aider à préparer cette note.",
      },
    ],
    resources: [
      {
        id: "res-insurance-1",
        title: "Toutes les caisses publiques et leurs suppléments",
        description: "Liste officielle de la fédération des caisses publiques",
      },
      {
        id: "res-insurance-2",
        title: "116117 en anglais",
        description: "Médecins de garde et cabinets où l'on parle anglais",
      },
      {
        id: "res-insurance-3",
        title: "Krisendienste Bayern",
        description: "Aide gratuite en cas de crise, jour et nuit",
      },
      {
        id: "res-insurance-4",
        title: "Conseil et accompagnement (Studierendenwerk)",
        description: "Conseil psychologique, social et juridique gratuit",
      },
    ],
    dossier: {
      facts: [
        {
          id: "notice",
          value:
            "Faites informer votre université par la caisse deux semaines avant le début du semestre.",
        },
        {
          id: "cost",
          value: "Environ 140 à 160 euros par mois, selon la caisse et l'âge.",
        },
        {
          id: "no-way-back",
          value: "Sortir de l'assurance publique est irréversible pendant les études.",
        },
        {
          id: "on-call",
          value: "Vie en danger : 112. Urgent : 116117. Crise psychique : 0800 655 3000.",
        },
      ],
      documents: [
        { id: "passport", label: "Passeport ou carte d'identité" },
        {
          id: "admission",
          label: "Lettre d'admission",
          note: "La caisse a besoin du nom de l'université et du début du semestre.",
        },
        {
          id: "address",
          label: "Votre adresse en Allemagne",
          note: "La carte arrive par courrier. Prévenez la caisse si vous déménagez.",
        },
        {
          id: "travel-insurance",
          label: "Assurance voyage pour les premières semaines",
          note: "Seulement si vous arrivez avant le début de votre assurance étudiante.",
        },
        {
          id: "foreign-cover",
          label: "EHIC ou attestation de droits",
          note: "Seulement si vous restez assuré dans un autre pays.",
        },
      ],
      action: { title: "Comparer les caisses publiques" },
    },
  },

  "student-life-munich": {
    title: "Votre premier semestre",
    metaTitle: "Votre premier semestre à Munich",
    summary:
      "Ce qu'il faut régler autour de la rentrée à la TUM, à la LMU ou à la Hochschule München, de l'inscription et du ticket aux examens et aux personnes qui peuvent aider.",
    sections: [],
  },
  "university-enrollment": {
    title: "Vous inscrire à l'université et payer les frais",
    metaTitle: "S'inscrire à la TUM, LMU ou HM à Munich et payer les frais",
    summary:
      "Les étapes à la TUM et à la LMU, les frais de semestre et leurs délais, et qui paie des frais de scolarité.",
    updates: [
      {
        id: "tum-tuition-2027",
        text: "La TUM augmente les frais de scolarité des étudiants hors UE qui commencent à partir du semestre d'hiver 2027/28. Si vous êtes déjà inscrit, votre tarif reste le même.",
      },
    ],
    sections: [
      {
        id: "enrol-steps",
        title: "Vous inscrire après l'admission",
        answer:
          "Votre lettre d'admission donne les documents et le délai. Commencez par l'avis d'assurance maladie, car il ne dépend pas que de vous.",
        content: `Demandez à votre caisse d'informer l'université. Prévoyez au moins deux semaines avant le début du semestre. Notre guide sur [l'assurance maladie des étudiants](/guides/student-health-insurance) explique laquelle il vous faut.

À la Hochschule München (HM), suivez les étapes de votre lettre d'admission.`,
        subsections: [
          {
            id: "enrol-tum",
            title: "À la TUM",
            content: `1. Acceptez l'offre dans TUMonline et ajoutez les données manquantes.
2. Imprimez la demande, signez-la et déposez-la.
3. Déposez les certificats demandés. Les papiers dans d'autres langues ont besoin d'une traduction assermentée. Pas de CV ni de lettre de motivation cette fois.
4. Payez les frais de semestre, et les frais de scolarité si vous en devez.

Tout doit être là au plus tard cinq semaines après le début des cours. Vous aurez besoin du certificat de scolarité bien avant, pour le titre de séjour et le ticket.`,
          },
          {
            id: "enrol-lmu",
            title: "À la LMU",
            content: `1. Acceptez votre place dans campusLMU et remplissez le formulaire.
2. Imprimez-le, signez-le et déposez-le avec une copie de votre passeport.
3. Ajoutez une preuve d'allemand si votre programme la demande.
4. Payez les frais de semestre dans la semaine qui suit l'e-mail de demande.`,
          },
        ],
      },
      {
        id: "enrollment-and-id",
        title: "Payer les frais de semestre chaque semestre",
        answer: `Les frais de semestre (Semesterbeitrag) sont de ${f.semesterFee} euros à la TUM, à la LMU et à la HM. Vous les payez à l'inscription, puis à chaque réinscription (Rückmeldung).`,
        content: `**Pour le semestre d'été 2027, payez au plus tard le :**

| Université | Délai |
| --- | --- |
| LMU | 8 février 2027 |
| HM | 14 février 2027 |
| TUM | 15 février 2027 |

Copiez la référence de paiement de votre portail, car elle change. Payez quelques jours plus tôt.

**Votre carte d'étudiant** arrive après l'inscription. C'est votre pièce d'identité sur le campus, votre carte de bibliothèque et votre preuve de statut à la Mensa. La TUM l'envoie à l'adresse allemande indiquée dans TUMonline. Validez-la de nouveau après chaque réinscription.`,
        warning:
          "Si vous manquez le délai de réinscription, vous pouvez perdre votre place à l'université.",
      },
      {
        id: "tuition",
        title: "Vérifier si vous payez des frais de scolarité",
        answer:
          "Cela dépend de votre université et de votre nationalité. Les citoyens de l'UE n'en paient pas pour les cursus réguliers.",
        content: `**Pour les étudiants hors UE et EEE, par semestre :**

| Université | Bachelor | Master |
| --- | --- | --- |
| LMU | Aucun | Aucun |
| HM, première inscription dès l'hiver 2026/27 | 500 euros | 700 euros |
| TUM, début dès l'hiver 2024/25 | En général 2 000 ou 3 000 euros | En général 4 000 ou 6 000 euros |
| TUM, début dès l'hiver 2027/28 | 2 300 ou 3 400 euros | 4 600 ou 6 800 euros |

Certains programmes de formation continue coûtent plus partout. Il existe des exceptions, par exemple à la TUM avec un Abitur allemand, ainsi que des exonérations et des bourses. Il faut les demander, et les délais sont courts. Lisez la page des frais de votre programme avant d'accepter votre place.`,
      },
    ],
    resources: [
      {
        id: "res-enrol-tum",
        title: "Inscription à la TUM",
        description: "Toutes les étapes et les documents de votre programme",
      },
      {
        id: "res-enrol-lmu",
        title: "Inscription à la LMU",
        description: "Étapes et documents, en anglais",
      },
      {
        id: "res-enrol-tuition",
        title: "Frais de scolarité à la TUM",
        description: "Tarifs, exceptions et bourses",
      },
      {
        id: "res-enrol-lmu-renew",
        title: "Réinscription à la LMU",
        description: "Délai, montant et référence de paiement",
      },
    ],
    dossier: {
      facts: [
        {
          id: "insurance-notice",
          value:
            "Faites informer votre université par la caisse deux semaines avant le début du semestre.",
        },
        {
          id: "semester-fee",
          value: `${f.semesterFee} euros à la TUM, à la LMU et à la HM, chaque semestre.`,
        },
        {
          id: "tuition",
          value:
            "La TUM et la HM font payer les nouveaux étudiants hors UE. La LMU non, pour les cursus réguliers.",
        },
      ],
      documents: [
        { id: "admission", label: "Lettre d'admission" },
        { id: "passport", label: "Passeport ou carte d'identité" },
        {
          id: "certificates",
          label: "Diplômes et relevés de notes",
          note: "Selon votre lettre d'admission, avec traduction assermentée.",
        },
        {
          id: "insurance",
          label: "Assurance maladie",
          note: "La caisse envoie l'avis en numérique.",
        },
        {
          id: "fee",
          label: "Paiement des frais de semestre",
          note: "Avec la référence de votre portail.",
        },
      ],
    },
  },
  "student-deutschlandticket": {
    title: "Prendre le Deutschlandticket étudiant",
    metaTitle: "Prendre le Deutschlandticket étudiant à Munich",
    summary:
      "Votre carte d'étudiant n'est pas un ticket. Voici qui a droit au Deutschlandticket réduit, comment le commander et comment garder la réduction.",
    updates: [
      {
        id: "ticket-2027",
        text: `L'abonnement étudiant valable dans toute l'Allemagne passe de 43 à ${f.studentTicket} euros par mois.`,
      },
    ],
    sections: [
      {
        id: "semester-ticket",
        title: "Vérifier si vous y avez droit",
        answer: `Les étudiants d'une université en Bavière peuvent prendre le Bayerisches Ermäßigungsticket. Il coûte ${f.studentTicket} euros par mois dès janvier 2027.`,
        content: `C'est le Deutschlandticket à prix réduit. Vous prenez bus, tram, U-Bahn, S-Bahn et trains régionaux dans toute l'Allemagne, mais pas l'ICE ni l'IC. La version normale coûte ${f.deutschlandticket} euros.

Les auditeurs libres et les étudiants seniors n'y ont pas droit.

D'anciens messages disent encore qu'un ticket de semestre est inclus dans vos frais. C'est fini depuis le semestre d'hiver 2023/24.`,
      },
      {
        id: "order-ticket",
        title: "Commander en ligne",
        answer:
          "Commandez au plus tard le 5 si vous voulez voyager dans le mois en cours. Il vous faut un certificat de scolarité récent.",
        content: `1. Téléchargez votre certificat de scolarité (Immatrikulationsbescheinigung). Il ne doit pas avoir plus de deux mois. La carte d'étudiant ne compte pas comme preuve.
2. Commandez chez [MVG](https://www.mvg.de/abos-tickets/abos/ermaessigungsticket) et déposez le certificat.
3. Entrez vos coordonnées bancaires. L'argent est prélevé chaque mois.
4. Chargez le ticket sur votre téléphone avant le premier trajet, et gardez une pièce d'identité sur vous.`,
      },
      {
        id: "keep-discount",
        title: "Garder la réduction",
        answer:
          "Envoyez un nouveau certificat tous les six mois, sinon la réduction s'arrête. Mettez-vous un rappel au moment de la commande.",
        content: `Vous pouvez résilier chaque mois, par exemple avant de passer les vacances à l'étranger.

Si vous ne voyagez que quelques fois par mois, comparez d'abord les [autres tickets](/guides/public-transport-apps).`,
      },
    ],
    resources: [
      {
        id: "res-ticket-mvg",
        title: "Ermäßigungsticket (MVG)",
        description: "Conditions et commande, en allemand",
      },
      {
        id: "res-student-4",
        title: "Abonnement réduit pour étudiants (MVV)",
        description: "Prix, conditions et commande, en allemand",
      },
    ],
    dossier: {
      facts: [
        { id: "ticket", value: "Votre carte d'étudiant n'est pas un ticket." },
        { id: "price", value: `${f.studentTicket} euros par mois dès janvier 2027.` },
        { id: "order-by", value: "Commandez au plus tard le 5 pour voyager le même mois." },
      ],
      documents: [
        { id: "enrolment", label: "Certificat de scolarité", note: "Pas plus de deux mois." },
        { id: "bank-details", label: "IBAN de votre compte", note: "Pour le paiement mensuel." },
      ],
      action: { title: "Commander l'abonnement étudiant" },
    },
  },
  "university-courses-and-exams": {
    title: "S'inscrire aux cours et aux examens",
    metaTitle: "S'inscrire aux cours et aux examens à la TUM et à la LMU",
    summary:
      "Quel portail utiliser, pourquoi un cours et son examen sont deux inscriptions et en quoi étudier ici diffère de ce que vous connaissez peut-être.",
    sections: [
      {
        id: "course-portals",
        title: "Activer votre portail la première semaine",
        answer:
          "Connectez-vous, trouvez votre emploi du temps et notez chaque délai d'inscription.",
        content: `- **TUM :** TUMonline pour les cours, examens, notes et attestations. Moodle pour les supports et exercices.
- **LMU :** le nouveau portail campusLMU remplace LSF depuis décembre 2026. L'inscription aux cours doit y passer à l'été 2027, les examens et notes en novembre 2027. D'ici là, demandez à votre faculté lequel utiliser.
- **HM :** demandez à votre département quel portail il utilise.`,
      },
      {
        id: "exam-registration",
        title: "S'inscrire à part à l'examen",
        answer:
          "Suivre un cours ne vous inscrit pas à son examen. Cherchez les dates de votre propre école ou faculté.",
        content: `À la School of Computation, Information and Technology de la TUM, par exemple, l'inscription aux examens de l'hiver 2026/27 va du 16 novembre 2026 au 15 janvier 2027. Pour les examens de rattrapage, il y a une autre période, du 8 au 22 mars 2027.

Pour chaque cours, notez quatre choses :

- quand l'inscription ouvre et ferme
- jusqu'à quand vous pouvez vous désinscrire
- la date et le lieu de l'examen
- ce que vous pouvez apporter`,
        warning:
          "Si vous manquez l'inscription à l'examen, vous devez en général attendre la session suivante.",
      },
      {
        id: "academic-culture",
        title: "Comprendre comment on étudie ici",
        answer:
          "Personne ne vérifie si vous suivez, et un seul examen décide souvent de tout le cours. Travaillez chaque semaine, pas juste avant l'examen.",
        content: `- **Allez aux séances d'exercices.** Le cours magistral (Vorlesung) explique, mais c'est dans l'Übung ou le Tutorium qu'on s'entraîne, même si c'est facultatif.
- **Lisez votre règlement d'examens (Prüfungsordnung) maintenant.** Il dit combien de fois vous pouvez repasser un examen et combien de crédits il faut, et quand.
- **Demandez ce qui est permis.** Copier sans source, ou rendre un texte d'IA là où c'est interdit, peut vous faire échouer.

Si cela tourne mal, agissez tôt. Ce guide montre [comment changer ou arrêter vos études](/guides/change-or-leave-studies) sans perdre votre titre de séjour.`,
      },
    ],
    faqs: [
      {
        id: "faq-student-3",
        question: "Les cours sont-ils en allemand ou en anglais ?",
        answer:
          "Cela dépend de votre programme. Beaucoup de masters, surtout à la TUM, sont en anglais, tandis que la plupart des bachelors sont en allemand. La page de votre programme indique la langue et le certificat demandé.",
      },
    ],
    resources: [
      {
        id: "res-exams-cit",
        title: "Examens à la TUM School of CIT",
        description: "Périodes d'inscription et règles, en anglais",
      },
      {
        id: "res-exams-campuslmu",
        title: "Aide pour campusLMU",
        description: "Quelles fonctions sont déjà dans le nouveau portail, en anglais",
      },
    ],
    dossier: {
      facts: [
        {
          id: "two-registrations",
          value: "Un cours et son examen sont souvent deux inscriptions séparées.",
        },
        {
          id: "exam-window",
          value:
            "Les dates changent selon l'école et la faculté. Cherchez les vôtres la première semaine.",
        },
      ],
    },
  },
  "university-campus-services": {
    title: "Trouver de l'aide et où étudier sur le campus",
    metaTitle: "Trouver de l'aide et où étudier dans les universités de Munich",
    summary:
      "À qui parler d'examens, d'argent, de logement ou de stress, où étudier et comment écrire à un professeur.",
    sections: [
      {
        id: "student-services",
        title: "Savoir qui aide pour quoi",
        answer:
          "La plupart des aides sont gratuites et marchent mieux tôt. Commencez par le conseil étudiant de votre département.",
        content: `| Il vous faut de l'aide pour | Demandez à |
| --- | --- |
| Les cours, les anciens examens, les attentes d'un professeur | Conseil étudiant (Fachschaft) |
| Les crédits, le plan d'études, un examen raté | Conseil d'études du département |
| L'arrivée, l'inscription, un semestre d'échange | International Office |
| Le logement, l'aide financière (BAföG), un conseil juridique ou psychologique | Studierendenwerk |
| Les cours d'allemand | Centre de langues. Les places partent vite. |
| Rencontrer du monde | Groupes étudiants (Hochschulgruppen), des fusées au football |`,
      },
      {
        id: "libraries-and-study",
        title: "Trouver un endroit pour étudier",
        answer:
          "Votre carte d'étudiant est votre carte de bibliothèque. D'après notre expérience, les salles connues sont vite pleines avant les examens, essayez-en donc de plus calmes.",
        content: `- **Bibliothèques universitaires :** certaines permettent de réserver une place.
- **Bayerische Staatsbibliothek :** ouverte à tous, Ludwigstraße. Pour emprunter, il faut sa propre carte.
- **Votre département :** beaucoup de bâtiments ont des salles où les étudiants travaillent. Demandez à la Fachschaft.`,
      },
      {
        id: "office-hours",
        title: "Écrire à un professeur",
        answer:
          "Restez court et poli. Dites dans quel cours vous êtes, ce que vous avez déjà essayé et ce que vous voulez savoir.",
        content: `Les professeurs ont des heures de consultation (Sprechstunde) pour ces questions. Un e-mail en anglais peut ressembler à ceci :

*Dear Professor Weber, I am in your Analysis course and I am stuck on exercise 3. I tried it with induction, but the second step fails. May I come to your office hours on Tuesday? Kind regards, Salma Amrani*

Utilisez votre adresse universitaire. D'après notre expérience, les e-mails d'adresses privées finissent parfois dans les spams.`,
      },
    ],
    faqs: [
      {
        id: "faq-student-2",
        question: "Comment fonctionne la Mensa ?",
        answer:
          "La Mensa est le restaurant universitaire, géré par le Studierendenwerk. On paie sans espèces, et les étudiants paient moins que les visiteurs avec un statut valable. Des symboles indiquent les plats avec du porc, de la viande ou de l'alcool, et il y a toujours une option végétarienne ou végane.",
      },
    ],
    resources: [
      {
        id: "res-student-3",
        title: "Studierendenwerk München Oberbayern",
        description: "Logement, Mensa, BAföG et conseil gratuit",
      },
      {
        id: "res-student-1",
        title: "TUM pour les étudiants internationaux",
        description: "Arrivée, inscription et questions de visa à la TUM",
      },
      {
        id: "res-student-2",
        title: "LMU International Office",
        description: "Aide pour les étudiants internationaux de la LMU",
      },
    ],
    dossier: {
      facts: [
        {
          id: "free-advice",
          value: "Le conseil social, juridique et psychologique du Studierendenwerk est gratuit.",
        },
        {
          id: "first-stop",
          value: "Commencez par le conseil étudiant (Fachschaft) de votre département.",
        },
      ],
    },
  },

  "find-werkstudent-job": {
    title: "Comment trouver un emploi de Werkstudent",
    metaTitle: "Comment trouver un emploi de Werkstudent à Munich",
    summary:
      "Comment postuler à un emploi étudiant, combien de jours vous pouvez travailler et ce qui est retiré du salaire.",
    sections: [],
  },
  "werkstudent-application": {
    title: "Postuler à un emploi de Werkstudent",
    metaTitle: "Postuler à un emploi de Werkstudent à Munich",
    summary:
      "Quel type d'emploi étudiant vous convient, où les entreprises cherchent, ce que contient une candidature allemande et ce que votre contrat doit vous donner.",
    sections: [
      {
        id: "what-is-werkstudent",
        title: "Choisir le bon type d'emploi",
        answer:
          "Un emploi de Werkstudent est un temps partiel pour étudiants inscrits, avec 20 heures par semaine au maximum pendant les cours. Il vous reste plus de salaire qu'à un salarié normal.",
        content: `| Emploi | Bien si |
| --- | --- |
| Werkstudent | Vous voulez de l'expérience dans votre domaine et un revenu régulier |
| Mini-job | Vous ne voulez que quelques heures par semaine, jusqu'à ${f.miniJob} euros par mois |
| Assistant étudiant (HiWi) | Vous voulez travailler à votre université. Il ne compte pas dans les ${f.workDays} jours de votre titre. |
| Stage obligatoire | Votre règlement d'études en exige un. Il ne compte pas non plus dans les ${f.workDays} jours. |

Le salaire minimum est de ${f.minimumWage} euros de l'heure dès janvier 2027. D'après notre expérience, la plupart des emplois de Werkstudent à Munich paient entre 15 et 25 euros.`,
      },
      {
        id: "where-to-find-jobs",
        title: "Chercher là où l'on veut des étudiants",
        answer:
          "Cherchez \"Werkstudent\" avec votre domaine, et regardez d'abord le portail d'emploi de votre université.",
        content: `- **Portails des universités :** les Career Services de la TUM et de la LMU, et les annonces de vos chaires.
- **Sites d'emploi :** LinkedIn, Stepstone, Indeed et Xing.
- **Sites des entreprises :** beaucoup de grandes sociétés ne publient les emplois étudiants que sur leur propre page.
- **Les gens :** salons, professeurs et réseaux marocains de professionnels et d'étudiants à Munich.

Vous pouvez travailler en anglais dans beaucoup d'entreprises de tech et de recherche. Pour un emploi avec des clients, un niveau B2 en allemand est souvent demandé.`,
      },
      {
        id: "german-application",
        title: "Écrire une candidature à l'allemande",
        answer:
          "Envoyez un PDF avec un CV d'une à deux pages et vos certificats. Ajoutez une lettre si l'annonce la demande, dans la langue de l'annonce.",
        content: `**CV (Lebenslauf) :**

- le plus récent d'abord, avec mois et années, sans trou inexpliqué
- vos langues avec le niveau, par exemple "allemand B2"
- les logiciels et outils utiles pour le poste
- une photo est courante mais facultative, et personne ne peut l'exiger

**Lettre de motivation (Anschreiben),** une page au maximum : pourquoi cette entreprise, ce que vous avez fait qui correspond, quand vous pouvez commencer et combien d'heures.

Sans réponse après deux semaines, un court e-mail aimable est tout à fait correct.`,
      },
      {
        id: "job-interview",
        title: "Préparer l'entretien",
        answer:
          "Choisissez deux choses que vous avez faites et entraînez-vous à les expliquer : le problème, ce que vous avez fait et le résultat.",
        content: `Un projet universitaire est un bon exemple si vous pouvez dire quelle partie était la vôtre.

On vous parlera sans doute de votre emploi du temps. Sachez quels jours vous pouvez travailler, et combien d'heures pendant les vacances universitaires. Demandez de votre côté qui vous formera et comment les heures supplémentaires sont payées.

Vous n'avez pas à répondre aux questions sur une grossesse, la religion ou un projet de famille.`,
      },
      {
        id: "your-rights",
        title: "Savoir ce que votre contrat doit vous donner",
        answer:
          "Les emplois étudiants sont des emplois normaux. Vous avez des congés payés, un salaire en cas de maladie et un préavis comme tout le monde.",
        content: `- **Congés payés :** au moins quatre semaines par an, en proportion de vos jours de travail.
- **Salaire en cas de maladie :** jusqu'à six semaines, dès que vous y travaillez depuis quatre semaines.
- **Contrat :** les conditions principales doivent être écrites. Un e-mail ou un PDF peut suffire.
- **Licenciement :** valable seulement sur papier avec une signature. Vous avez trois semaines pour le contester devant le tribunal.

Aucun employeur sérieux ne vous demande de l'argent, vos accès bancaires ou de faire passer de l'argent par votre compte.`,
      },
    ],
    resources: [
      {
        id: "res-werk-1",
        title: "TUM Career Service",
        description: "Portail d'emploi et conseils pour les étudiants de la TUM",
      },
      { id: "res-werk-2", title: "Stepstone Jobs", description: 'Cherchez "Werkstudent München"' },
      { id: "res-werk-3", title: "LinkedIn Jobs", description: "Bien pour les postes en anglais" },
    ],
    dossier: {
      facts: [
        {
          id: "twenty-hours",
          value: "Jusqu'à 20 heures par semaine pendant les cours, vous ne payez que la retraite.",
        },
        {
          id: "minimum-wage",
          value: `Le salaire minimum est de ${f.minimumWage} euros de l'heure dès janvier 2027.`,
        },
      ],
      documents: [
        {
          id: "cv",
          label: "CV à l'allemande (Lebenslauf)",
          note: "Une à deux pages, le plus récent d'abord. La photo est facultative.",
        },
        {
          id: "enrolment",
          label: "Certificat de scolarité",
          note: "Votre employeur en demande un nouveau chaque semestre.",
        },
        {
          id: "certificates",
          label: "Certificats et relevé de notes",
          note: "Dans le même PDF que le CV.",
        },
        {
          id: "cover-letter",
          label: "Lettre de motivation (Anschreiben)",
          note: "Une page, écrite pour cette entreprise.",
        },
        {
          id: "residence-permit",
          label: "Votre titre de séjour avec la feuille annexe",
          note: "Seulement pour les étudiants hors UE.",
        },
      ],
    },
  },
  "student-work-rules": {
    title: "Savoir combien vous pouvez travailler",
    metaTitle: "Combien les étudiants internationaux peuvent travailler en Allemagne",
    summary:
      "Deux limites s'appliquent en même temps, une pour l'assurance et une pour le titre de séjour. Voici comment compter les deux.",
    sections: [
      {
        id: "work-hours-rules",
        title: "Distinguer deux limites",
        answer: `Pour l'assurance, on compte 20 heures par semaine. Pour le titre de séjour, ${f.workDays} jours par an. Les citoyens de l'UE n'ont que la première limite.`,
        content: `| Limite | Ce qui compte | Au-delà |
| --- | --- | --- |
| 20 heures par semaine pendant les cours | Tous vos emplois ensemble | Vous êtes un salarié normal et payez toutes les cotisations |
| ${f.workDays} jours complets ou ${f.workHalfDays} demi-journées par année civile | Presque chaque emploi, aussi pendant les vacances universitaires | Une amende et des problèmes avec votre titre |

**Plus de 20 heures** ne posent pas de problème pour l'assurance pendant les vacances universitaires. Pendant les cours, c'est seulement possible la nuit, le soir ou le week-end, et 26 semaines au maximum sur un an.`,
      },
      {
        id: "working-as-student",
        title: "Compter les jours pour votre titre",
        answer:
          "On peut compter par jour ou par semaine. Chaque semaine, c'est la façon la plus favorable pour vous qui s'applique.",
        content: `- **Par jour :** jusqu'à quatre heures, c'est une demi-journée. Au-delà, un jour complet.
- **Par semaine :** une semaine compte pour 2,5 jours si vous travaillez 20 heures au maximum pendant les cours. Pendant les vacances universitaires, c'est le cas quel que soit le nombre d'heures.

| Votre semaine | Par jour | Par semaine | Compte pour |
| --- | --- | --- | --- |
| 2 jours de 8 heures, pendant les cours | 2 | 2,5 | 2 jours |
| 4 jours de 5 heures, pendant les cours | 4 | 2,5 | 2,5 jours |
| 5 jours de 5 heures, pendant les cours | 5 | Impossible, plus de 20 heures | 5 jours |
| 5 jours de 8 heures, vacances universitaires | 5 | 2,5 | 2,5 jours |

Avec 2,5 jours par semaine, vous arrivez à 130 jours en 52 semaines. Un emploi de Werkstudent normal toute l'année reste donc sous la limite.

**Ne compte pas :** les emplois étudiants à votre université, les stages exigés par votre règlement d'études, les congés et les jours de maladie. **Compte :** les stages volontaires, payés ou non.

Notez vos heures chaque semaine. La page de la ville n'explique que le calcul par jour, votre liste aide donc si on vous pose la question. Le compteur repart chaque janvier, pas au renouvellement du titre.`,
        warning:
          "Travailler plus sans autorisation peut coûter jusqu'à 5 000 euros d'amende et mettre votre titre en danger.",
      },
      {
        id: "ask-first",
        title: "Demander avant d'en faire plus",
        answer:
          "Il vous faut l'autorisation de l'office des étrangers avant de dépasser la limite ou de travailler en indépendant.",
        content: `Travailler en indépendant, c'est par exemple donner des cours à votre compte, livrer comme coursier indépendant ou faire du design payé. Lisez la feuille annexe (Zusatzblatt) de votre titre, elle dit ce que vous pouvez faire.

Demandez par écrit et attendez la réponse avant de commencer.`,
      },
    ],
    faqs: [
      {
        id: "faq-werk-1",
        question: "Puis-je avoir deux emplois en même temps ?",
        answer: `Oui, mais additionnez les heures. Pendant les cours, le total devrait rester à 20 par semaine, sinon vous perdez les cotisations réduites. Pour le titre de séjour, les deux emplois comptent dans les mêmes ${f.workDays} jours. Informez les deux employeurs.`,
      },
    ],
    resources: [
      {
        id: "res-permit-4",
        title: "Règles de travail pour étudiants internationaux (Munich)",
        description: `Ce qui compte dans les ${f.workDays} jours, en allemand`,
      },
      {
        id: "res-rules-tk",
        title: "Plus de 20 heures par semaine (TK)",
        description: "Les exceptions pour les soirs, week-ends et vacances, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "work-limit",
          value: `Étudiants hors UE : ${f.workDays} jours complets ou ${f.workHalfDays} demi-journées par an, vacances comprises.`,
        },
        {
          id: "twenty-hours",
          value: "Jusqu'à 20 heures par semaine pendant les cours, vous ne payez que la retraite.",
        },
        {
          id: "over-limit",
          value: "Travailler plus sans autorisation peut coûter jusqu'à 5 000 euros d'amende.",
        },
      ],
      documents: [
        {
          id: "residence-permit",
          label: "Votre titre de séjour avec la feuille annexe",
          note: "Elle dit quel travail est permis.",
        },
        {
          id: "day-log",
          label: "Une liste de vos jours et heures",
          note: `Pour prouver que vous êtes resté sous ${f.workDays} jours.`,
        },
      ],
    },
  },
  "student-pay-and-taxes": {
    title: "Comprendre votre salaire",
    metaTitle: "Salaire, impôts et assurance des étudiants en Allemagne",
    summary:
      "Ce que votre employeur vous demande, ce qui est retiré du salaire et quand un mini-job est le meilleur choix.",
    updates: [
      {
        id: "minimum-wage-2027",
        text: `Le salaire minimum passe de 13,90 à ${f.minimumWage} euros de l'heure, et la limite du mini-job de 603 à ${f.miniJob} euros par mois.`,
      },
    ],
    sections: [
      {
        id: "taxes-and-insurance",
        title: "Lire votre fiche de paie",
        answer:
          "Comme Werkstudent, vous payez votre part de retraite, et souvent pas d'impôt au final.",
        content: `- **Retraite :** 9,3 pour cent du salaire. Sous 2 000 euros par mois, vous payez en général moins.
- **Assurance maladie :** vous continuez à payer votre assurance étudiante vous-même.
- **Impôt sur le revenu :** aucun si votre revenu imposable en 2026 reste sous ${f.taxAllowance} euros.

Votre employeur a besoin de votre [numéro fiscal](/guides/registration-documents-and-tax-id) et de votre numéro de sécurité sociale. La Deutsche Rentenversicherung vous envoie le second pour votre premier emploi.`,
      },
      {
        id: "mini-job-or-werkstudent",
        title: "Choisir entre mini-job et Werkstudent",
        answer: `Un mini-job convient pour quelques heures par semaine. Pour gagner plus de ${f.miniJob} euros par mois, cherchez un emploi de Werkstudent.`,
        content: `| | Mini-job | Werkstudent |
| --- | --- | --- |
| Salaire | Jusqu'à ${f.miniJob} euros par mois dès janvier 2027 | Pas de plafond |
| Heures | Environ 43 par mois au salaire minimum | 20 par semaine au maximum pendant les cours |
| Titre de séjour | Compte dans les ${f.workDays} jours | Compte dans les ${f.workDays} jours |

Le salaire minimum de ${f.minimumWage} euros de l'heure vaut pour les deux. Si vous avez deux mini-jobs, les salaires s'additionnent.`,
      },
      {
        id: "tax-refund",
        title: "Récupérer votre impôt",
        answer:
          "Si de l'impôt a été retenu, vous pouvez souvent le récupérer avec une déclaration. Gardez chaque fiche de paie.",
        content:
          "Après décembre ou à votre départ, l'employeur vous envoie un résumé annuel (Lohnsteuerbescheinigung). Il vous faut ses chiffres pour [votre première déclaration d'impôts](/guides/first-tax-return).",
      },
    ],
    faqs: [
      {
        id: "faq-werk-2",
        question: "Combien reste-t-il à la fin du mois ?",
        answer:
          "Avec 20 heures par semaine à 16 euros de l'heure, vous gagnez environ 1 380 euros brut par mois. La retraite est retirée, et peut-être un peu d'impôt. Vous payez aussi votre assurance étudiante vous-même.",
      },
    ],
    resources: [
      {
        id: "res-pay-minijob",
        title: "Limite du mini-job en 2027 (Minijob-Zentrale)",
        description: "Ce que vous pouvez gagner et quand dépasser, en allemand",
      },
      {
        id: "res-pay-wage",
        title: "Salaire minimum dès janvier 2027 (BMAS)",
        description: "L'annonce du ministère du Travail, en allemand",
      },
    ],
    dossier: {
      facts: [
        { id: "minimum-wage", value: `${f.minimumWage} euros de l'heure dès janvier 2027.` },
        {
          id: "mini-job",
          value: `Un mini-job paie ${f.miniJob} euros par mois au maximum dès janvier 2027.`,
        },
        {
          id: "tax-allowance",
          value: `Pas d'impôt jusqu'à ${f.taxAllowance} euros de revenu imposable en 2026.`,
        },
      ],
      documents: [
        {
          id: "tax-id",
          label: "Numéro fiscal",
          note: "Arrive par courrier après la première Anmeldung.",
        },
        {
          id: "social-security",
          label: "Numéro de sécurité sociale",
          note: "Envoyé pour votre premier emploi.",
        },
        { id: "iban", label: "IBAN de votre compte" },
        { id: "enrolment", label: "Certificat de scolarité", note: "Un nouveau chaque semestre." },
      ],
    },
  },

  "stay-after-graduation": {
    title: "Rester en Allemagne après le diplôme",
    summary:
      "Avec un diplôme allemand, vous avez de bonnes possibilités de rester. Le titre qu'il vous faut change selon que vous avez déjà une offre d'emploi ou non.",
    updates: [
      {
        id: "blue-card-2027",
        text: "Le salaire minimum pour la carte bleue européenne passe de 50 700 à 53 100 euros par an. Pour les jeunes diplômés, il passe de 45 934,20 à 48 108,60 euros.",
      },
    ],
    sections: [
      {
        id: "choose-permit",
        title: "Choisir votre titre",
        answer:
          "Pas encore d'emploi : demandez le titre pour recherche d'emploi. Une offre en main : demandez la carte bleue européenne ou le titre pour travailleurs qualifiés.",
        content: `| Votre situation | Titre | Durée |
| --- | --- | --- |
| Diplôme, pas encore d'emploi | Recherche d'emploi (§ 20) | Jusqu'à 18 mois |
| Emploi lié au diplôme, avec un salaire suffisant | Carte bleue européenne (§ 18g) | Jusqu'à 4 ans |
| Tout emploi qualifié, salaire plus bas | Travailleur qualifié diplômé (§ 18b) | Jusqu'à 4 ans |
| Vous voulez créer une entreprise | Activité indépendante (§ 21) | Demandez à l'office des étrangers |

Faites la demande avant la fin de votre titre étudiant. Les citoyens de l'UE n'ont besoin de rien de tout cela.`,
        warning:
          "Si votre titre étudiant expire avant la demande, vous perdez le droit de rester jusqu'à la décision.",
      },
      {
        id: "job-search-permit",
        title: "Obtenir du temps pour chercher un emploi",
        answer:
          "Après un diplôme allemand, vous pouvez rester jusqu'à 18 mois pour chercher du travail. Pendant ce temps, tout emploi est permis, sans limite d'heures.",
        content: `1. Obtenez une preuve de votre réussite. Une attestation provisoire de votre université peut suffire.
2. Préparez passeport, photo biométrique numérique, preuve d'assurance maladie, preuve de ressources et votre loyer.
3. [Faites la demande en ligne](https://service.muenchen.de/intelliform/forms/01/02/02/kontaktabhaufenthaltfuerstudienzwecke/index) avant la fin de votre titre étudiant.

Il coûte 100 euros et peut prendre jusqu'à six mois. Il ne peut pas être prolongé, passez donc à un titre de travail dès que vous signez un contrat.

Les offices ne comptent pas tous les 18 mois à partir du même jour. Demandez quelle date vaut pour vous avant de compter sur les dernières semaines.

Votre assurance maladie étudiante se termine aussi. Parlez à votre caisse avant de quitter l'université.`,
      },
      {
        id: "blue-card",
        title: "Vérifier si vous avez droit à la carte bleue",
        answer:
          "Comparez votre salaire brut annuel avec le minimum. Si votre diplôme a trois ans au maximum, le montant réduit s'applique.",
        content: `| Salaire brut minimum par an | 2026 | 2027 |
| --- | --- | --- |
| Standard | 50 700 euros | 53 100 euros |
| Diplôme de trois ans au maximum, ou métier en pénurie | 45 934,20 euros | 48 108,60 euros |

- L'emploi doit correspondre au diplôme et durer au moins six mois.
- Un temps partiel ne réduit pas le minimum.
- Pour le montant réduit, l'agence pour l'emploi doit donner son accord. L'office des étrangers le demande pour vous.
- Les spécialistes en informatique peuvent l'obtenir sans diplôme, avec au moins trois ans d'expérience.

Elle coûte 100 euros. À Munich, cela peut prendre jusqu'à sept mois.

**En dessous du minimum ?** Le titre pour travailleurs qualifiés (§ 18b) couvre tout emploi qualifié et n'a pas de salaire minimum général. À partir de 45 ans, il faut un salaire minimum ou une prévoyance retraite.`,
      },
      {
        id: "before-you-sign",
        title: "Vérifier le contrat avant de signer",
        answer:
          "Regardez le salaire, la période d'essai, le préavis et si le contrat a une date de fin. Votre titre dépend de cet emploi.",
        content: `- **Salaire :** le contrat donne le montant avant impôts. Demandez le montant annuel, car la carte bleue l'utilise.
- **Période d'essai (Probezeit) :** six mois au maximum. Pendant ce temps, chacun peut partir avec deux semaines de préavis.
- **Ensuite :** selon la loi, quatre semaines pour le 15 ou la fin du mois, sauf si le contrat prévoit plus.
- **Congés :** au moins 20 jours par an pour une semaine de cinq jours. Beaucoup de contrats offrent plus.
- **Salaire en cas de maladie :** jusqu'à six semaines, dès que vous y travaillez depuis quatre semaines.

Si votre contrat se termine, inscrivez-vous comme demandeur d'emploi (arbeitsuchend) trois mois avant. Si vous l'apprenez plus tard, faites-le dans les trois jours.`,
        warning:
          "En cas de licenciement, vous n'avez que trois semaines pour le contester devant le tribunal. Si vous risquez de perdre votre emploi, prévenez aussi l'office des étrangers.",
      },
      {
        id: "change-employer",
        title: "Changer d'employeur dans les règles",
        answer:
          "Regardez votre feuille annexe (Zusatzblatt) avant de démissionner. Les premiers mois ou années, l'office des étrangers a son mot à dire.",
        content: `| Titre | Ce que vous devez faire |
| --- | --- |
| Carte bleue, 12 premiers mois | Signaler le changement. L'office peut le suspendre 30 jours et le refuser. |
| Travailleur qualifié (§ 18b), deux premières années | Obtenir l'accord avant de commencer. Il coûte 50 euros et prend 10 à 12 semaines. |

Signez d'abord le nouveau contrat et gardez l'ancien emploi jusqu'à ce que le changement soit réglé. Après ces périodes, vous êtes bien plus libre. Votre feuille annexe dit ce qui vaut pour vous.`,
      },
      {
        id: "settle",
        title: "Préparer un séjour permanent",
        answer:
          "Avec un diplôme allemand, vous pouvez obtenir un titre permanent après deux ans dans un emploi qualifié. Apprendre l'allemand tôt fait la plus grande différence.",
        content: `**Titre permanent (Niederlassungserlaubnis),** 113 euros, jusqu'à 12 mois de traitement :

| Vous avez | Après | Allemand |
| --- | --- | --- |
| Un diplôme allemand et un emploi qualifié | 2 ans, avec 24 mois de cotisations retraite | B1 |
| Carte bleue | 21 mois | B1 |
| Carte bleue | 27 mois | A1 |

**La nationalité** est en général possible après cinq ans de séjour légal. Du côté allemand, vous pouvez garder votre nationalité d'origine. Les frais sont de 255 euros pour un adulte, et Munich parle de 18 mois ou plus. Ce n'est pas possible avec un titre pour études ou recherche d'emploi, passez donc d'abord à un titre de travail.`,
      },
    ],
    resources: [
      {
        id: "res-graduate-1",
        title: "Carte bleue européenne à Munich",
        description: "Documents, coût et demande",
      },
      {
        id: "res-graduate-2",
        title: "Make it in Germany",
        description: "Le portail du gouvernement pour les travailleurs qualifiés",
      },
      {
        id: "res-graduate-3",
        title: "S'inscrire comme demandeur d'emploi",
        description: "Quoi faire quand votre contrat se termine, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "apply-in-time",
          value: "Faites la demande avant la fin de votre titre étudiant.",
        },
        {
          id: "eighteen-months",
          value: "Jusqu'à 18 mois pour chercher un emploi, sans prolongation possible.",
        },
        {
          id: "blue-card-salary",
          value:
            "Carte bleue dès 2027 : 53 100 euros par an, ou 48 108,60 euros pour les jeunes diplômés.",
        },
        {
          id: "fee",
          value: "100 euros pour le titre de recherche d'emploi ou la carte bleue.",
        },
      ],
      documents: [
        { id: "application-form", label: "Formulaire de demande rempli" },
        { id: "passport", label: "Passeport valide" },
        { id: "photo", label: "Photo biométrique, envoyée en numérique" },
        {
          id: "degree",
          label: "Diplôme",
          note: "Ou une attestation provisoire de votre université.",
        },
        { id: "insurance", label: "Preuve d'assurance maladie" },
        {
          id: "funds",
          label: "Preuve de ressources et votre loyer",
          note: "Pour le titre de recherche d'emploi.",
        },
        {
          id: "contract",
          label: "Contrat de travail ou offre ferme",
          note: "Pour la carte bleue ou un titre de travail.",
        },
      ],
      action: { title: "Faire la demande en ligne" },
    },
  },

  "first-tax-return": {
    title: "Votre première déclaration d'impôts",
    summary:
      "Si de l'impôt a été retenu sur votre salaire et que vous avez peu gagné dans l'année, vous récupérez en général de l'argent. C'est gratuit et possible sur quatre ans.",
    updates: [
      {
        id: "allowance-2027",
        text: "Le gouvernement veut relever le montant non imposable à 12 564 euros pour 2027. Le Parlement ne l'a pas encore adopté.",
      },
    ],
    sections: [
      {
        id: "worth-it",
        title: "Vérifier si cela vaut la peine",
        answer:
          'Regardez votre attestation annuelle de salaire (Lohnsteuerbescheinigung). S\'il y a un montant à côté de "Lohnsteuer", déclarer vaut en général la peine.',
        content: `Pour 2026, vous ne devez pas d'impôt jusqu'à ${f.taxAllowance} euros de revenu imposable. Votre employeur retient pourtant de l'impôt chaque mois, comme si vous gagniez autant toute l'année. Si vous n'avez travaillé que quelques mois ou si votre salaire a varié, vous avez sans doute trop payé.

Les cotisations retraite ne se récupèrent pas ainsi. Ce n'est pas un impôt.`,
      },
      {
        id: "must-you-file",
        title: "Vérifier si vous devez déclarer",
        answer:
          "La plupart des étudiants avec un seul emploi n'y sont pas obligés. Si vous l'êtes, un délai s'applique et un retard peut coûter de l'argent.",
        content: `Vous devez déclarer, par exemple, si :

- vous aviez plusieurs employeurs en même temps et l'un utilisait la classe d'impôt VI
- vous aviez plus de 410 euros d'autres revenus, par exemple d'un travail indépendant
- vous avez reçu plus de 410 euros d'aides comme le chômage ou l'allocation parentale
- le service des impôts vous le demande

Si rien de cela ne s'applique, votre déclaration est volontaire.`,
      },
      {
        id: "deadlines",
        title: "Noter votre délai",
        answer:
          "Volontaire : vous avez quatre ans. Pour récupérer de l'argent de 2022, la déclaration doit arriver au plus tard le 31 décembre 2026.",
        content: `| Année fiscale | Volontaire | Si vous y êtes obligé |
| --- | --- | --- |
| 2022 | 31 décembre 2026 | Passé |
| 2023 | 31 décembre 2027 | Passé |
| 2024 | 31 décembre 2028 | Passé |
| 2025 | 31 décembre 2029 | Passé (31 juillet 2026) |
| 2026 | 31 décembre 2030 | 2 août 2027 |

Si un conseiller fiscal ou une association fiscale déclare pour vous, vous avez plus de temps.`,
        warning:
          "La déclaration doit être au service des impôts ce jour-là. Après, l'argent de cette année est perdu.",
      },
      {
        id: "collect-papers",
        title: "Rassembler vos documents",
        answer:
          "Il vous faut votre numéro fiscal, votre IBAN et la Lohnsteuerbescheinigung de chaque employeur. Vous n'envoyez les reçus que si on vous les demande.",
        content: `**Gardez les reçus pour :**

- un ordinateur, des logiciels, des livres et autres achats pour le travail ou les études
- les frais de scolarité et de semestre
- les candidatures, un déménagement pour un emploi et les vêtements de travail obligatoires

Listez les jours au bureau et les jours de travail à la maison. Les employeurs envoient la Lohnsteuerbescheinigung au début de la nouvelle année. Demandez-la si elle n'arrive pas.`,
      },
      {
        id: "claim-costs",
        title: "Déclarer vos frais",
        answer:
          "Le service des impôts déduit 1 230 euros de frais de travail sans aucun reçu. N'indiquez vos frais réels que s'ils sont plus élevés.",
        content: `| Frais | Ce qui compte |
| --- | --- |
| Trajet au travail | 0,38 euro par kilomètre, un seul sens, pour chaque jour sur place |
| Travail à la maison | 6 euros par jour, 1 260 euros par an au maximum |
| Matériel de travail | Vos frais réels, pour la part utilisée au travail |

**Vos études comptent aussi, mais différemment :**

- **Premier diplôme :** jusqu'à 6 000 euros par an en dépenses spéciales. Cela n'aide que dans une année où vous devez de l'impôt.
- **Un master, ou toute formation après le premier diplôme :** en frais professionnels. S'ils dépassent vos revenus, vous pouvez reporter la perte sur les années suivantes et payer moins d'impôt une fois au travail.

> Si vous êtes citoyen marocain, la convention fiscale avec l'Allemagne a sa propre règle pour les étudiants. Demandez au service des impôts ou à une association fiscale si elle vous aide.`,
      },
      {
        id: "file-with-elster",
        title: "Déclarer en ligne avec ELSTER",
        answer:
          "ELSTER est le portail du service des impôts. Il est gratuit. Inscrivez-vous tôt, car le code d'activation arrive par courrier.",
        content: `1. [Inscrivez-vous sur ELSTER](https://www.elster.de/eportal/start) avec votre numéro fiscal et attendez la lettre avec le code.
2. Commencez une déclaration de revenus (Einkommensteuererklärung) et laissez ELSTER remplir les données que le service a déjà.
3. Comparez les chiffres avec votre Lohnsteuerbescheinigung, ajoutez vos frais et indiquez votre IBAN.
4. Envoyez-la et enregistrez la confirmation.
5. Lisez la décision (Steuerbescheid). S'il y a une erreur, vous pouvez la contester dans un délai d'un mois.

**Si vous voulez de l'aide :** une association fiscale (Lohnsteuerhilfeverein) la prépare pour ses membres, contre une cotisation annuelle selon le revenu. Les applis payantes posent des questions plus simples qu'ELSTER, mais comparez leur prix avec ce que vous espérez récupérer.`,
      },
    ],
    faqs: [
      {
        id: "faq-tax-1",
        question: "Une déclaration peut-elle nuire à mon titre de séjour ?",
        answer:
          "Déclarer est normal et n'a rien à voir avec votre titre. Mais vos salaires sont enregistrés, ils doivent donc correspondre aux jours où vous aviez le droit de travailler.",
      },
      {
        id: "faq-tax-2",
        question: "J'ai quitté l'Allemagne. Puis-je encore récupérer mon argent ?",
        answer:
          "Oui, dans les mêmes quatre ans. Gardez votre accès à ELSTER et donnez un compte sur lequel le service peut payer. Si vous n'étiez ici qu'une partie de l'année, vous devrez peut-être aussi déclarer les revenus de l'étranger pour cette année.",
      },
    ],
    resources: [
      {
        id: "res-tax-1",
        title: "ELSTER",
        description: "Le portail gratuit du service des impôts, en allemand",
      },
      {
        id: "res-tax-2",
        title: "Délais et qui doit déclarer",
        description: "Résumé clair, valable dans toute l'Allemagne, en allemand",
      },
    ],
    dossier: {
      facts: [
        {
          id: "voluntary",
          value: "Déclaration volontaire : quatre ans. Pour 2022, jusqu'au 31 décembre 2026.",
        },
        {
          id: "compulsory",
          value: "Si vous devez déclarer pour 2026 : jusqu'au 2 août 2027.",
        },
        { id: "cost", value: "Gratuit avec ELSTER." },
        {
          id: "allowance",
          value: `Pas d'impôt jusqu'à ${f.taxAllowance} euros de revenu imposable en 2026.`,
        },
      ],
      documents: [
        {
          id: "wage-statement",
          label: "Lohnsteuerbescheinigung (attestation annuelle de salaire)",
          note: "Une de chaque employeur.",
        },
        { id: "tax-id", label: "Numéro fiscal" },
        { id: "iban", label: "Votre IBAN", note: "Pour le remboursement." },
        {
          id: "receipts",
          label: "Reçus des frais de travail et d'études",
          note: "À garder. À envoyer seulement sur demande.",
        },
        { id: "work-days", label: "Liste de vos jours au bureau et à la maison" },
      ],
      action: { title: "Ouvrir ELSTER" },
    },
  },

  "letters-contracts-scams": {
    title: "Lettres, contrats et arnaques",
    summary:
      "L'Allemagne fonctionne par lettres, et un délai peut courir dès leur arrivée. Apprenez auxquelles répondre, comment sortir d'un contrat et comment repérer une arnaque.",
    sections: [
      {
        id: "broadcasting-fee",
        title: "Répondre à la lettre de la redevance",
        answer: `Le Rundfunkbeitrag est vrai : ${f.broadcastingFee} euros par mois et par logement, même sans télévision. En colocation, une seule personne paie.`,
        content: `- **Quelqu'un paie déjà chez vous ?** Envoyez son numéro (Beitragsnummer) par le [site officiel](https://www.rundfunkbeitrag.de/welcome/english).
- **Personne ne paie encore ?** Inscrivez une personne et partagez le coût.
- **Résidence étudiante ?** Une chambre qui donne sur un couloir ouvert à tous compte comme un logement. Des chambres dans une unité commune comptent ensemble pour un.
- **Vous recevez le BAföG ?** Demandez une exemption. C'est à vous de le faire.
- **Vous déménagez ?** Désinscrivez-vous, sinon vous risquez de continuer à payer.

Pour un étudiant international sans BAföG, un faible revenu ne suffit en général pas pour une exemption.`,
        warning:
          "Si vous ignorez les lettres, la dette augmente depuis le mois de votre emménagement et peut être recouvrée de force.",
      },
      {
        id: "debt-letters",
        title: "Réagir aux demandes de paiement",
        answer:
          "Vérifiez d'abord si vous devez vraiment cet argent. La plus urgente est l'injonction du tribunal dans une enveloppe jaune : vous avez deux semaines pour vous opposer.",
        content: `| Lettre | Quoi faire |
| --- | --- |
| Rappel (Mahnung) | Payer si c'est juste. Sinon, contester par écrit. |
| Société de recouvrement (Inkasso) | Demander sur quoi repose la demande. Ne rien signer qui reconnaît la dette. |
| Injonction de payer du tribunal (Mahnbescheid) | Si la demande est fausse, renvoyer le formulaire d'opposition joint (Widerspruch). Il doit arriver au tribunal dans les deux semaines. |

Le tribunal ne vérifie **pas** si la demande est juste avant d'envoyer un Mahnbescheid. La date sur l'enveloppe jaune fait courir le délai, gardez donc l'enveloppe.

**Vous ne pouvez pas payer ?** Écrivez tôt à l'entreprise et demandez un paiement en plusieurs fois. Le conseil du Studierendenwerk est gratuit pour les étudiants.`,
        warning:
          "Sans opposition à temps, l'entreprise peut faire saisir votre compte ou votre salaire, même si la demande était fausse.",
      },
      {
        id: "contracts",
        title: "Sortir d'un contrat",
        answer:
          "Résiliez par écrit et gardez une preuve. Pour la plupart des contrats conclus en ligne, le site de l'entreprise a un bouton de résiliation.",
        content: `- **Dans les 14 jours :** vous pouvez vous rétracter sans raison de la plupart des contrats conclus en ligne, par téléphone ou à votre porte.
- **Pendant la première durée :** les contrats de téléphone, d'internet et de salle de sport peuvent durer jusqu'à 24 mois. En général, vous ne pouvez pas partir plus tôt.
- **Après la première durée :** ces contrats peuvent être résiliés à tout moment avec un mois de préavis.
- **Le bouton de résiliation (Kündigungsbutton) :** obligatoire pour les contrats que l'on peut conclure en ligne, mais pas pour les assurances ni les services financiers. Enregistrez la confirmation.

Si une entreprise ne répond pas, le centre des consommateurs (Verbraucherzentrale Bayern) peut aider.

**Avant de signer,** demandez-vous si vous serez encore à Munich dans deux ans. Sinon, prenez un contrat mensuel ou prépayé.`,
      },
      {
        id: "liability-insurance",
        title: "Prendre une assurance responsabilité civile",
        answer:
          "La responsabilité civile privée (Haftpflichtversicherung) est facultative, mais c'est l'assurance que les conseillers des consommateurs recommandent à tous.",
        content: `En Allemagne, vous êtes responsable des dommages que vous causez, sans plafond. Cela peut être l'ordinateur d'un inconnu ou un grave accident de vélo.

- Choisissez une couverture d'au moins 10 millions d'euros.
- Vérifiez qu'elle inclut les clés perdues et les dégâts dans un logement loué.
- Demandez si vous êtes couvert par le contrat de vos parents, s'ils vivent en Allemagne.

En général, vous n'avez pas besoin des assurances téléphone, bagages ou accident proposées par les magasins et les applis.`,
      },
      {
        id: "spot-scams",
        title: "Repérer une arnaque",
        answer:
          "Trois signes reviennent dans presque chaque arnaque : la pression, le secret et un paiement impossible à récupérer. Arrêtez, raccrochez et vérifiez vous-même.",
        content: `- **Faux policier ou fausse administration :** les vrais agents ne demandent jamais d'argent, de données de carte ou de code PIN au téléphone. Raccrochez et appelez le numéro officiel.
- **"Travail facile" avec votre compte :** si vous recevez de l'argent et le transférez, vous aidez peut-être à le blanchir. Vous pouvez être puni même si vous avez seulement été imprudent.
- **Faux tests d'embauche :** quelqu'un vous demande d'ouvrir un compte ou de vous identifier par vidéo "pour un test". Le compte servira à des fraudes à votre nom.
- **Liens dans les messages :** des frais de colis, une "mise à jour de sécurité" de la banque. Ouvrez plutôt l'appli ou le site vous-même.
- **Un logement que vous ne pouvez pas visiter :** voir [comment reconnaître une arnaque](/guides/rental-viewing-and-scams).

**Si c'est arrivé :** bloquez vos cartes au 116 116, appelez votre banque, changez vos mots de passe et [portez plainte en ligne](https://portal.onlinewache.polizei.de/de/by/). Ce n'est pas votre faute, et agir vite aide.`,
      },
      {
        id: "leave-munich",
        title: "Quitter Munich sans factures en suspens",
        answer:
          "Donnez votre préavis de logement environ trois mois avant. Si vous quittez l'Allemagne, désinscrivez-vous entre une semaine avant et deux semaines après le départ.",
        content: `1. **Logement :** résiliez sur papier avec votre signature. Prenez des photos à la remise des clés.
2. **Contrats :** résiliez téléphone, internet, électricité et salle de sport. Un départ à l'étranger ne met pas fin à tous les contrats, demandez donc tôt.
3. **Ville :** [désinscrivez-vous](https://stadt.muenchen.de/service/info/wohnsitzabmeldung/1063476/n0/) (Abmeldung). C'est possible en ligne. Gardez la confirmation, d'autres la demanderont.
4. **Redevance audiovisuelle :** désinscrivez-vous avec cette confirmation.
5. **Assurance maladie et université :** dites aux deux quand vous partez.
6. **Compte bloqué :** demandez à l'[office des étrangers](https://stadt.muenchen.de/service/en-GB/info/cancellation-of-the-blocked-account/10424907/n0/) de libérer le reste. Cela peut prendre six à huit semaines.
7. **Compte bancaire :** fermez-le en dernier. Votre caution et votre [remboursement d'impôts](/guides/first-tax-return) peuvent encore arriver.

Si vous déménagez à l'intérieur de l'Allemagne, vous ne vous désinscrivez pas. Vous déclarez la nouvelle adresse.`,
      },
    ],
    faqs: [
      {
        id: "faq-letters-1",
        question: "Je ne comprends pas une lettre. Que faire en premier ?",
        answer:
          "Cherchez une date et le mot Frist, qui veut dire délai. Trouvez ensuite qui écrit et ce qu'on vous demande. Une appli de traduction donne une idée, mais ne signez rien sur cette seule base. Le Welcome Center, Ruppertstraße 11, aide les nouveaux arrivants sans rendez-vous.",
      },
    ],
    resources: [
      {
        id: "res-letters-1",
        title: "Redevance audiovisuelle en anglais",
        description: "Déclarer votre logement ou signaler qui paie déjà",
      },
      {
        id: "res-letters-2",
        title: "Verbraucherzentrale Bayern",
        description: "Conseil indépendant aux consommateurs, en allemand",
      },
      {
        id: "res-letters-3",
        title: "Porter plainte en ligne",
        description: "Police bavaroise, si ce n'est pas urgent. En danger, appelez le 110.",
      },
    ],
    dossier: {
      facts: [
        {
          id: "court-order",
          value: "Opposition à une injonction du tribunal (Mahnbescheid) : deux semaines.",
        },
        { id: "withdrawal", value: "Se rétracter d'un contrat conclu en ligne : 14 jours." },
        {
          id: "broadcasting",
          value: `La redevance est de ${f.broadcastingFee} euros par mois et par logement, pas par personne.`,
        },
        { id: "block-cards", value: "Bloquer ses cartes bancaires, jour et nuit : 116 116." },
      ],
      documents: [
        {
          id: "letters",
          label: "Chaque lettre officielle, avec son enveloppe",
          note: "Scannez-la le jour de son arrivée.",
        },
        { id: "contracts", label: "Vos contrats et leur date de début" },
        {
          id: "cancellations",
          label: "Les confirmations de tout ce que vous avez résilié",
          note: "Gardez-les jusqu'au paiement de la dernière facture.",
        },
      ],
    },
  },

  "essential-apps-munich": {
    title: "Les applis essentielles au quotidien",
    metaTitle: "Les applis essentielles au quotidien à Munich",
    summary:
      "Les applis et comptes que vous utilisez chaque semaine : tickets, banque, téléphone, courses et papiers.",
    sections: [],
  },
  "public-transport-apps": {
    title: "Se déplacer avec le bon ticket",
    metaTitle: "Transports à Munich : applis et tickets",
    summary:
      "Deux applis montrent tous les trajets et vendent des tickets. Le ticket le moins cher dépend du nombre de vos trajets.",
    updates: [
      {
        id: "tickets-2027",
        text: `Le Deutschlandticket passe de 63 à ${f.deutschlandticket} euros par mois, et la version étudiante en Bavière de 43 à ${f.studentTicket} euros.`,
      },
      {
        id: "u-bahn-2027",
        text: "Les lignes U3 et U6 doivent être fermées entre Sendlinger Tor et Implerstraße jusqu'au 1er août 2027. Vérifiez votre trajet dans l'appli.",
      },
    ],
    sections: [
      {
        id: "transport-apps",
        title: "Installer l'une des deux applis",
        answer:
          "Prenez la MVV-App ou MVGO. Les deux montrent les trajets et vendent des tickets pour tout le réseau munichois.",
        content: `- **MVV-App :** sa fonction swipe calcule le prix pour vous. Glissez en montant, puis en descendant.
- **MVGO :** les mêmes tickets, avec les vélos et trottinettes à proximité.
- **DB Navigator :** pour les trains au-delà de Munich.
- **MyRadl :** les vélos partagés de la ville. 1 euro par 30 minutes, 9 euros au maximum pour 24 heures. Rendez le vélo à une station officielle, sinon vous payez 20 euros de plus.`,
      },
      {
        id: "which-ticket",
        title: "Choisir votre ticket",
        answer:
          "Dès cinq jours de trajet par mois, l'abonnement étudiant coûte déjà moins cher que des tickets à la journée pour la zone M.",
        content: `**Prix dès janvier 2027 :**

| Vous voyagez | Prenez | Prix |
| --- | --- | --- |
| Presque chaque jour, comme étudiant | [Deutschlandticket étudiant](/guides/student-deutschlandticket) | ${f.studentTicket} euros par mois |
| Presque chaque jour, sans statut étudiant | Deutschlandticket | ${f.deutschlandticket} euros par mois |
| Beaucoup en un seul jour | Ticket à la journée, zone M | 10,80 euros |
| De temps en temps | Carte à bandes (Streifenkarte) | 21 euros, ou 19,50 euros dans l'appli |

La zone M couvre la ville. Pour aller plus loin, par exemple à l'aéroport, il faut plus de zones. L'appli les calcule pour vous.

Compostez une carte à bandes en papier avant le trajet. D'après notre expérience, les contrôleurs n'acceptent pas une carte non compostée.`,
      },
    ],
    resources: [
      { id: "res-apps-1", title: "MVV", description: "Trajets, tickets et prix pour Munich" },
      {
        id: "res-apps-5",
        title: "MyRadl",
        description: "Les vélos partagés de Munich, stations et prix",
      },
    ],
    dossier: {
      facts: [
        {
          id: "ticket",
          value: `Deutschlandticket : ${f.deutschlandticket} euros par mois dès 2027. Étudiants en Bavière : ${f.studentTicket} euros.`,
        },
        {
          id: "day-ticket",
          value: "Un ticket à la journée pour la zone M coûte 10,80 euros dès 2027.",
        },
      ],
    },
  },
  "banking-and-transfers": {
    title: "Ouvrir un compte et envoyer de l'argent",
    metaTitle: "Ouvrir un compte à Munich et envoyer de l'argent au Maroc",
    summary:
      "Quoi comparer avant de choisir une banque, que faire si une banque refuse et comment envoyer de l'argent au Maroc sans perdre sur le taux de change.",
    sections: [
      {
        id: "banking-apps",
        title: "Choisir une banque",
        answer:
          "Il vous faut un compte avec IBAN pour le loyer, le salaire et l'assurance. Vérifiez d'abord que la banque accepte votre passeport et votre statut de séjour.",
        content: `| | Bien pour | À vérifier d'abord |
| --- | --- | --- |
| Banque en ligne comme N26 ou DKB | Ouvrir par appli ou appel vidéo | Si votre passeport est sur la liste de la banque. Elle s'affiche à l'inscription. |
| Banque à guichet comme la Stadtsparkasse München | Des papiers inhabituels et parler à quelqu'un | Les frais mensuels |

Comparez ensuite les frais mensuels, jusqu'à quand le compte reste gratuit et où retirer des espèces. Certains comptes ne sont gratuits que jusqu'à un certain âge ou avec un revenu régulier. Le [comparateur officiel](https://kontenvergleich.bafin.de/en) met les frais côte à côte.

Un **compte bloqué** ne verse qu'un montant fixe par mois sur votre compte normal. Il vous faut les deux.`,
      },
      {
        id: "basic-account",
        title: "Demander un compte de base si une banque refuse",
        answer:
          "Toute personne en séjour légal dans l'UE a droit à un compte de base (Basiskonto), même sans adresse fixe.",
        content: `1. Demandez à la banque son formulaire pour un compte de base. Elle doit vous proposer le compte en dix jours ouvrables.
2. Apportez votre passeport. Une Fiktionsbescheinigung n'est pas acceptée comme pièce d'identité.
3. Si la banque refuse, demandez la raison par écrit. Elle peut refuser si vous avez déjà un compte utilisable en Allemagne.
4. Vous pouvez vous plaindre gratuitement à l'autorité financière BaFin.`,
      },
      {
        id: "send-money-home",
        title: "Envoyer de l'argent au Maroc",
        answer:
          "Comparez combien de dirhams arrivent, pas seulement les frais. Un mauvais taux de change coûte plus que la plupart des frais.",
        content: `1. Demandez à votre famille le numéro de compte à 24 chiffres (RIB) et le nom exactement comme la banque l'a enregistré.
2. Entrez le même montant chez deux ou trois prestataires le même jour. Des services comme Wise montrent les frais et le taux avant l'envoi.
3. Comparez le montant en dirhams qui arrive. La banque au Maroc peut prendre jusqu'à 20 dirhams de plus.
4. Envoyez d'abord un petit montant.`,
        warning:
          "Ne transférez jamais d'argent pour quelqu'un que vous ne connaissez pas, même contre une commission. Cela peut être du blanchiment, et votre compte peut être fermé.",
      },
    ],
    resources: [
      {
        id: "res-bank-bafin",
        title: "Compte de base (BaFin)",
        description: "Vos droits, le formulaire et la réclamation, en anglais",
      },
      {
        id: "res-bank-compare",
        title: "Comparateur de comptes (BaFin)",
        description: "Les comptes et les frais, par l'autorité financière",
      },
      {
        id: "res-bank-n26",
        title: "Pièces d'identité acceptées (N26)",
        description: "Quels documents marchent selon la nationalité, en anglais",
      },
      {
        id: "res-bank-wise",
        title: "Envoyer de l'argent au Maroc (Wise)",
        description: "Montre les frais et le taux avant l'envoi",
      },
    ],
    dossier: {
      facts: [
        {
          id: "bank",
          value: "Toute personne en séjour légal dans l'UE peut demander un compte de base.",
        },
        {
          id: "bank-deadline",
          value: "La banque doit proposer un compte de base en dix jours ouvrables.",
        },
        {
          id: "transfer",
          value: "Comparez le montant qui arrive en dirhams, pas seulement les frais.",
        },
      ],
      documents: [
        { id: "passport", label: "Passeport" },
        {
          id: "registration",
          label: "Attestation d'enregistrement de l'Anmeldung",
          note: "Beaucoup de banques la demandent. Pas nécessaire pour un compte de base.",
        },
        {
          id: "residence-permit",
          label: "Titre de séjour ou visa",
          note: "Beaucoup de banques le demandent.",
        },
        {
          id: "tax-id",
          label: "Numéro fiscal",
          note: "En général, vous pouvez le donner plus tard.",
        },
      ],
    },
  },
  "mobile-and-communication": {
    title: "Prendre une carte SIM et rester joignable",
    metaTitle: "Prendre une carte SIM en Allemagne et rester joignable",
    summary:
      "Avec quel forfait commencer, comment vérifier le réseau à votre adresse et quand un message ne suffit pas.",
    sections: [
      {
        id: "mobile-contracts",
        title: "Choisir un forfait mobile",
        answer:
          "Commencez avec une SIM prépayée et votre passeport. Si vous partez peut-être l'an prochain, restez au prépayé.",
        content: `Une SIM prépayée s'achète au supermarché, en droguerie ou en ligne, et vous arrêtez quand vous voulez. La loi exige une preuve d'identité, en général par appel vidéo ou dans un bureau de poste. Vérifiez d'abord que l'opérateur accepte votre passeport.

Les réseaux sont Telekom, Vodafone, O2 et 1&1. Des marques moins chères utilisent les mêmes réseaux : Congstar passe par Telekom, ALDI TALK par O2.`,
        warning:
          "Un contrat de 24 mois avec téléphone ne peut en général pas être résilié plus tôt, même si vous quittez l'Allemagne.",
      },
      {
        id: "coverage-check",
        title: "Vérifier le réseau à votre adresse",
        answer:
          "Cherchez votre logement et votre campus sur la carte officielle du réseau avant de vous engager longtemps.",
        content: `La [carte de la Bundesnetzagentur](https://www.bundesnetzagentur.de/GIGA/DE/MobilfunkMonitoring/Vollbild/start.html) compare tous les réseaux. Elle montre la réception à l'extérieur, des murs épais ou un sous-sol peuvent donc encore gêner.

Le test le plus sûr est une SIM prépayée sur ce réseau pendant un mois.`,
      },
      {
        id: "right-channel",
        title: "Choisir message, e-mail ou lettre",
        answer:
          "Amis et colocataires écrivent sur WhatsApp. Administrations, professeurs et employeurs attendent un e-mail, et certaines choses ne comptent que sur papier.",
        content: `| Quoi | Comment |
| --- | --- |
| Colocataires, groupes de travail, communauté | WhatsApp |
| Professeurs, employeurs, propriétaires | E-mail, avec votre nom complet et un objet clair |
| Administrations | Leur formulaire en ligne s'il existe. La réponse vient souvent par courrier. |
| Résilier votre logement | Lettre signée sur papier |

Mettez votre nom complet sur la boîte aux lettres, sinon les lettres repartent. Pour mettre fin à un contrat ou répondre à une réclamation, lisez [lettres et contrats](/guides/letters-contracts-scams).`,
      },
    ],
    resources: [
      {
        id: "res-mobile-map",
        title: "Carte du réseau mobile (Bundesnetzagentur)",
        description: "Tous les réseaux à chaque adresse, en allemand",
      },
    ],
    dossier: {
      facts: [
        { id: "identity", value: "Il faut prouver votre identité pour activer une carte SIM." },
        {
          id: "long-contract",
          value: "Un contrat de 24 mois ne s'arrête pas parce que vous quittez l'Allemagne.",
        },
      ],
    },
  },
  "daily-life-apps": {
    title: "Faire ses courses, manger et ranger ses papiers",
    metaTitle: "Applis utiles pour le quotidien à Munich",
    summary:
      "Les applis que nous utilisons nous-mêmes pour les courses, les médecins, les scans et les lettres en allemand, et à quoi faire attention.",
    sections: [
      {
        id: "food-apps",
        title: "Commander à manger et économiser sur les courses",
        answer:
          "Les magasins sont fermés le dimanche et les jours fériés, faites donc vos courses le samedi. Les applis des supermarchés ont des prix que tout le monde n'obtient pas.",
        content: `- **Lieferando et Wolt :** livraison. Les restaurants mettent eux-mêmes la mention "halal", demandez donc si c'est important pour vous.
- **Too Good To Go :** les restes de boulangeries et de cafés à petit prix. Vous ne choisissez pas, lisez donc la description si vous évitez le porc ou l'alcool.
- **Lidl Plus, REWE, Edeka, Penny, Kaufland :** offres et bons de la semaine.

Le dimanche, il reste les magasins des grandes gares, les stations-service et quelques boulangeries.

Gardez un peu d'espèces. Petits cafés, boulangeries et certaines administrations ne prennent pas la carte.

> Pour les bouchers halal et les restaurants marocains, regardez [notre carte](/map).`,
      },
      {
        id: "admin-and-study",
        title: "Gérer papiers, médecins et allemand",
        answer:
          "Installez l'appli de votre caisse maladie, Doctolib, un scanner et une appli de traduction. Elles couvrent presque tout ce que demandent administrations et médecins.",
        content: `- **Scanner :** Fichiers ou Notes sur iPhone, Google Drive sur Android. Microsoft Lens a été arrêté en 2026.
- **DeepL :** bien pour comprendre une lettre allemande. Ne vous y fiez pas seul pour signer, et laissez de côté numéros de passeport et données médicales.
- **Appli de votre caisse :** attestations, arrêts maladie et messages.
- **Doctolib :** rendez-vous médicaux, avec un filtre par langue.
- **NINA ou KATWARN :** alertes pour les tempêtes et les grands incendies.
- **Apprendre l'allemand :** Deutsche Welle a des cours gratuits dès le niveau débutant. Combinez-les avec un cours où vous parlez.`,
      },
    ],
    resources: [
      {
        id: "res-apps-4",
        title: "Cours d'allemand de Deutsche Welle",
        description: "Cours gratuits et structurés pour tous les niveaux",
      },
    ],
    dossier: {
      facts: [
        { id: "sunday", value: "Les magasins sont fermés le dimanche et les jours fériés." },
        {
          id: "sensitive-papers",
          value:
            "Ne mettez pas de numéros de passeport ni de données médicales dans une appli de traduction.",
        },
      ],
    },
  },
};
