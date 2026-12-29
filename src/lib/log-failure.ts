import { APICallError, RetryError } from "ai";

/**
 * The AI SDK's errors carry the whole request, conversation and attachments
 * included, and its default is to print them. The privacy policy says
 * conversations are not stored, and a log is storage, so only what went wrong
 * is written down.
 */
export function logFailure(label: string, error: unknown): void {
  const cause = RetryError.isInstance(error) ? error.lastError : error;
  console.error(label, {
    name: cause instanceof Error ? cause.name : typeof cause,
    status: APICallError.isInstance(cause) ? cause.statusCode : undefined,
    message: cause instanceof Error ? cause.message : undefined,
  });
}
