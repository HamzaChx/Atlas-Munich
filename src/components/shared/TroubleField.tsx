import { ClayFigure } from "./ClayFigure";
import stressed from "../../../public/characters/stressed_figure_no_bg.png";

/**
 * The one screen for "this did not work" (404 and the error boundary): a
 * terracotta field, the clay figure from /chat holding its head, and what to
 * do next right under the title.
 */
export function TroubleField({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-shell pt-4 sm:pt-6">
      <div className="grid overflow-hidden rounded-[2rem] bg-tint-terra lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <div className="p-6 sm:p-10 lg:py-16 lg:pl-14 lg:pr-0">
          <h1 className="display-title max-w-[14ch] text-zinc-900 [--title-size:clamp(2.125rem,5.6vw,5rem)] dark:text-zinc-50">
            {title}
          </h1>
          <p className="mt-5 max-w-[34rem] text-pretty text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
            {description}
          </p>
          <div className="mt-8">{children}</div>
        </div>
        <ClayFigure src={stressed} trim />
      </div>
    </section>
  );
}

export const troubleLink =
  "inline-flex min-h-12 items-center rounded-md font-semibold text-acc-terra underline decoration-current/30 underline-offset-4 outline-none transition-colors hover:decoration-current focus-visible:ring-2 focus-visible:ring-acc-terra";
