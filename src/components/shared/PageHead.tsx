import Image from "next/image";
import { cn } from "@/lib/utils";

export function PageHead({
  title,
  subtitle,
  children,
  artwork,
  lang,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  artwork?: string;
  lang?: string;
  className?: string;
}) {
  return (
    <header
      className={cn("page-shell flex items-center justify-between gap-6 py-6 sm:py-10", className)}
    >
      <div className="min-w-0 flex-1">
        <h1 lang={lang} className="display-title [overflow-wrap:anywhere]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-[42rem] text-pretty text-base leading-snug text-zinc-600 sm:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
      {artwork && (
        <Image
          src={artwork}
          alt=""
          width={256}
          height={256}
          sizes="224px"
          className="hidden size-44 object-contain md:block lg:mr-16 lg:size-56"
        />
      )}
    </header>
  );
}
