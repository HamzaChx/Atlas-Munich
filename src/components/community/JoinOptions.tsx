"use client";

// ============================================
// Atlas Munich – community join options
//
// The WhatsApp link, and below lg a button that opens the QR code large enough
// to be scanned off this screen. From lg up the page shows the code itself.
// ============================================

import Image from "next/image";
import { useTranslations } from "next-intl";
import { MessageCircle, QrCode } from "lucide-react";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { WHATSAPP_QR_SRC } from "@/lib/site-config";

interface JoinOptionsProps {
  whatsappUrl: string;
}

export function JoinOptions({ whatsappUrl }: JoinOptionsProps) {
  const c = useTranslations("community");
  const tChat = useTranslations("chatbot.ui");

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-acc-green px-7 font-semibold text-card outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-acc-green focus-visible:ring-offset-2 focus-visible:ring-offset-tint-green"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        {c("whatsappOption")}
      </a>

      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="inline-flex min-h-13 items-center gap-2.5 rounded-full px-7 font-semibold text-acc-green outline-none ring-1 ring-inset ring-current/40 transition-colors hover:bg-card/50 focus-visible:ring-2 lg:hidden"
          >
            <QrCode className="h-5 w-5" aria-hidden="true" />
            {c("qrOption")}
          </button>
        </DialogTrigger>
        <DialogContent closeLabel={c("closeQr")}>
          <DialogTitle>{c("qrModalTitle")}</DialogTitle>
          <DialogDescription className="mt-1">{c("qrInstructions")}</DialogDescription>
          <div className="mx-auto mt-5 w-fit rounded-2xl bg-white p-4">
            <Image
              src={WHATSAPP_QR_SRC}
              alt={tChat("qrAlt")}
              unoptimized
              width={400}
              height={400}
              className="h-56 w-56 rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
