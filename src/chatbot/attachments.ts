// ============================================
// Atlas Munich Chatbot – Multimodal attachment validation
//
// Validates user-uploaded images and PDFs before passing them as native
// AI SDK 6 ImagePart / FilePart inputs to GPT-5 models:
// - Allowlists MIME types (JPEG, PNG, WebP, PDF)
// - Enforces Vercel-safe payload caps (max 2 files, 3 MB total decoded)
// - Verifies magic bytes so spoofed MIME headers are rejected early
// - Never logs or persists raw file bytes
// ============================================

import type { FilePart, ImagePart } from "ai";

export const ALLOWED_IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const ALLOWED_DOCUMENT_MIME_TYPES = ["application/pdf"] as const;
export const ALLOWED_ATTACHMENT_MIME_TYPES = [
  ...ALLOWED_IMAGE_MIME_TYPES,
  ...ALLOWED_DOCUMENT_MIME_TYPES,
] as const;

export type AllowedAttachmentMimeType = (typeof ALLOWED_ATTACHMENT_MIME_TYPES)[number];

/** Max attachments per turn (keeps token cost & latency bounded). */
export const MAX_ATTACHMENTS_PER_TURN = 2;
/** Max total decoded bytes (leaves headroom under Vercel's 4.5 MB request limit after base64). */
export const MAX_TOTAL_ATTACHMENT_BYTES = 3 * 1024 * 1024;

export interface RawAttachmentInput {
  name?: string;
  mediaType: string;
  /** Raw base64 or a `data:<mime>;base64,...` URL. */
  data: string;
}

export type ValidatedAttachmentsResult =
  | {
      ok: true;
      parts: Array<ImagePart | FilePart>;
      mediaTypes: AllowedAttachmentMimeType[];
    }
  | {
      ok: false;
      status: 400 | 413;
      error: string;
    };

function isAllowedMimeType(mime: string): mime is AllowedAttachmentMimeType {
  return (ALLOWED_ATTACHMENT_MIME_TYPES as readonly string[]).includes(mime);
}

function isImageMimeType(mime: AllowedAttachmentMimeType): boolean {
  return (ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(mime);
}

function stripDataUrlPrefix(raw: string): string {
  const commaIdx = raw.indexOf(",");
  if (raw.startsWith("data:") && commaIdx !== -1) {
    return raw.slice(commaIdx + 1).trim();
  }
  return raw.trim();
}

/** Verifies file header magic bytes match the declared MIME type. */
function matchesMagicBytes(buf: Buffer, mime: AllowedAttachmentMimeType): boolean {
  if (buf.length < 12) return false;

  switch (mime) {
    case "application/pdf":
      return buf.subarray(0, 5).toString("ascii") === "%PDF-";
    case "image/jpeg":
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case "image/png":
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a
      );
    case "image/webp":
      return (
        buf.subarray(0, 4).toString("ascii") === "RIFF" &&
        buf.subarray(8, 12).toString("ascii") === "WEBP"
      );
  }
}

export function validateAndBuildAttachmentParts(attachments: unknown): ValidatedAttachmentsResult {
  if (attachments === undefined || attachments === null) {
    return { ok: true, parts: [], mediaTypes: [] };
  }

  if (!Array.isArray(attachments)) {
    return { ok: false, status: 400, error: "Attachments must be an array." };
  }

  if (attachments.length === 0) {
    return { ok: true, parts: [], mediaTypes: [] };
  }

  if (attachments.length > MAX_ATTACHMENTS_PER_TURN) {
    return {
      ok: false,
      status: 400,
      error: `At most ${MAX_ATTACHMENTS_PER_TURN} attachments are allowed per message.`,
    };
  }

  const parts: Array<ImagePart | FilePart> = [];
  const mediaTypes: AllowedAttachmentMimeType[] = [];
  let totalBytes = 0;

  for (const item of attachments) {
    if (!item || typeof item !== "object") {
      return { ok: false, status: 400, error: "Invalid attachment object." };
    }

    const { mediaType, data, name } = item as Partial<RawAttachmentInput>;
    if (typeof mediaType !== "string" || !isAllowedMimeType(mediaType)) {
      return {
        ok: false,
        status: 400,
        error: `Unsupported attachment type. Allowed: ${ALLOWED_ATTACHMENT_MIME_TYPES.join(", ")}.`,
      };
    }

    if (typeof data !== "string" || data.trim() === "") {
      return { ok: false, status: 400, error: "Attachment data is required." };
    }

    const base64 = stripDataUrlPrefix(data);
    // Quick pre-check before allocating a Buffer for huge strings.
    const estimatedBytes = Math.floor((base64.length * 3) / 4);
    if (totalBytes + estimatedBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
      return {
        ok: false,
        status: 413,
        error: "Attachments exceed the 3 MB total size limit.",
      };
    }

    const buffer = Buffer.from(base64, "base64");
    totalBytes += buffer.length;
    if (buffer.length === 0 || totalBytes > MAX_TOTAL_ATTACHMENT_BYTES) {
      return {
        ok: false,
        status: 413,
        error: "Attachments exceed the 3 MB total size limit.",
      };
    }

    if (!matchesMagicBytes(buffer, mediaType)) {
      return {
        ok: false,
        status: 400,
        error: `Attachment content does not match declared type (${mediaType}).`,
      };
    }

    mediaTypes.push(mediaType);

    if (isImageMimeType(mediaType)) {
      parts.push({
        type: "image",
        image: new Uint8Array(buffer),
        mediaType,
      });
    } else {
      parts.push({
        type: "file",
        data: new Uint8Array(buffer),
        mediaType,
        ...(typeof name === "string" && name.trim() ? { filename: name.trim().slice(0, 120) } : {}),
      });
    }
  }

  return { ok: true, parts, mediaTypes };
}
