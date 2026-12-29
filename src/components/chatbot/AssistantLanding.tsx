// ============================================
// Atlas Munich – assistant landing page
//
// The tool pages (bureaucracy, academic, healthcare) share one layout: the
// helper's own field with the composer in it, then the official links. Each
// page supplies its helper; hue, figure and links follow from that.
// ============================================

import type { StaticImageData } from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { ClayFigure } from "@/components/shared/ClayFigure";
import house from "../../../public/characters/carrying_house_no_bg.png";
import paperwork from "../../../public/characters/paperwork_stamp_no_bg.png";
import desk from "../../../public/characters/desk_worker_no_bg.png";
import stressed from "../../../public/characters/stressed_figure_no_bg.png";
import { ASSISTANT_RESOURCES, type ResourcefulChatbot } from "@/data/assistant-resources";
import { ASSISTANT_ACCENTS } from "./chat-themes";
import { ChatLaunchBox } from "./ChatLaunchBox";
import { cn } from "@/lib/utils";

export interface AssistantLandingConfig {
  /** Also picks the copy and the outbound links, from ASSISTANT_RESOURCES */
  chatbot: ResourcefulChatbot;
  chatPath: string;
}

/** The same clay figures that carry the four pains on /chat. */
const FIGURES: Record<ResourcefulChatbot, StaticImageData> = {
  riad: house,
  dalilah: paperwork,
  ilham: desk,
  loubna: stressed,
};

export async function AssistantLanding({ config }: { config: AssistantLandingConfig }) {
  const { namespace, linksKey, links } = ASSISTANT_RESOURCES[config.chatbot];
  const t = await getTranslations(namespace);
  const tLinks = await getTranslations("resourceLinks");
  const tChat = await getTranslations("chatbot");
  const accent = ASSISTANT_ACCENTS[config.chatbot];

  return (
    <div className="min-h-screen bg-ground">
      {/* ========== THE HELPER ==========
          One field in the helper's colour, the clay figure from /chat standing
          on its lower edge, and the working composer right under the title. */}
      <section className="page-shell pt-4 sm:pt-6">
        <div
          className={cn(
            "rise rise-1 relative grid overflow-hidden rounded-[2rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]",
            accent.tint
          )}
        >
          <div className="relative z-10 p-6 sm:p-10 lg:py-16 lg:pl-14 lg:pr-0">
            <h1 className="display-title max-w-[13ch] text-zinc-900 [--title-size:clamp(2.125rem,5.6vw,5rem)] dark:text-zinc-50">
              {t("title")} {t("titleHighlight")}
            </h1>
            <p className="mt-5 max-w-[34rem] text-pretty text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
              {t("subtitle")}
            </p>

            {/* The working surface, not a link to it: type here and the
                answer is already streaming on the next screen. */}
            <div className="mt-8 max-w-[40rem]">
              <ChatLaunchBox
                chatbot={config.chatbot}
                chatPath={config.chatPath}
                placeholder={t("launchPlaceholder")}
                submitLabel={tChat("send")}
              />
            </div>
          </div>

          <ClayFigure
            src={FIGURES[config.chatbot]}
            flush={config.chatbot === "dalilah"}
            trim={config.chatbot === "loubna"}
            preload
          />
        </div>
      </section>

      {/* ========== OUTBOUND LINKS ========== */}
      <section
        aria-labelledby="links"
        className="page-shell grid gap-x-16 gap-y-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div>
          <h2 id="links" className="display-section text-zinc-900 dark:text-zinc-50">
            {t(`${linksKey}.title`)}
          </h2>
        </div>

        <ul className="divide-y divide-border">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl py-5 outline-none focus-visible:ring-2 focus-visible:ring-zellige"
              >
                <span className="min-w-0 flex-1">
                  <span className="display-wide block font-display text-xl font-extrabold tracking-[-0.025em] text-zinc-900 decoration-2 underline-offset-4 group-hover:underline sm:text-2xl dark:text-zinc-50">
                    {link.name}
                  </span>
                  <span className="mt-1 block leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {tLinks(link.labelKey)}
                  </span>
                </span>
                <ArrowUpRight className={cn("h-6 w-6 shrink-0", accent.acc)} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AssistantLanding;
