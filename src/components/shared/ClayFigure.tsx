import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils";

/**
 * One of the clay figures from /chat, standing at the bottom of a coloured
 * field.
 */
export function ClayFigure({
  src,
  flush = false,
  trim = false,
  preload,
}: {
  src: StaticImageData;
  /** Stand right on the field's edge, for a figure whose base is cut straight. */
  flush?: boolean;
  /** Cut the empty top of the picture, where the stressed figure's cut-out
      left a faint line that shows on dark fields. */
  trim?: boolean;
  preload?: boolean;
}) {
  return (
    <div className="relative h-64 sm:h-80 lg:h-auto" aria-hidden="true">
      <div
        className={cn(
          "absolute inset-x-4 top-4 flex items-end justify-center lg:inset-x-10 lg:top-10",
          flush ? "bottom-0" : "bottom-4 lg:bottom-8"
        )}
      >
        <Image
          src={src}
          alt=""
          preload={preload}
          sizes="(min-width: 1024px) 336px, 60vw"
          className={cn(
            "h-auto max-h-full w-auto max-w-full object-contain",
            trim && "[clip-path:inset(11%_0_0_0)]"
          )}
        />
      </div>
    </div>
  );
}
