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

**Never write a figure, deadline, address or phone number into a prompt.** Put it in a guide, with its source. It then reaches the assistants in three ways:

- `knowledge.ts` gives each specialist the full text of the guides they own.
- `retrieval.ts` looks up the passages that match each question before the model is called, and puts them in the prompt with the date they were checked.
- The `searchGuidesAndFaqs` tool searches all guides and FAQs in the reader's language, with the same ranking as the site search (`src/data/content-search.ts`). When nothing matches well enough it returns nothing, and the prompt tells the assistant to say so. The gap is logged (`src/lib/abstention-log.ts`), which makes the log a list of guides worth writing.

When our own pages have no answer, or the question is about something that changes (fees, deadlines), the assistant may search the web, limited to the official sites listed in `models.ts`.

## What happens to a question

1. `validate-request.ts` checks the request, `attachments.ts` the files.
2. `orchestrator.ts` classifies it: language (including Darija in either script), topic, and whether it is high-stakes.
3. `retrieval.ts` finds our passages.
4. The model answers, with more reasoning for high-stakes questions and documents.
5. `trace-log.ts` logs which model, guides and tools were used. Never the question or the answer.

## Files

| File                    | What it does                                                          |
| ----------------------- | --------------------------------------------------------------------- |
| `types.ts`              | Personas, their tone, and which page belongs to whom                  |
| `prompt-builder.ts`     | `buildSystemPrompt`: shared rules, persona, today's date, page, facts |
| `knowledge.ts`          | Guide text for the specialists                                        |
| `tools.ts`              | What a persona can do besides talk, and who gets which tool           |
| `orchestrator.ts`       | The steps above                                                       |
| `retrieval.ts`          | Our passages for one question                                         |
| `models.ts`             | Model tiers, and the official sites web search may read               |
| `attachments.ts`        | Checks photos and PDFs on the server                                  |
| `client-attachments.ts` | Shrinks photos in the browser before sending                          |
| `trace-log.ts`          | What is logged about an answer                                        |
| `validate-request.ts`   | Everything the route accepts from the browser                         |
| `use-chatbot.ts`        | Client state: streaming, history, handoffs, errors                    |

The UI is in `src/components/chatbot/`, its texts under `chatbot` in `messages/`.

## The API

`POST /api/chat` takes `{ messages, chatbotType, locale, currentPath, declinedHandoffs, userLocation, attachments }` and answers with an AI SDK UI message stream.

| Status | Meaning                                                  |
| ------ | -------------------------------------------------------- |
| 400    | Not a valid request                                      |
| 429    | Too many messages from one visitor; see `Retry-After`    |
| 503    | Neither `AI_GATEWAY_API_KEY` nor `OPENAI_API_KEY` is set |
| 413    | The attached files are too large                         |

A failure at the model provider arrives inside a 200 stream, as an `error` part.

`GET /api/chat` says whether a key is configured. `/api/ask` is the same route under another name.

`POST /api/ask/transcribe` turns a voice note into text (needs `OPENAI_API_KEY`). `POST /api/ask/feedback` reports a wrong answer by its trace id.

`scripts/eval-ask.mjs` asks a running server a few real questions and checks the answers.

## Privacy

Conversations stay in the visitor's `localStorage`. Only the last 20 turns are sent. A location is sent only after the visitor shares it. Photos, PDFs and voice notes are passed on to the model and never stored; the browser keeps only the file names. If any of this changes, the privacy policy has to change with it.
