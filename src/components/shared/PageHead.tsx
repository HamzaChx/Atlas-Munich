import { cn } from "@/lib/utils";

/**
 * The opening of every page that is not the film or the map: the title in the
 * same wide, heavy setting as "Chno darrek?" on /chat, one colour, and the
 * subtitle beside it on wide screens so the title keeps the full measure.
 */
export function PageHead({
  title,
  subtitle,
  children,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Actions under the subtitle. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "page-shell grid gap-x-16 gap-y-5 pb-10 pt-10 sm:pb-14 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end lg:pt-20",
        className
      )}
    >
      <h1 className="rise rise-1 display-title text-zinc-900 dark:text-zinc-50">{title}</h1>
      {(subtitle || children) && (
        <div className="rise rise-2 lg:pb-2">
          {subtitle && (
            <p className="max-w-[34rem] text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
              {subtitle}
            </p>
          )}
          {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      )}
    </header>
  );
}
