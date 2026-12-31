"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloudRainIcon,
  CompassIcon,
  FilmSlateIcon,
  PaperPlaneTiltIcon,
  TicketIcon,
} from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { AtlasSun } from "@/components/shared/AtlasSun";
import type { DayTripTravel } from "@/data/resident-day-trips";

type Match = { title: string; area: string; time: number; href: string };
type Result = {
  mode: "ai" | "catalog";
  answer: string;
  suggestions: Match[];
  plan?: {
    title: string;
    area: string;
    travel?: DayTripTravel;
    stops: { id: string; name: string; note: string; source: string; optional: boolean }[];
  };
};

const starters = [
  {
    id: "rain",
    label: "Rainy day",
    question: "An outing that works indoors",
    icon: CloudRainIcon,
    color: "bg-[#e2ecfe] text-[#25498e]",
    indoors: true,
  },
  {
    id: "free",
    label: "Free to do",
    question: "A free Munich outing",
    icon: TicketIcon,
    color: "bg-[#e1efdf] text-[#285b3f]",
    free: true,
  },
  {
    id: "film",
    label: "Dinner & film",
    question: "Dinner and a film",
    icon: FilmSlateIcon,
    color: "bg-[#f3e7fb] text-[#663780]",
    theme: "Food & film",
  },
  {
    id: "explore",
    label: "Surprise me",
    question: "Suggest a Munich outing",
    icon: CompassIcon,
    color: "bg-[#faeecf] text-[#725016]",
  },
] as const;
const times = [
  [90, "90 min"],
  [120, "2 hours"],
  [180, "3 hours"],
  [0, "I’m flexible"],
] as const;

export function PlanAssistant({ areas, selected }: { areas: string[]; selected?: string }) {
  const [question, setQuestion] = useState("");
  const [starterId, setStarterId] = useState("");
  const [minutes, setMinutes] = useState<number | null>(null);
  const [area, setArea] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const starter = starters.find((item) => item.id === starterId);
  const request = question.trim() || starter?.question;

  function reset() {
    setStarterId("");
    setMinutes(null);
    setArea("");
    setResult(null);
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !request) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: request,
          plan: selected,
          guided: Boolean(starter),
          area,
          minutes,
          free: starter && "free" in starter,
          indoors: starter && "indoors" in starter,
          theme: starter && "theme" in starter ? starter.theme : undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error ?? "Delicia is unavailable. The plans below are still open.");
      setResult(data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Delicia is unavailable.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="plan-assistant"
      className="mb-9 overflow-hidden rounded-[1.4rem] border border-[#dfd9cf] bg-[#fbf6eb]"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eedff6] text-[#71408b]">
            <AtlasSun size={24} />
          </div>
          <div>
            <h2 id="plan-assistant" className="text-xl font-bold tracking-tight">
              Delicia
            </h2>
            <p className="text-zinc-700">What sounds good today?</p>
          </div>
        </div>
        <form className="mt-4" onSubmit={submit}>
          <div className="flex min-h-14 items-center gap-1 rounded-xl border border-[#d9d3c8] bg-white p-1.5 pl-3.5 focus-within:ring-2 focus-within:ring-zellige">
            <label htmlFor="plan-question" className="sr-only">
              Ask Delicia about a Munich plan
            </label>
            <input
              id="plan-question"
              className="min-w-0 flex-1 bg-transparent py-2 outline-none"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={280}
              placeholder="A film and dinner, somewhere near Ostbahnhof…"
            />
            <button
              type="submit"
              disabled={busy || !request}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-zellige px-3 font-semibold text-white disabled:bg-[#e6e9ed] disabled:text-[#566173] sm:px-4"
              aria-label={starter ? "Make my plan with Delicia" : "Send to Delicia"}
            >
              <span className="hidden sm:inline">{starter ? "Make my plan" : "Send"}</span>
              <PaperPlaneTiltIcon size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Ideas to start with">
            {starters.map(({ id, label, icon: Icon, color }) => (
              <button
                key={id}
                type="button"
                aria-pressed={starterId === id}
                onClick={() => {
                  if (starterId === id) {
                    reset();
                    return;
                  }
                  setStarterId(id);
                  setMinutes(null);
                  setArea("");
                  setResult(null);
                  setError("");
                }}
                className={
                  "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-transparent px-3 text-sm font-bold hover:border-current aria-pressed:border-current " +
                  color
                }
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          {starter && (
            <div className="mt-4 space-y-3 rounded-xl border border-[#e5ddd0] bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold" id="plan-time-label">
                  How much time do you have?
                </p>
                <button
                  type="button"
                  className="min-h-9 text-sm font-semibold text-zellige hover:underline"
                  onClick={reset}
                >
                  Clear choices
                </button>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="plan-time-label">
                {times.map(([value, name]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={minutes === value}
                    onClick={() => setMinutes(value)}
                    className="min-h-10 rounded-full border border-[#ddd7ca] bg-white px-3 text-sm font-semibold hover:border-zellige aria-pressed:border-zellige aria-pressed:bg-zellige-soft aria-pressed:text-zellige"
                  >
                    {name}
                  </button>
                ))}
              </div>
              {minutes !== null && (
                <label className="flex flex-wrap items-center gap-2 text-sm font-bold">
                  Any neighborhood in mind?
                  <select
                    value={area}
                    onChange={(event) => setArea(event.target.value)}
                    className="min-h-10 rounded-lg border border-border bg-white px-2 font-medium"
                  >
                    <option value="">Anywhere in Munich</option>
                    {areas.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          )}
        </form>
        {busy && (
          <p className="mt-4" role="status">
            Delicia is finding a plan…
          </p>
        )}
        {error && (
          <p className="mt-4 text-red-800" role="alert">
            {error}
          </p>
        )}
      </div>
      {result && (
        <section
          aria-label="Delicia’s reply"
          className="border-t border-[#e5ddd0] bg-white p-5 sm:p-7"
        >
          <p role="status" className="text-xs font-bold tracking-wide text-zellige uppercase">
            {result.mode === "ai" ? "Delicia · AI suggestion" : "Delicia · Catalog suggestion"}
          </p>
          <p className="mt-2">{result.answer}</p>
          {result.plan && (
            <div className="mt-4">
              <p className="text-sm font-bold text-zellige">{result.plan.area}</p>
              <h3 className="text-xl font-bold">{result.plan.title}</h3>
              {result.plan.travel && (
                <a
                  href={result.plan.travel.href}
                  className="mt-1 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-zellige hover:underline"
                >
                  {result.plan.travel.service} to {result.plan.travel.arrival}
                  {result.plan.travel.bus ? ", then bus" : ""}. Check connections
                  <ArrowUpRightIcon size={15} aria-hidden="true" />
                </a>
              )}
              <ol className="mt-2 divide-y divide-border">
                {result.plan.stops.map((stop, index) => (
                  <li key={stop.id} className="grid grid-cols-[1.7rem_1fr] gap-2 py-2">
                    <span
                      aria-hidden="true"
                      className="grid size-6 place-items-center rounded-full bg-zellige-soft text-sm font-bold text-zellige"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <a
                        href={stop.source}
                        className="inline-flex items-center gap-1 font-semibold text-zellige hover:underline"
                      >
                        {stop.name}
                        <ArrowUpRightIcon size={14} aria-hidden="true" />
                      </a>
                      {stop.optional && <span className="text-sm text-zinc-600"> · Optional</span>}
                      <p className="text-sm text-zinc-600">{stop.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {result.suggestions.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {result.suggestions.map((match) => (
                <Link
                  key={match.href}
                  href={match.href}
                  className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-border px-3 text-sm font-semibold text-zellige hover:border-zellige"
                >
                  {match.title}
                  <ArrowRightIcon size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  );
}
