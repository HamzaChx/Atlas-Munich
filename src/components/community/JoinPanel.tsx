import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { WHATSAPP_COMMUNITY_URL, WHATSAPP_QR_SRC } from "@/lib/site-config";
import { JoinOptions } from "./JoinOptions";

/** The WhatsApp group, on the home page and at the top of /community. */
export async function JoinPanel() {
  const c = await getTranslations("community");
  const tChat = await getTranslations("chatbot.ui");

  return (
    <section aria-labelledby="join" className="page-shell">
      <div className="grid items-center gap-8 rounded-2xl bg-tint-bloom p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-10">
        <div>
          <h2 id="join" className="display-section text-zinc-900">
            {c("title")}
          </h2>
          <p className="mt-3 max-w-[36rem] text-pretty text-base leading-relaxed text-zinc-700 sm:text-lg">
            {c("subtitle")}
          </p>
          <JoinOptions whatsappUrl={WHATSAPP_COMMUNITY_URL} />
        </div>
        {/* On a wide screen the phone is in the reader's hand, not under the
            cursor: the code is simply there, at a size it can focus on. */}
        <figure className="hidden w-64 lg:block">
          <Image
            src={WHATSAPP_QR_SRC}
            alt={tChat("qrAlt")}
            unoptimized
            width={400}
            height={400}
            className="h-64 w-64 rounded-2xl bg-white p-4"
          />
          <figcaption className="mt-3 text-pretty text-center text-sm leading-snug text-zinc-700">
            {c("qrInstructions")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
