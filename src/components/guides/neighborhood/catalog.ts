import {
  Archive,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Files,
  GraduationCap,
  HeartPulse,
  House,
  KeyRound,
  Landmark,
  Mail,
  MailOpen,
  Pin,
  Store,
  Ticket,
} from "lucide-react";
import type { CategoryKey } from "@/types";

export const buildings = [
  {
    key: "rent-housing",
    theme: "flat",
    color: "#8f4735",
    tint: "#f7e5d7",
    Icon: House,
    position: [-9.7, 2.67],
    marker: 4.83,
  },
  {
    key: "kvr-residence",
    theme: "civic",
    color: "#5b4e83",
    tint: "#eee8fa",
    Icon: Landmark,
    position: [0.1, -6.73],
    marker: 6.76,
  },
  {
    key: "health-insurance",
    theme: "clinic",
    color: "#2b6b57",
    tint: "#e1eee3",
    Icon: HeartPulse,
    position: [8.8, -5.75],
    marker: 3.18,
  },
  {
    key: "university-life",
    theme: "lecture",
    color: "#76551d",
    tint: "#f5ebce",
    Icon: GraduationCap,
    position: [-8.8, -6.4],
    marker: 4.38,
  },
  {
    key: "career",
    theme: "loft",
    color: "#395782",
    tint: "#e6edf9",
    Icon: BriefcaseBusiness,
    position: [8.7, 2.3],
    marker: 4.7,
  },
  {
    key: "useful-apps",
    theme: "market",
    color: "#466834",
    tint: "#e9efd9",
    Icon: Store,
    position: [0.18, 3.83],
    marker: 2.64,
  },
] as const satisfies readonly {
  key: CategoryKey;
  theme: string;
  color: string;
  tint: string;
  Icon: typeof House;
  position: readonly [number, number];
  marker: number;
}[];

export const objectIcons = new Map([
  ["find-apartment-munich", KeyRound],
  ["first-30-days-munich", MailOpen],
  ["anmeldung-city-registration", Files],
  ["residence-permit-students", BookOpen],
  ["change-or-leave-studies", Archive],
  ["student-health-insurance", HeartPulse],
  ["student-life-munich", CalendarDays],
  ["find-werkstudent-job", Pin],
  ["stay-after-graduation", BriefcaseBusiness],
  ["first-tax-return", Archive],
  ["letters-contracts-scams", Mail],
  ["essential-apps-munich", Ticket],
]);

export const arrivalStops = [
  { id: "housing", slug: "find-apartment-munich", documents: ["cover-letter", "job-or-enrolment"] },
  {
    id: "insurance",
    slug: "student-health-insurance",
    documents: ["passport", "admission", "address"],
  },
  {
    id: "registration",
    slug: "anmeldung-city-registration",
    documents: ["valid-id", "wohnungsgeberbestaetigung"],
  },
  { id: "banking", slug: "essential-apps-munich", documents: ["passport", "registration"] },
  {
    id: "university",
    slug: "student-life-munich",
    documents: ["admission", "certificates", "fee"],
  },
  {
    id: "permit",
    slug: "residence-permit-students",
    documents: ["passport", "admission", "health-insurance"],
  },
  { id: "post", slug: "letters-contracts-scams", documents: ["letters", "contracts"] },
] as const;
