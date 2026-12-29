import { PageHead } from "./PageHead";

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
    <PageHead title={title} subtitle={description} artwork="/illustrations/map.webp">
      {children}
    </PageHead>
  );
}

export const troubleLink =
  "inline-flex min-h-12 items-center rounded-md font-semibold text-zellige underline decoration-current/30 underline-offset-4 outline-none transition-colors hover:decoration-current focus-visible:ring-2 focus-visible:ring-zellige";
