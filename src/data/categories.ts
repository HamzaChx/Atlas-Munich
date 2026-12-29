import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: 1,
    key: "rent-housing",
    title: "Rent & Housing",
    description:
      "Finding a flat, what a landlord may ask, rental contracts, and how to avoid scams.",
    icon: "Home",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    key: "kvr-residence",
    title: "KVR & Residence Permit",
    description:
      "Your first 30 days, registering your address (Anmeldung), residence permits, and changing your studies.",
    icon: "FileText",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 6,
    key: "health-insurance",
    title: "Health & Insurance",
    description:
      "Student health insurance, finding a doctor, on-call numbers, and mental health support.",
    icon: "HeartPulse",
    color: "from-teal-500 to-cyan-500",
  },
  {
    id: 3,
    key: "university-life",
    title: "University Life",
    description:
      "Fees, student card, transport ticket, course registration, libraries, and where to get help.",
    icon: "GraduationCap",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    key: "career",
    title: "Career & Jobs",
    description:
      "Student jobs, staying after graduation, the EU Blue Card, and your first tax return.",
    icon: "Briefcase",
    color: "from-rose-500 to-pink-500",
  },
  {
    id: 5,
    key: "useful-apps",
    title: "Everyday Life & Apps",
    description:
      "Letters, contracts and scams, plus the apps for transport, banking and daily life.",
    icon: "Smartphone",
    color: "from-indigo-500 to-violet-500",
  },
];

export function getCategoryByKey(key: string): Category | undefined {
  return categories.find((c) => c.key === key);
}

export function getCategoryById(id: number): Category | undefined {
  return categories.find((c) => c.id === id);
}
