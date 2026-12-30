/** Section IDs keep the same meaning across translations and old deep links.
 * Only routes imply an order. Topics switch between answers, while a directory
 * starts with a choice and never guesses which situation applies. */
export type GuideMode = "route" | "topics" | "directory";

interface GuidePlan {
  mode: GuideMode;
  papers?: string;
  /** Getting the documents ready does not complete the submission itself. */
  confirmSubmission?: boolean;
  /** Read the comparison or instructions before preparing documents. */
  detailsFirst?: boolean;
  /** Dated change ID to the section that explains its impact. */
  changes?: Record<string, string>;
  action?: string;
  /** Put the most time-sensitive section within reach before the menu. */
  priority?: string;
  /** Surface existing resources at the point where they are used. */
  tools?: Record<string, string[]>;
  example?: string;
  next?: string;
}

export const plans: Record<string, GuidePlan> = {
  "find-a-room": {
    changes: { "rent-index-2027": "the-munich-market" },
    mode: "topics",
    action: "student-residences",
    tools: { "where-to-search": ["res-apartment-2", "res-apartment-1", "res-room-private"] },
    next: "rental-application",
  },
  "rental-application": {
    detailsFirst: true,
    mode: "topics",
    papers: "your-application",
    example: "first-message",
    tools: { "no-schufa": ["res-apartment-4"] },
    next: "rental-viewing-and-scams",
  },
  "rental-viewing-and-scams": {
    mode: "topics",
    priority: "rental-scam-signs",
    tools: { "rental-scam-signs": ["res-viewing-police"], "when-to-pay": ["res-apartment-5"] },
    next: "rental-contract",
  },
  "rental-contract": {
    changes: { "rent-reform": "your-rental-contract" },
    mode: "topics",
    papers: "moving-in",
    tools: { "rent-brake": ["res-contract-calculator"], "problems-and-help": ["res-apartment-5"] },
    next: "register-address",
  },
  "first-30-days-munich": {
    detailsFirst: true,
    mode: "route",
    papers: "before-you-land",
    action: "register-address",
    tools: { "free-help": ["res-first-1", "res-first-2", "res-first-3"] },
  },
  "register-address": {
    mode: "route",
    action: "the-appointment",
    papers: "what-you-need",
    tools: { "what-you-need": ["res-anmeldung-2"] },
    next: "registration-documents-and-tax-id",
  },
  "registration-exceptions": {
    mode: "directory",
    action: "landlord-refuses",
    papers: "landlord-refuses",
    tools: { "landlord-refuses": ["res-exceptions-contact", "res-anmeldung-2"] },
  },
  "registration-documents-and-tax-id": {
    mode: "topics",
    action: "meldebescheinigung",
    tools: { "after-registration": ["res-documents-taxid"] },
  },
  "student-permit-first-application": {
    mode: "route",
    papers: "documents-needed",
    action: "application-process",
    tools: { "which-office": ["res-permit-1", "res-permit-county"] },
    next: "permit-pending-travel",
  },
  "student-permit-renewal": {
    mode: "route",
    action: "renewing-permit",
    papers: "renewal-papers",
    confirmSubmission: true,
    tools: { "renewing-permit": ["res-permit-county"] },
    next: "permit-pending-travel",
  },
  "permit-pending-travel": {
    mode: "topics",
    priority: "urgent-travel",
    papers: "get-fiktionsbescheinigung",
    tools: {
      "urgent-travel": ["res-travel-emergency"],
      "which-proof": ["res-travel-law"],
      "get-fiktionsbescheinigung": ["res-travel-faq"],
    },
  },
  "student-visa-and-next-steps": {
    mode: "topics",
    tools: { "permit-types": ["res-visa-law"], "after-your-degree": ["res-visa-jobsearch"] },
    next: "stay-after-graduation",
  },
  "change-or-leave-studies": {
    mode: "directory",
    action: "check-your-permit",
    papers: "change-course",
    priority: "after-exmatriculation",
    tools: {
      "about-to-fail": ["res-change-2"],
      "after-exmatriculation": ["res-change-1"],
      "get-advice": ["res-change-3"],
    },
  },
  "student-health-insurance": {
    changes: { "care-rate-2027": "what-it-costs", "pharmacy-2027": "seeing-a-doctor" },
    mode: "directory",
    priority: "emergencies",
    papers: "before-you-enrol",
    action: "what-it-costs",
    tools: {
      "seeing-a-doctor": ["res-insurance-2"],
      emergencies: ["res-insurance-3", "res-insurance-4"],
    },
  },
  "university-enrollment": {
    detailsFirst: true,
    changes: { "tum-tuition-2027": "tuition" },
    mode: "topics",
    papers: "enrol-steps",
    tools: {
      "enrol-steps": ["res-enrol-tum", "res-enrol-lmu"],
      "enrollment-and-id": ["res-enrol-lmu-renew"],
      tuition: ["res-enrol-tuition"],
    },
    next: "university-courses-and-exams",
  },
  "student-deutschlandticket": {
    changes: { "ticket-2027": "semester-ticket" },
    mode: "route",
    papers: "order-ticket",
    confirmSubmission: true,
    action: "order-ticket",
    tools: { "semester-ticket": ["res-student-4"] },
  },
  "university-courses-and-exams": {
    mode: "topics",
    tools: { "course-portals": ["res-exams-campuslmu"], "exam-registration": ["res-exams-cit"] },
  },
  "university-campus-services": {
    mode: "directory",
    example: "office-hours",
    tools: { "student-services": ["res-student-3", "res-student-1", "res-student-2"] },
  },
  "werkstudent-application": {
    mode: "route",
    papers: "german-application",
    confirmSubmission: true,
    tools: {
      "where-to-find-jobs": ["res-werk-2", "res-werk-3"],
      "job-interview": ["res-werk-1"],
    },
    next: "student-work-rules",
  },
  "student-work-rules": {
    detailsFirst: true,
    mode: "topics",
    papers: "working-as-student",
    tools: { "ask-first": ["res-permit-4", "res-rules-tk"] },
  },
  "student-pay-and-taxes": {
    detailsFirst: true,
    changes: { "minimum-wage-2027": "mini-job-or-werkstudent" },
    mode: "topics",
    papers: "taxes-and-insurance",
    tools: { "mini-job-or-werkstudent": ["res-pay-minijob", "res-pay-wage"] },
    next: "first-tax-return",
  },
  "stay-after-graduation": {
    changes: { "blue-card-2027": "blue-card" },
    mode: "directory",
    papers: "job-search-permit",
    action: "job-search-permit",
    tools: {
      "blue-card": ["res-graduate-1"],
      "choose-permit": ["res-graduate-2"],
      "job-search-permit": ["res-graduate-3"],
    },
  },
  "first-tax-return": {
    changes: { "allowance-2027": "worth-it" },
    mode: "route",
    papers: "collect-papers",
    action: "file-with-elster",
    tools: { deadlines: ["res-tax-2"] },
  },
  "letters-contracts-scams": {
    detailsFirst: true,
    mode: "directory",
    priority: "debt-letters",
    papers: "leave-munich",
    tools: {
      "broadcasting-fee": ["res-letters-1"],
      contracts: ["res-letters-2"],
      "spot-scams": ["res-letters-3"],
    },
  },
  "public-transport-apps": {
    changes: { "tickets-2027": "which-ticket", "u-bahn-2027": "transport-apps" },
    mode: "topics",
    tools: { "transport-apps": ["res-apps-1", "res-apps-5"] },
    next: "student-deutschlandticket",
  },
  "banking-and-transfers": {
    detailsFirst: true,
    mode: "topics",
    papers: "banking-apps",
    tools: {
      "banking-apps": ["res-bank-compare", "res-bank-n26"],
      "basic-account": ["res-bank-bafin"],
      "send-money-home": ["res-bank-wise"],
    },
  },
  "mobile-and-communication": {
    mode: "topics",
    tools: { "coverage-check": ["res-mobile-map"] },
  },
  "daily-life-apps": {
    mode: "topics",
    tools: { "admin-and-study": ["res-apps-4"] },
  },
};
