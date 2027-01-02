import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { EditionStories } from "@/components/resident/EditionStories";
import { edition } from "@/data/resident-edition";
import { Link } from "@/i18n/navigation";

export function WeekOnHome() {
  return (
    <section
      id="home-week"
      aria-labelledby="home-week-heading"
      className="page-shell hidden scroll-mt-24 py-7 lg:block"
    >
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-sm font-bold text-zellige">{edition.label}</p>
          <h2 id="home-week-heading" className="display-section">
            This week in Munich
          </h2>
        </div>
        <Link
          href="/this-week"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
        >
          Read the full edition <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
      </div>
      <EditionStories preview />
    </section>
  );
}
