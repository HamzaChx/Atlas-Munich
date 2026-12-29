import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MagnifyingGlassPlusIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { WHATSAPP_COMMUNITY_URL, WHATSAPP_QR_SRC } from "@/lib/site-config";
import { JoinQr } from "./JoinQr";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-whatsapp-deep";

/** The WhatsApp group, on the home page and at the top of /community. It wears
    WhatsApp's green, so it is recognised before it is read. */
export async function JoinPanel() {
  const c = await getTranslations("community");
  const tChat = await getTranslations("chatbot.ui");

  return (
    <section aria-labelledby="join" className="page-shell">
      <div className="grid items-center gap-8 rounded-2xl bg-whatsapp-deep p-6 text-white sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-12">
        <div>
          <h2
            id="join"
            className="display-title max-w-[16ch] [--title-size:clamp(1.875rem,4vw,3.25rem)]"
          >
            {c("title")}
          </h2>
          <p className="mt-4 max-w-[34rem] text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
            {c("subtitle")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={WHATSAPP_COMMUNITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-whatsapp text-whatsapp-ink hover:bg-white`}
            >
              <WhatsappLogoIcon size={22} weight="fill" aria-hidden="true" />
              {c("whatsappOption")}
            </a>
            <JoinQr>
              <button
                type="button"
                className={`${button} border border-white/50 hover:border-white lg:hidden`}
              >
                {c("qrOption")}
              </button>
            </JoinQr>
          </div>
        </div>
        {/* On a wide screen the phone is in the reader's hand, not under the
            cursor: the code is simply there, and a click makes it larger. */}
        <JoinQr>
          <button
            type="button"
            className="group hidden w-64 cursor-zoom-in rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-whatsapp-deep lg:block"
          >
            <Image
              src={WHATSAPP_QR_SRC}
              alt={tChat("qrAlt")}
              unoptimized
              width={400}
              height={400}
              className="size-64 rounded-2xl bg-white p-4 motion-safe:transition-transform motion-safe:group-hover:scale-[1.03]"
            />
            <span className="mt-3 flex items-center justify-center gap-2 text-sm font-medium">
              <MagnifyingGlassPlusIcon size={18} aria-hidden="true" />
              {c("qrEnlarge")}
            </span>
          </button>
        </JoinQr>
      </div>
    </section>
  );
}
