import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  CalendarClock,
  Clock,
  CreditCard,
  FileCheck,
  FileQuestion,
  FileSignature,
  FileText,
  GraduationCap,
  House,
  Hotel,
  IdCard,
  KeyRound,
  Landmark,
  Library,
  MailOpen,
  MessageSquare,
  Plane,
  Search,
  ShieldAlert,
  ShoppingBasket,
  Smartphone,
  Ticket,
  TrainFront,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { ChecklistProgress } from "@/components/shared/ChecklistProgress";
import { Link } from "@/i18n/navigation";
import { neededPapers } from "@/lib/guide-text";
import type { Guide } from "@/types";
import { plans } from "./plans";

const menus: Record<string, [string, string, LucideIcon][]> = {
  "find-apartment-munich": [
    ["find", "find-a-room", Search],
    ["apply", "rental-application", MessageSquare],
    ["view", "rental-viewing-and-scams", House],
    ["scam", "rental-viewing-and-scams#rental-scam-signs", ShieldAlert],
    ["lease", "rental-contract", FileSignature],
    ["keys", "rental-contract#moving-in", KeyRound],
  ],
  "anmeldung-city-registration": [
    ["moved", "register-address", House],
    ["booked", "register-address#what-you-need", CalendarCheck],
    ["missing", "registration-exceptions#landlord-refuses", FileQuestion],
    ["temporary", "registration-exceptions#temporary-housing", Hotel],
    ["registered", "registration-documents-and-tax-id", MailOpen],
  ],
  "residence-permit-students": [
    ["first", "student-permit-first-application", IdCard],
    ["renew", "student-permit-renewal", CalendarClock],
    ["waiting", "permit-pending-travel#which-proof", FileCheck],
    ["travel", "permit-pending-travel#urgent-travel", Plane],
    ["visa", "student-visa-and-next-steps", FileQuestion],
  ],
  "student-life-munich": [
    ["enrol", "university-enrollment", GraduationCap],
    ["fees", "university-enrollment#tuition", Wallet],
    ["ticket", "student-deutschlandticket", Ticket],
    ["courses", "university-courses-and-exams", BookOpen],
    ["campus", "university-campus-services", Library],
  ],
  "find-werkstudent-job": [
    ["jobs", "werkstudent-application", BriefcaseBusiness],
    ["cv", "werkstudent-application#german-application", FileText],
    ["interview", "werkstudent-application#job-interview", Users],
    ["hours", "student-work-rules", Clock],
    ["pay", "student-pay-and-taxes", Banknote],
  ],
  "essential-apps-munich": [
    ["transport", "public-transport-apps", TrainFront],
    ["bank", "banking-and-transfers", Landmark],
    ["transfer", "banking-and-transfers#send-money-home", CreditCard],
    ["phone", "mobile-and-communication", Smartphone],
    ["daily", "daily-life-apps", ShoppingBasket],
  ],
};

export function Situations({ guide, tasks }: { guide: Guide; tasks: Guide[] }) {
  const t = useTranslations("guidePage");
  const menu =
    menus[guide.slug] ??
    tasks.map((task): [string, string, LucideIcon] => ["", task.slug, FileText]);
  return (
    <section>
      <h2 className="display-section mb-4">{t("journey.question")}</h2>
      <ul className="divide-y divide-border border-y border-border">
        {menu.map(([key, path, Icon]) => {
          const [slug, anchor] = path.split("#");
          const task = tasks.find((entry) => entry.slug === slug)!;
          const papers = plans[slug]?.papers;
          const showProgress =
            papers &&
            (anchor === papers ||
              (!anchor && !menu.some(([, url]) => url === `${slug}#${papers}`)));
          return (
            <li key={path}>
              <Link
                href={`/guides/${path}`}
                className="group flex min-h-16 items-center gap-3 py-3 font-semibold leading-snug hover:text-zellige sm:gap-4 sm:py-4 sm:text-lg"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--building-tint)] text-[var(--building)] group-hover:bg-zellige-soft group-hover:text-zellige">
                  <Icon size={21} aria-hidden />
                </span>
                <span className="grow">
                  {key
                    ? t(
                        `${guide.slug === "anmeldung-city-registration" ? "anmeldung" : "journey"}.${key}`
                      )
                    : task.title}
                  {showProgress && (
                    <span className="block text-sm text-zellige empty:hidden">
                      <ChecklistProgress slug={task.slug} needed={neededPapers(task)} />
                    </span>
                  )}
                </span>
                <ArrowRight className="size-5 shrink-0 text-zellige" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
