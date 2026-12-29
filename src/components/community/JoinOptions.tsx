"use client";

// ============================================
// Atlas Munich – community join options
//
// The WhatsApp link, and below lg a button that opens the QR code large enough
// to be scanned off this screen. From lg up the page shows the code itself.
// ============================================

import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { useTranslations } from "next-intl";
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
    <div className="mt-5 flex flex-wrap gap-3">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={buttonVariants()}>
        {c("whatsappOption")}
      </a>

      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className={buttonVariants({ variant: "outline", className: "lg:hidden" })}
          >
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
