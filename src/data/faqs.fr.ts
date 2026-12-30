import type { FaqTranslation } from "@/types";
import { figuresIn } from "./facts";

const f = figuresIn("fr");

// French overlay for faqs.ts, keyed by id. Addresses the reader as "vous",
// like the guides. Keep it in step with the English answers: a test fails
// when an id is missing here.

export const faqTranslations: Record<string, FaqTranslation> = {
  "faq-general-1": {
    question: "Que faire pendant ma première semaine à Munich ?",
    answer:
      "Commencez par votre adresse, car le reste en dépend. 1) Prenez rendez-vous dans un Bürgerbüro pour votre Anmeldung (déclaration de domicile), à faire dans les deux semaines après l'emménagement. 2) Demandez à votre bailleur la Wohnungsgeberbestätigung, l'attestation d'emménagement signée. 3) Réglez votre assurance maladie : votre université en a besoin avant de vous inscrire. 4) Ouvrez un compte bancaire et prenez une carte SIM. Si vous êtes entré avec un visa, notez sa date de fin dès maintenant et demandez votre titre de séjour en ligne bien avant.",
  },
  "faq-general-2": {
    question: "De combien d'argent ai-je besoin par mois pour vivre à Munich ?",
    answer: `La LMU estime le budget à environ 1 500 euros par mois. Le loyer en prend la plus grande part : 700 à 1 000 euros pour une chambre ou un logement privé, 400 à 600 euros pour une résidence étudiante, charges comprises. L'office des étrangers ne demande de prouver que ${f.monthlyFunds} euros par mois, et à Munich c'est juste. L'assurance maladie étudiante coûte environ 140 à 160 euros, l'abonnement étudiant ${f.studentTicket} euros dès janvier 2027 et la redevance audiovisuelle ${f.broadcastingFee} euros par logement. Pour le premier mois, prévoyez aussi la caution, qui peut atteindre trois mois de loyer hors charges.`,
  },
  "faq-general-3": {
    question: "Munich est-elle une bonne ville pour les étudiants internationaux ?",
    answer:
      "Oui, à condition de savoir à quoi s'attendre pour le loyer. Vous y trouvez deux des universités les plus connues d'Allemagne (TUM et LMU), beaucoup d'emplois pour étudiants, de bons transports publics et les Alpes toutes proches. Le plus difficile est de trouver un logement et de le payer. Commencez donc tôt pour les deux.",
  },
  "faq-housing-1": {
    question: "Est-il difficile de trouver un appartement à Munich ?",
    answer:
      "C'est difficile, mais faisable. D'après notre expérience, il faut commencer deux à trois mois avant la date voulue et répondre aux nouvelles annonces en quelques heures. Gardez votre dossier prêt en un seul PDF, mais n'envoyez la preuve de revenus qu'une fois que le propriétaire vous a choisi. Demandez une résidence étudiante le plus tôt possible, car l'attente est d'un à sept semestres. Une sous-location (Zwischenmiete) est une bonne première étape si vous pouvez y déclarer votre adresse.",
  },
  "faq-housing-3": {
    question: "Quel montant de caution (Kaution) est normal ?",
    answer:
      "Trois mois de loyer hors charges (Kaltmiete) au maximum. C'est la limite légale, et vous pouvez payer en trois mensualités, la première au début du bail. Le bailleur doit garder la caution séparée de son propre argent et vous la rendre après votre départ, moins les sommes justifiées. Ne payez jamais de caution avant d'avoir vu le logement et signé le contrat.",
  },
  "faq-housing-4": {
    question: "Quelle est la différence entre Kaltmiete et Warmmiete ?",
    answer:
      "La Kaltmiete (« loyer froid ») est le loyer de base. La Warmmiete (« loyer chaud ») y ajoute les Nebenkosten, c'est-à-dire les charges comme le chauffage, l'eau et l'entretien de l'immeuble. L'électricité et internet ne sont en général compris dans aucun des deux. Posez la question avant de comparer deux logements.",
  },
  "faq-housing-5": {
    question: "Puis-je louer sans SCHUFA ?",
    answer:
      "Oui. La SCHUFA est une agence privée d'évaluation de crédit, et si vous venez d'arriver, elle n'a encore rien sur vous. Dites-le franchement et montrez ce que vous avez : un relevé bancaire, une fiche de paie, une attestation de bourse ou la preuve de votre compte bloqué. Vous pouvez demander gratuitement la copie de vos données SCHUFA, mais un bailleur n'a pas le droit d'exiger cette copie, car elle en dit bien plus que nécessaire.",
  },
  "faq-kvr-1": {
    question: "Qu'est-ce que le KVR ?",
    answer:
      "Le KVR (Kreisverwaltungsreferat) est le service de la ville qui gère l'essentiel de vos démarches. Deux de ses bureaux vous concernent. Le Bürgerbüro enregistre votre adresse, sur six sites. La Servicestelle für Zuwanderung und Einbürgerung, que beaucoup appellent encore Ausländerbehörde, s'occupe des titres de séjour à la Ruppertstraße 19. Si vous habitez hors de la ville, par exemple à Garching, le KVR n'est pas votre service : vous vous déclarez dans votre commune, et le Landratsamt München s'occupe de votre titre.",
  },
  "faq-kvr-2": {
    question: "Comment prendre rendez-vous au Bürgerbüro pour mon Anmeldung ?",
    answer:
      "En ligne, sur la page de rendez-vous de la ville, stadt.muenchen.de. Vous pouvez choisir n'importe lequel des six Bürgerbüros, pas seulement le plus proche, et on n'y entre pas sans rendez-vous. Si rien n'est libre dans vos deux semaines, réservez le premier créneau que vous voyez et surveillez les annulations.",
  },
  "faq-kvr-3": {
    question: "Que se passe-t-il si je dépasse le délai de 14 jours pour l'Anmeldung ?",
    answer:
      "Une déclaration tardive est une infraction administrative, passible d'une amende allant jusqu'à 1 000 euros. Déclarez-vous dès que possible et n'attendez pas davantage. Si aucun rendez-vous n'était libre à temps, gardez une capture d'écran ou la confirmation de réservation qui montre que vous avez essayé.",
  },
  "faq-kvr-4": {
    question: "Quels documents faut-il pour l'Anmeldung ?",
    answer:
      "Deux choses : un passeport ou une carte d'identité en cours de validité pour chaque personne à déclarer, et la Wohnungsgeberbestätigung signée par votre bailleur. Le formulaire de déclaration (Meldeschein) est facultatif, mais le remplir à l'avance fait gagner du temps. S'il vous manque l'attestation du bailleur, apportez la déclaration de la ville qui explique pourquoi et remettez l'attestation signée dans les deux semaines. Un contrat de location ne la remplace pas.",
  },
  "faq-kvr-5": {
    question: "Qu'est-ce qu'une Wohnungsgeberbestätigung ?",
    answer:
      "C'est l'attestation écrite que vous avez bien emménagé. La personne qui vous loge doit la signer dans les deux semaines suivant l'emménagement : le propriétaire, la gérance ou le locataire principal qui vous loue la chambre. Demandez-la dès la signature du contrat. En cas de refus ou de retard, vous pouvez quand même vous déclarer à Munich avec la déclaration de la ville sur l'attestation manquante. Vous avez ensuite deux semaines pour remettre l'attestation signée. Prévenez donc le bureau si le propriétaire refuse toujours.",
  },
  "faq-kvr-6": {
    question: "Comment demander un titre de séjour étudiant ?",
    answer:
      "En ligne, sans rendez-vous. 1) Déclarez d'abord votre adresse. 2) Remplissez le formulaire en ligne de la ville pour un titre de séjour pour études et envoyez vos documents. 3) Enregistrez la confirmation affichée : elle prouve que votre séjour reste légal en attendant la décision. 4) Attendez que le service vous envoie un rendez-vous. Faites la demande avant la fin de votre visa ou de votre titre actuel.",
  },
  "faq-kvr-7": {
    question: "Quels documents faut-il pour un titre de séjour ?",
    answer: `Le formulaire de demande complété, votre passeport valide, une photo biométrique numérique, votre lettre d'admission ou certificat d'inscription, une preuve d'assurance maladie valable au moins un an et une preuve de financement. Pour une première demande, c'est le plus souvent un compte bloqué de ${f.blockedAccount} euros. Une bourse, l'engagement d'un garant (Verpflichtungserklärung) ou une déclaration notariée de vos parents conviennent aussi. Ajoutez votre visa d'entrée si vous en aviez besoin.`,
  },
  "faq-kvr-8": {
    question: "Combien de temps faut-il pour un titre de séjour, et combien coûte-t-il ?",
    answer: `Le traitement peut durer jusqu'à 10 mois, et la TUM dit à ses étudiants de compter environ un an. Faites donc la demande le plus tôt possible. Un premier titre coûte ${f.permitFirst} euros. Une prolongation coûte ${f.permitExtension} euros, ou ${f.permitShortExtension} euros si elle est de trois mois au plus. C'est gratuit si votre bourse vient de fonds publics allemands, d'une fondation allemande ou d'un programme financé par l'UE. À Munich, un titre étudiant est en général accordé pour trois ans, ou pour la durée de vos études si elle est plus courte.`,
  },
  "faq-kvr-9": {
    question: "Qu'est-ce qu'une Fiktionsbescheinigung ?",
    answer:
      "C'est un papier qui indique que votre séjour est considéré comme légal pendant l'examen de votre demande. Si vous avez fait votre demande à temps à Munich, la confirmation à enregistrer après l'envoi du formulaire en ligne précise déjà que votre ancien visa ou titre reste valable et que vous pouvez continuer à travailler comme avant. Ne voyagez pas avec cette seule confirmation. Si votre visa ou titre a expiré, il vous faut la Fiktionsbescheinigung elle-même pour revenir, et l'une de ses formes (§ 81, al. 3, pour les personnes entrées sans visa) ne permet pas du tout le retour. Demandez-la à l'office bien avant de réserver. La loi l'oblige à vous en donner une.",
  },
  "faq-kvr-10": {
    question: "Quand faut-il prolonger mon titre de séjour ?",
    answer:
      "Avant son expiration, c'est la seule règle stricte. Il n'existe pas de délai minimum officiel, mais le traitement peut prendre jusqu'à 10 mois : la TUM conseille à ses étudiants de faire la demande un an à l'avance. Il vous faut un certificat d'inscription à jour, une nouvelle preuve de financement et une preuve d'assurance maladie, ainsi que votre relevé de notes à partir du 4e semestre. Si vous déposez la demande trop tard, vous perdez la protection automatique qui maintient votre séjour légal.",
  },
  "faq-kvr-11": {
    question: "Mon dossier de séjour est urgent. Que faire ?",
    answer:
      "Si votre titre est sur le point d'expirer, envoyez la demande en ligne maintenant au lieu d'attendre un dossier parfait. La confirmation protège votre séjour à partir de ce moment. Pour une urgence prouvée, comme un voyage urgent ou un emploi que vous perdriez, la ville a un service d'urgence pour étudiants et diplômés. Il faut un rendez-vous, la réservation est gratuite, et vous devez apporter une preuve. Commencer un nouvel emploi n'est pas une urgence. Pour le reste, écrivez avec le formulaire de contact de la Servicestelle ou appelez le +49 89 233-96010.",
  },
  "faq-kvr-12": {
    question: "Dois-je me déclarer si je loge dans un endroit provisoire ?",
    answer:
      "Cela dépend du type de logement. Un hôtel ou une auberge ne compte pas comme un emménagement : si vous n'êtes déclaré nulle part ailleurs en Allemagne, vous ne devez vous déclarer que si le séjour dépasse trois mois. Si vous vous installez à Munich, une sous-location ou un meublé pour quelques mois compte en revanche. Les 14 jours commencent donc le jour de l'emménagement, même si vous pensez bientôt déménager. Seules les personnes qui vivent normalement à l'étranger et ne sont ici que pour un temps, sans s'installer, ont trois mois.",
  },
  "faq-kvr-13": {
    question: "Comment contacter le service de l'immigration ?",
    answer:
      "Si vous êtes déclaré dans la ville, c'est la Servicestelle für Zuwanderung und Einbürgerung, qui fait partie du KVR. Elle se trouve à la Ruppertstraße 19, 80337 Munich, entrée C, uniquement sur rendez-vous. Le numéro est le +49 89 233-96010, et sa page sur stadt.muenchen.de propose un formulaire de contact. Si vous êtes déclaré à Garching ou dans une autre commune de l'arrondissement de Munich, contactez le Landratsamt München. Pour déclarer votre adresse, c'est au Bürgerbüro qu'il faut aller.",
  },
  "faq-health-1": {
    question: "Me faut-il une assurance maladie avant de m'inscrire à l'université ?",
    answer:
      "Oui. Avant de vous inscrire, votre université doit recevoir un avis numérique envoyé par une caisse d'assurance maladie publique allemande. Vous ne remettez aucun papier : vous demandez à une caisse comme TK, AOK ou Barmer d'envoyer cet avis, au moins deux semaines avant le début du semestre. C'est aussi le cas si vous avez une assurance privée ou une assurance d'un autre pays de l'UE.",
  },
  "faq-health-2": {
    question: "Combien coûte l'assurance maladie étudiante ?",
    answer:
      "Le tarif étudiant est de 87,38 euros par mois pour l'assurance maladie, plus la cotisation supplémentaire propre à chaque caisse (Zusatzbeitrag), et de 30,78 euros pour l'assurance dépendance, ou 38,48 euros dès janvier 2027 si vous avez 23 ans ou plus et pas d'enfant. Au total, comptez environ 140 à 160 euros par mois selon la caisse.",
  },
  "faq-health-3": {
    question: "J'ai besoin d'un médecin la nuit ou le week-end. Qui appeler ?",
    answer:
      "Appelez le 112 si une vie peut être en danger. Si le problème ne peut pas attendre l'ouverture du cabinet mais n'est pas vital, appelez le 116117, le service médical de garde, joignable à toute heure. La ligne est en allemand : faites-vous aider ou utilisez les pages en anglais de 116117.de. En cas de crise psychique, appelez les Krisendienste Bayern au 0800 655 3000, gratuit, jour et nuit, avec des interprètes pour plus de 120 langues.",
  },
  "faq-uni-1": {
    question: "Le ticket semestriel existe-t-il encore ?",
    answer: `Non. Il a pris fin avec le semestre d'hiver 2023/24, et votre carte d'étudiant n'est pas un titre de transport. À la place, les étudiants en Bavière peuvent prendre le Deutschlandticket à tarif réduit (Bayerisches Ermäßigungsticket), à ${f.studentTicket} euros par mois dès janvier 2027 (43 euros avant). C'est un abonnement mensuel valable dans les transports locaux et régionaux de toute l'Allemagne. Il se commande en ligne, par exemple auprès de MVG, avec un certificat de scolarité de moins de deux mois, et vous en envoyez un nouveau tous les six mois. Le Deutschlandticket normal coûte ${f.deutschlandticket} euros dès janvier 2027.`,
  },
  "faq-uni-2": {
    question: "Quand faut-il m'inscrire à l'université ?",
    answer:
      "Dès que vous avez votre lettre d'admission, et avant la date limite qui y figure. Il vous faut l'avis de l'assurance maladie, vos diplômes et le paiement des frais de semestre à temps. L'Anmeldung n'est pas une condition pour l'inscription : ne l'attendez pas.",
  },
  "faq-uni-4": {
    question: "Les études à Munich sont-elles gratuites pour les étudiants hors UE ?",
    answer: `À la LMU, les cursus ordinaires sont sans frais de scolarité. La TUM en demande aux étudiants hors UE qui ont commencé au semestre d'hiver 2024/25 ou après : en général 2 000 ou 3 000 euros par semestre en licence (Bachelor) et 4 000 ou 6 000 euros en master. Les tarifs des nouveaux étudiants augmentent à partir du semestre d'hiver 2027/28. La Hochschule München demande aux étudiants hors UE inscrits pour la première fois au semestre d'hiver 2026/27 ou après 500 euros par semestre en Bachelor et 700 euros en master. Il existe des exonérations et des bourses avec leurs propres délais : consultez la page de votre cursus. Tout le monde paie aussi les frais de semestre, ${f.semesterFee} euros dans les trois établissements.`,
  },
  "faq-uni-3": {
    question: "Qu'est-ce que le Studierendenwerk ?",
    answer:
      "Le Studierendenwerk München Oberbayern s'occupe de la vie étudiante en dehors des cours : la Mensa (restaurants universitaires), les résidences, le BAföG (aide publique aux étudiants) et des conseils gratuits sur les questions sociales, juridiques et psychologiques. Vos frais de semestre y contribuent, alors profitez-en.",
  },
  "faq-food-1": {
    question: "Où trouver de la viande halal à Munich ?",
    answer:
      "Commencez autour de la Hauptbahnhof (gare centrale), où les commerces turcs et arabes sont proches les uns des autres. Notre carte recense des boucheries et épiceries halal dans toute la ville, et vous pouvez filtrer par catégorie.",
  },
  "faq-food-2": {
    question: "Y a-t-il des restaurants marocains à Munich ?",
    answer:
      "Oui. Ouvrez la carte et filtrez par restaurants pour voir les adresses marocaines et nord-africaines que nous connaissons. S'il manque votre préférée, dites-le-nous dans la communauté.",
  },
  "faq-food-3": {
    question: "Où trouver des épices et des produits marocains ?",
    answer:
      "Les épiceries turques et arabes ont en général du couscous, du ras el hanout et la plupart des épices. Regardez les épiceries sur notre carte, en commençant autour de la Hauptbahnhof.",
  },
  "faq-career-1": {
    question: "Les étudiants internationaux peuvent-ils travailler en Allemagne ?",
    answer: `Oui. Les étudiants de l'UE travaillent sans restriction. Hors UE, avec un titre de séjour étudiant, vous pouvez travailler ${f.workDays} jours complets ou ${f.workHalfDays} demi-journées par année civile (§ 16b (3) AufenthG). Un jour de quatre heures au maximum est une demi-journée. Vous pouvez aussi compter par semaine : une semaine de 20 heures au maximum pendant les cours, ou toute semaine pendant les vacances universitaires, compte alors pour 2,5 jours. Les emplois étudiants dans votre université (HiWi, tuteur) et les stages obligatoires ne comptent pas. Pour travailler davantage, il faut d'abord l'autorisation de l'office des étrangers.`,
  },
  "faq-career-2": {
    question: "Qu'est-ce qu'un Werkstudent ?",
    answer: `Un étudiant salarié à temps partiel : 20 heures par semaine au maximum pendant les cours, davantage pendant les vacances. En échange, rien n'est prélevé sur votre salaire pour l'assurance maladie, dépendance ou chômage, seulement pour la retraite. Pour les étudiants hors UE, l'emploi compte aussi dans la limite de ${f.workDays} jours du titre de séjour, même pendant les vacances. À 20 heures par semaine, il prend 2,5 jours par semaine au maximum. Vous restez donc sous la limite toute l'année.`,
  },
  "faq-career-5": {
    question: "Quel est le salaire minimum, et combien puis-je gagner avec un mini-job ?",
    answer: `Le salaire minimum est de 13,90 euros de l'heure en 2026 et passe à ${f.minimumWage} euros le 1er janvier 2027. Le plafond du mini-job augmente avec lui, de 603 à ${f.miniJob} euros par mois en moyenne. Jusqu'à ce plafond, il n'y a en général ni impôt ni cotisations prélevés sur votre salaire, à part la retraite, dont vous pouvez demander à être dispensé.`,
  },
  "faq-career-3": {
    question: "Comment trouver un job étudiant à Munich ?",
    answer:
      "Cherchez « Werkstudent München » sur LinkedIn, StepStone et Indeed, et consultez le portail emploi de votre université, où les employeurs cherchent justement des étudiants. Les pages carrière des entreprises et les salons de l'emploi valent aussi la peine. Même des bases en allemand élargissent beaucoup le choix.",
  },
  "faq-career-4": {
    question: "Mon diplôme marocain est-il reconnu en Allemagne ?",
    answer:
      "Cherchez-le d'abord dans anabin (anabin.kmk.org), la base de données officielle des diplômes et universités étrangers. Si un employeur ou une administration veut une preuve, vous pouvez demander une attestation de comparabilité (Zeugnisbewertung) à la ZAB, l'office central pour l'enseignement étranger. Pour poursuivre des études, c'est l'université qui décide : contactez son service des admissions.",
  },
  "faq-apps-1": {
    question: "Quelles applications me faut-il à Munich ?",
    answer:
      "Pour commencer : la MVV-App ou MVGO pour les transports, DB Navigator pour les trains, l'application de votre banque, celle de votre caisse d'assurance maladie, et DeepL pour les lettres en allemand. Doctolib est pratique pour prendre rendez-vous chez le médecin, et la plupart des colocations et groupes d'étudiants discutent sur WhatsApp.",
  },
  "faq-apps-2": {
    question: "Comment acheter des titres de transport ?",
    answer: `Dans la MVV-App, MVGO ou DB Navigator, ou aux automates de chaque station. Si vous voyagez presque tous les jours, le Deutschlandticket est en général plus avantageux : 63 euros par mois jusqu'à fin 2026, puis ${f.deutschlandticket} euros, et moins cher pour les étudiants en Bavière. Un ticket papier acheté à l'automate doit souvent être composté avant le trajet.`,
  },
  "faq-apps-3": {
    question: "Puis-je ouvrir un compte bancaire sans adresse fixe ?",
    answer:
      "Oui. Toute personne en séjour légal dans l'UE a droit à un compte de base (Basiskonto), même sans adresse fixe, et la banque doit le proposer dans les dix jours ouvrables suivant une demande complète (§ 31 ZKG). Apportez votre passeport, car une Fiktionsbescheinigung n'est pas acceptée comme pièce d'identité. Pour leurs comptes habituels, beaucoup de banques demandent quand même votre attestation de domicile. C'est donc plus simple une fois l'Anmeldung faite.",
  },
  "faq-apps-4": {
    question: "J'ai reçu une lettre sur le Rundfunkbeitrag. Dois-je payer ?",
    answer: `Oui, elle est authentique. La redevance audiovisuelle est de ${f.broadcastingFee} euros par mois et par logement, pas par personne, que vous ayez une télévision ou non. En colocation, une seule personne paie et les autres indiquent son numéro de cotisant. En résidence étudiante, une chambre qui donne sur un couloir commun ouvert à tous compte comme un logement à part. Si vous recevez le BAföG, vous pouvez demander une exonération.`,
  },
};
