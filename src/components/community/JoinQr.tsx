"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { WHATSAPP_QR_SRC } from "@/lib/site-config";

/** Opens the group's QR code as large as the screen allows. `children` is the button. */
export function JoinQr({ children }: { children: React.ReactNode }) {
  const c = useTranslations("community");
  const tChat = useTranslations("chatbot.ui");

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        closeLabel={c("closeQr")}
        aria-describedby={undefined}
        className="w-[min(100vw-2.5rem,100dvh-10rem,34rem)] max-w-none"
      >
        <DialogTitle className="px-6">{c("qrInstructions")}</DialogTitle>
        <Image
          src={WHATSAPP_QR_SRC}
          alt={tChat("qrAlt")}
          unoptimized
          width={400}
          height={400}
          className="mt-5 aspect-square h-auto w-full"
        />
      </DialogContent>
    </Dialog>
  );
}
