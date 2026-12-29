// ============================================
// Atlas Munich – Orchestrated Ask API route
//
// Shares the exact orchestration handler with /api/chat so existing clients
// upgrade seamlessly while new callers can target /api/ask directly.
// ============================================

export const runtime = "nodejs";
export const maxDuration = 30;

export { POST, GET } from "../chat/route";
