import { parseJsonEventStream, uiMessageChunkSchema, type UIMessageChunk } from "ai";

/** Adapts the response body (a JSON event / SSE stream) into the plain
    `ReadableStream<UIMessageChunk>` `readUIMessageStream` expects. */
export function toUIMessageChunkStream(
  body: ReadableStream<Uint8Array>
): ReadableStream<UIMessageChunk> {
  const parsed = parseJsonEventStream({ stream: body, schema: uiMessageChunkSchema });
  const reader = parsed.getReader();
  return new ReadableStream<UIMessageChunk>({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      if (value.success) controller.enqueue(value.value);
      else controller.error(value.error);
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}
