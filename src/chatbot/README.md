# The assistants

Eight personas share one API route, one hook and one set of tools.

| Persona | Looks after                                | Lives at                              |
| ------- | ------------------------------------------ | ------------------------------------- |
| Zellija | The front door, guides and FAQs, hands off | `/chat` and the floating button       |
| Hamid   | Guides and FAQs                            | Nowhere at present: Zellija covers it |
| Jmila   | The map                                    | Floating button on `/map`             |
| Hamza   | The project itself                         | Floating button on `/about`           |
| Riad    | Housing                                    | `/chat/housing`                       |
| Dalilah | Registration, residence, work              | `/bureaucracy/chat`                   |
| Ilham   | University life                            | `/academic/chat`                      |
| Loubna  | Health and health insurance                | `/healthcare/chat`                    |

## Where the facts come from

**Never write a figure, deadline, address or phone number into a prompt.** Put it in a guide, with its source. It then reaches the assistants in two ways:

- `knowledge.ts` gives each specialist the full text of the guides they own.
- The `searchGuidesAndFaqs` tool searches all guides and FAQs in the reader's language, with the same ranking as the site search (`src/data/content-search.ts`). When nothing matches well enough it returns nothing, and the prompt tells the assistant to say so. The gap is logged (`src/lib/abstention-log.ts`), which makes the log a list of guides worth writing.

## Files

| File                  | What it does                                                          |
| --------------------- | --------------------------------------------------------------------- |
| `types.ts`            | Personas, their tone, and which page belongs to whom                  |
| `prompt-builder.ts`   | `buildSystemPrompt`: shared rules, persona, today's date, page, facts |
| `knowledge.ts`        | Guide text for the specialists                                        |
| `tools.ts`            | What a persona can do besides talk, and who gets which tool           |
| `validate-request.ts` | Everything the route accepts from the browser                         |
| `use-chatbot.ts`      | Client state: streaming, history, handoffs, errors                    |

The UI is in `src/components/chatbot/`, its texts under `chatbot` in `messages/`.

## The API

`POST /api/chat` takes `{ messages, chatbotType, locale, currentPath, declinedHandoffs, userLocation }` and answers with an AI SDK UI message stream.

| Status | Meaning                                               |
| ------ | ----------------------------------------------------- |
| 400    | Not a valid request                                   |
| 429    | Too many messages from one visitor; see `Retry-After` |
| 503    | `OPENAI_API_KEY` is not set                           |

A failure at the model provider arrives inside a 200 stream, as an `error` part.

`GET /api/chat` says whether a key is configured.

## Privacy

Conversations stay in the visitor's `localStorage`. Only the last 20 turns are sent. A location is sent only after the visitor shares it. If any of this changes, the privacy policy has to change with it.
