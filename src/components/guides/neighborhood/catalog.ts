import {
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Clock,
  FileCheck,
  Files,
  GitFork,
  GraduationCap,
  HeartPulse,
  House,
  IdCard,
  KeyRound,
  Landmark,
  Luggage,
  Mail,
  MailOpen,
  PhoneCall,
  Pin,
  Plane,
  QrCode,
  Receipt,
  Search,
  ShieldAlert,
  ShoppingBag,
  Smartphone,
  Store,
  Ticket,
} from "lucide-react";
import type { CategoryKey } from "@/types";

export interface RoomStation {
  readonly id: string;
  readonly Icon: typeof House;
  readonly guides: readonly string[];
}

export const buildings = [
  {
    key: "rent-housing",
    theme: "flat",
    color: "#8f4735",
    tint: "#f7e5d7",
    Icon: House,
    position: [-9.7, 2.67],
    marker: 4.83,
    stations: [
      { id: "find-a-room", Icon: Search, guides: ["find-a-room"] },
      { id: "rental-application", Icon: FileCheck, guides: ["rental-application"] },
      { id: "rental-viewing-and-scams", Icon: ShieldAlert, guides: ["rental-viewing-and-scams"] },
      { id: "rental-contract", Icon: KeyRound, guides: ["rental-contract"] },
    ],
  },
  {
    key: "kvr-residence",
    theme: "civic",
    color: "#5b4e83",
    tint: "#eee8fa",
    Icon: Landmark,
    position: [0.1, -6.73],
    marker: 6.76,
    stations: [
      { id: "first-30-days-munich", Icon: Luggage, guides: ["first-30-days-munich"] },
      {
        id: "anmeldung-registration",
        Icon: Files,
        guides: ["register-address", "registration-exceptions"],
      },
      {
        id: "registration-documents-and-tax-id",
        Icon: MailOpen,
        guides: ["registration-documents-and-tax-id"],
      },
      {
        id: "student-permit-application",
        Icon: IdCard,
        guides: ["student-permit-first-application", "student-permit-renewal"],
      },
      {
        id: "permit-travel-and-next",
        Icon: Plane,
        guides: ["permit-pending-travel", "student-visa-and-next-steps"],
      },
      { id: "change-or-leave-studies", Icon: GitFork, guides: ["change-or-leave-studies"] },
    ],
  },
  {
    key: "health-insurance",
    theme: "clinic",
    color: "#2b6b57",
    tint: "#e1eee3",
    Icon: HeartPulse,
    position: [8.8, -5.75],
    marker: 3.18,
    stations: [
      { id: "student-health-insurance", Icon: PhoneCall, guides: ["student-health-insurance"] },
    ],
  },
  {
    key: "university-life",
    theme: "lecture",
    color: "#76551d",
    tint: "#f5ebce",
    Icon: GraduationCap,
    position: [-8.8, -6.4],
    marker: 4.38,
    stations: [
      { id: "university-enrollment", Icon: IdCard, guides: ["university-enrollment"] },
      {
        id: "university-courses-and-exams",
        Icon: CalendarDays,
        guides: ["university-courses-and-exams"],
      },
      { id: "student-deutschlandticket", Icon: QrCode, guides: ["student-deutschlandticket"] },
      { id: "university-campus-services", Icon: BookOpen, guides: ["university-campus-services"] },
    ],
  },
  {
    key: "career",
    theme: "loft",
    color: "#395782",
    tint: "#e6edf9",
    Icon: BriefcaseBusiness,
    position: [8.7, 2.3],
    marker: 4.7,
    stations: [
      { id: "werkstudent-application", Icon: Pin, guides: ["werkstudent-application"] },
      { id: "student-work-rules", Icon: Clock, guides: ["student-work-rules"] },
      { id: "pay-and-taxes", Icon: Receipt, guides: ["student-pay-and-taxes", "first-tax-return"] },
      { id: "stay-after-graduation", Icon: GraduationCap, guides: ["stay-after-graduation"] },
    ],
  },
  {
    key: "useful-apps",
    theme: "market",
    color: "#466834",
    tint: "#e9efd9",
    Icon: Store,
    position: [0.18, 3.83],
    marker: 2.64,
    stations: [
      { id: "letters-contracts-scams", Icon: Mail, guides: ["letters-contracts-scams"] },
      { id: "public-transport-apps", Icon: Ticket, guides: ["public-transport-apps"] },
      { id: "daily-life-apps", Icon: ShoppingBag, guides: ["daily-life-apps"] },
      { id: "mobile-and-communication", Icon: Smartphone, guides: ["mobile-and-communication"] },
      { id: "banking-and-transfers", Icon: Landmark, guides: ["banking-and-transfers"] },
    ],
  },
] as const satisfies readonly {
  key: CategoryKey;
  theme: string;
  color: string;
  tint: string;
  Icon: typeof House;
  position: readonly [number, number];
  marker: number;
  stations: readonly RoomStation[];
}[];

export const stationIds = new Set<string>(
  buildings.flatMap(({ stations }) => stations.map(({ id }) => id))
);

export const objectIcons = new Map<string, typeof House>(
  buildings.flatMap(({ stations }) =>
    stations.flatMap(({ id, Icon, guides }) => [
      [id, Icon] as const,
      ...guides.map((slug) => [slug, Icon] as const),
    ])
  )
);

export function findStationTopic(key: string): CategoryKey | null {
  for (const building of buildings) {
    if (
      building.stations.some(
        (station) => station.id === key || (station.guides as readonly string[]).includes(key)
      )
    ) {
      return building.key;
    }
  }
  return null;
}
