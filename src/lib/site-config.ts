/** Single source of truth for links referenced from multiple places (UI + chatbot prompts). */
export const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/BjITbXHnM9Q6xapvC1Q3rX";

/** The public contact address. Mail to it lands in Resend, and
    src/app/api/inbound-email forwards a copy to CONTACT_FORWARD_TO. */
export const CONTACT_EMAIL = "support@atlasmunich.de";

/** QR code of the link above. Regenerate it whenever the link changes:
    npx qrcode -t svg -q 2 -o public/whatsapp-qr.svg "<the link>" */
export const WHATSAPP_QR_SRC = "/whatsapp-qr.svg";
