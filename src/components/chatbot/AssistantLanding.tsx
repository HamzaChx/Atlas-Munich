import { getTranslations } from "next-intl/server";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PageHead } from "@/components/shared/PageHead";
import { assistants } from "@/data/assistants";
import { ASSISTANT_RESOURCES, type ResourcefulChatbot } from "@/data/assistant-resources";

import { ChatLaunchBox } from "./ChatLaunchBox";

export interface AssistantLandingConfig {
  /** Also picks the copy and the outbound links, from ASSISTANT_RESOURCES */
  chatbot: ResourcefulChatbot;
  chatPath: string;
}

export async function AssistantLanding({ config }: { config: AssistantLandingConfig }) {
  const { namespace, linksKey, links } = ASSISTANT_RESOURCES[config.chatbot];
  const t = await getTranslations(namespace);
  const tLinks = await getTranslations("resourceLinks");
  const tChat = await getTranslations("chatbot");
  const assistant = assistants.find((item) => item.chatbot === config.chatbot);

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={t("title")} subtitle={t("subtitle")} artwork={assistant?.character}>
        <div className="max-w-[40rem]">
          <ChatLaunchBox
            chatbot={config.chatbot}
            chatPath={config.chatPath}
            placeholder={t("launchPlaceholder")}
            submitLabel={tChat("send")}
          />
        </div>
      </PageHead>
      {/* ========== OUTBOUND LINKS ========== */}
      <section
        aria-labelledby="links"
        className="page-shell grid gap-x-16 gap-y-4 pb-16 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div>
          <h2 id="links" className="display-section text-zinc-900">
            {t(`${linksKey}.title`)}
          </h2>
        </div>

        <ul className="atlas-panel divide-y divide-border px-4 sm:px-6">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl py-5 outline-none focus-visible:ring-2 focus-visible:ring-zellige"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold tracking-[-0.025em] text-zinc-900 decoration-2 underline-offset-4 group-hover:underline sm:text-xl">
                    {link.name}
                  </span>
                  <span className="mt-1 block leading-relaxed text-zinc-600">
                    {tLinks(link.labelKey)}
                  </span>
                </span>
                <ArrowUpRightIcon className="size-5 shrink-0 text-zellige" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AssistantLanding;
