"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  PaperPlaneTiltIcon,
  ShuffleIcon,
} from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { AtlasSun } from "@/components/shared/AtlasSun";
import type { DayTripTravel } from "@/data/resident-day-trips";

type Match = { title: string; href: string };
type Result = {
  mode: "ai" | "catalog";
  planId?: string;
  answer: string;
  suggestions: Match[];
  plan?: {
    title: string;
    area: string;
    travel?: DayTripTravel;
    stops: { id: string; name: string; note: string; source: string; optional: boolean }[];
  };
};
type Turn = { id: number; question: string; result?: Result; error?: string };

const starters = [
  { id: "rain", label: "Rainy afternoon", question: "An outing that works indoors" },
  { id: "free", label: "Free outing", question: "A free outing in Munich" },
  { id: "outside", label: "Day trip by train", question: "A day trip outside Munich by train" },
] as const;
const times = [
  [90, "90 min"],
  [180, "3 hours"],
  [0, "Flexible"],
] as const;

function Reply({ result }: { result: Result }) {
  return (
    <div className="rounded-2xl rounded-tl-sm bg-[#ecf0f8] px-4 py-3">
      <p className="text-xs font-bold text-zellige">
        {result.mode === "ai" ? "Delicia · AI" : "Delicia · From the catalog"}
      </p>
      <p className="mt-1 text-sm leading-relaxed">{result.answer}</p>
      {result.plan && (
        <div className="mt-2">
          <h3 className="font-bold">{result.plan.title}</h3>
          <p className="text-sm text-zinc-600">{result.plan.area}</p>
          {result.plan.travel && (
            <a
              href={result.plan.travel.href}
              className="inline-flex min-h-9 items-center gap-1 text-sm font-bold text-zellige hover:underline"
            >
              {result.plan.travel.service} to {result.plan.travel.arrival}
              {result.plan.travel.bus ? ", then bus" : ""}
              <ArrowUpRightIcon size={14} aria-hidden="true" />
            </a>
          )}
          <details>
            <summary className="mt-1 cursor-pointer text-sm font-semibold text-zellige hover:underline">
              See the stops
            </summary>
            <ol className="mt-1 list-decimal space-y-2 pl-5 text-sm">
              {result.plan.stops.map((stop) => (
                <li key={stop.id}>
                  <a href={stop.source} className="font-semibold text-zellige hover:underline">
                    {stop.name}
                  </a>
                  {stop.optional && <span> · Optional</span>}
                  <p className="text-zinc-600">{stop.note}</p>
                </li>
              ))}
            </ol>
          </details>
        </div>
      )}
      {result.suggestions.length > 0 && (
        <div className="mt-2 grid gap-1">
          {result.suggestions.map((match, index) => (
            <Link
              key={match.href}
              href={match.href}
              className="flex min-h-9 items-center gap-1 text-sm font-bold text-zellige hover:underline"
            >
              {result.plan && index === 0 ? "Open the catalog guide" : match.title}
              <ArrowRightIcon size={14} aria-hidden="true" className="shrink-0" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function PlanAssistant({
  areas,
  selected,
  surpriseNearby,
}: {
  areas: string[];
  selected?: string;
  surpriseNearby?: boolean;
}) {
  const [question, setQuestion] = useState("");
  const [starterId, setStarterId] = useState<(typeof starters)[number]["id"] | "">("");
  const [minutes, setMinutes] = useState<number | null>(null);
  const [area, setArea] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const sequence = useRef(0);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [turns, pending]);

  function clearChoices() {
    setStarterId("");
    setMinutes(null);
    setArea("");
  }

  async function send(message: string, surprise = false) {
    if (pending || !message) return;

    const id = ++sequence.current;
    const recent = turns.findLast((turn) => turn.result?.planId)?.result?.planId;
    const context = surprise ? (recent ?? selected) : (selected ?? recent);
    setTurns((previous) => [...previous.slice(-7), { id, question: message }]);
    setPending(true);
    setQuestion("");
    clearChoices();

    try {
      const response = await fetch("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: message,
          plan: context,
          guided: !surprise && Boolean(starterId),
          area: surprise ? undefined : area,
          minutes: surprise ? undefined : minutes,
          mode: surprise ? "surprise" : undefined,
          nearby: surprise ? surpriseNearby : undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Delicia is unavailable.");
      setTurns((previous) =>
        previous.map((turn) => (turn.id === id ? { ...turn, result: data } : turn))
      );
    } catch (reason) {
      const error = reason instanceof Error ? reason.message : "Delicia is unavailable.";
      setTurns((previous) => previous.map((turn) => (turn.id === id ? { ...turn, error } : turn)));
    } finally {
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(question.trim());
  }

  return (
    <section
      id="ask-delicia"
      aria-labelledby="plan-assistant"
      className="scroll-mt-24 rounded-3xl border border-[#d9cde3] bg-[#fbf6fc] p-5 sm:p-6"
    >
      <div className="flex flex-col items-center text-center">
        <span
          role="img"
          aria-label="Delicia logo"
          className="grid size-16 place-items-center rounded-2xl bg-[#55317b] text-[#fff4cb] ring-4 ring-[#e9daee]"
        >
          <AtlasSun size={41} />
        </span>
        <h2 id="plan-assistant" className="mt-2 text-3xl font-bold tracking-tight text-[#3d2459]">
          Delicia
        </h2>
        <p className="mt-1 text-sm text-zinc-700">
          Tell me what you feel like doing, and I’ll find a plan.
        </p>
      </div>
      <div
        ref={transcript}
        role="log"
        aria-label="Delicia conversation"
        aria-live="polite"
        className="mt-3 max-h-[27rem] space-y-3 overflow-y-auto overscroll-contain"
      >
        {turns.map((turn) => (
          <div key={turn.id} className="space-y-2">
            <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-[#19335d] px-4 py-2.5 text-sm break-words text-white">
              <span className="sr-only">You: </span>
              {turn.question}
            </p>
            {turn.result && <Reply result={turn.result} />}
            {turn.error && (
              <p role="alert" className="text-sm text-red-800">
                {turn.error}
              </p>
            )}
          </div>
        ))}
        {pending && (
          <p role="status" className="text-sm text-zinc-600">
            Delicia is looking for a plan…
          </p>
        )}
      </div>
      <form className="mt-3" onSubmit={submit}>
        <div className="flex min-h-13 items-center gap-1 rounded-xl border border-[#cec9bf] bg-white p-1 pl-3 focus-within:ring-2 focus-within:ring-zellige">
          <label htmlFor="plan-question" className="sr-only">
            Message Delicia
          </label>
          <input
            id="plan-question"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none"
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value);
              if (starterId) clearChoices();
            }}
            maxLength={280}
            placeholder={turns.length ? "Ask a follow-up…" : "What sounds good today?"}
          />
          <button
            type="submit"
            disabled={pending || !question.trim()}
            aria-label="Send to Delicia"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-zellige px-3 text-sm font-bold text-white disabled:bg-[#e6e9ed] disabled:text-[#566173]"
          >
            Send <PaperPlaneTiltIcon size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={pending}
            onClick={() => void send("Surprise me", true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#55317b] px-4 text-sm font-bold text-white hover:bg-[#402361] disabled:opacity-60"
          >
            <ShuffleIcon size={17} aria-hidden="true" /> Surprise me
          </button>
        </div>
        {turns.length === 0 && (
          <div
            role="group"
            aria-label="Ideas to start with"
            className="mt-2 flex flex-wrap justify-center gap-1.5"
          >
            {starters.map(({ id, label, question: prompt }) => (
              <button
                key={id}
                type="button"
                aria-pressed={starterId === id}
                onClick={() => {
                  clearChoices();
                  setQuestion(prompt);
                  setStarterId(id);
                }}
                className="min-h-9 rounded-full border border-border px-2.5 text-xs font-bold text-zellige hover:border-current aria-pressed:bg-zellige-soft"
              >
                {label}
              </button>
            ))}
          </div>
        )}
        {starterId && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <div role="group" aria-label="Time available" className="flex flex-wrap gap-1.5">
              {times.map(([value, name]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={minutes === value}
                  onClick={() => setMinutes(value)}
                  className="min-h-9 rounded-lg border border-border px-2 text-xs font-bold hover:border-current aria-pressed:bg-zellige-soft"
                >
                  {name}
                </button>
              ))}
            </div>
            {minutes !== null && starterId !== "outside" && (
              <label className="flex items-center gap-1.5 text-xs font-bold">
                Area
                <select
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className="min-h-9 min-w-0 max-w-48 rounded-lg border border-border bg-white px-2"
                >
                  <option value="">Any area</option>
                  {areas.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}
      </form>
    </section>
  );
}
