import Image from "next/image";
import { Link } from "@/i18n/navigation";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-2 rounded-full font-display text-lg font-semibold tracking-[-0.045em] lg:text-xl"
    >
      <Image
        src="/logo.png"
        width={40}
        height={40}
        unoptimized
        alt=""
        className="size-8 rounded-full lg:size-9"
      />
      Atlas Munich
    </Link>
  );
}
