// ============================================
// Atlas Munich – Client-side image & PDF attachment preparation
//
// Compresses phone photos to max 1600px JPEG via Canvas before base64 encoding
// so uploads stay fast and safely under Vercel's 4.5 MB request body ceiling.
// ============================================

import type { ChatAttachmentInput } from "./types";

const MAX_IMAGE_DIM = 1600;
const JPEG_QUALITY = 0.82;
const MAX_PDF_BYTES = 2.8 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

function compressImageFile(file: File): Promise<ChatAttachmentInput> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();

    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width, height } = img;
      if (width > MAX_IMAGE_DIM || height > MAX_IMAGE_DIM) {
        const scale = MAX_IMAGE_DIM / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas unavailable for image compression."));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
      resolve({
        name: file.name,
        mediaType: "image/jpeg",
        data: dataUrl,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Unsupported or corrupt image file."));
    };

    img.src = url;
  });
}

export async function prepareChatAttachment(file: File): Promise<ChatAttachmentInput> {
  if (file.type === "application/pdf") {
    if (file.size > MAX_PDF_BYTES) {
      throw new Error("PDF exceeds the 2.8 MB upload limit.");
    }
    const dataUrl = await readFileAsDataUrl(file);
    return {
      name: file.name,
      mediaType: "application/pdf",
      data: dataUrl,
    };
  }

  if (file.type.startsWith("image/")) {
    return compressImageFile(file);
  }

  throw new Error("Please attach a JPEG, PNG, WebP image, or a PDF document.");
}
