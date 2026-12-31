"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightIcon, SparkleIcon } from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

type Match = { title: string; area: string; time: number; href: string };
type Result = {
  mode: "ai" | "catalog";
  answer: string;
  suggestions: Match[];
  plan?: Match & {
    stops: { id: string; name: string; note: string; source: string; optional: boolean }[];
  };
};

const ideas = ["A rainy afternoon", "A free outing", "Dinner and a film"];

export function PlanAssistant({ areas, selected }: { areas: string[]; selected?: string }) {
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          plan: selected,
          area: form.get("area"),
          minutes: Number(form.get("minutes")),
          free: form.has("free"),
          indoors: form.has("indoors"),
          mode: submitter instanceof HTMLButtonElement ? submitter.value : "ask",
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error ?? "The assistant is unavailable. You can still browse all plans below."
        );
      setResult(data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The assistant is unavailable.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby="plan-assistant"
      className="mb-9 rounded-2xl border border-zellige/20 bg-zellige-soft p-5 sm:p-7"
    >
      <div className="flex items-center gap-2">
        <SparkleIcon size={22} aria-hidden="true" className="text-zellige" />
        <h2 id="plan-assistant" className="text-2xl font-bold tracking-tight">
          Ask about a plan
        </h2>
      </div>
      <p className="mt-1 text-zinc-700">
        Tell Atlas what you have time for, ask about a stop, or get an outing tailored from the
        catalog.
      </p>
      <form className="mt-4" onSubmit={submit}>
        <label htmlFor="plan-question" className="block text-sm font-bold">
          Your question
        </label>
        <input
          id="plan-question"
          className="mt-1 min-h-11 w-full rounded-lg border border-border bg-white px-3"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={280}
          placeholder="What can we do in Sendling if it rains?"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              className="min-h-9 rounded-full border border-zellige/20 bg-white px-3 text-sm font-semibold text-zellige hover:bg-zellige-soft"
              onClick={() => setQuestion(idea)}
            >
              {idea}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="grid gap-1 text-sm font-bold">
            Area
            <select className="min-h-11 rounded-lg border border-border bg-white px-3" name="area">
              <option value="">Any area</option>
              {areas.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-bold">
            Time available
            <select
              className="min-h-11 rounded-lg border border-border bg-white px-3"
              name="minutes"
            >
              <option value="0">Any duration</option>
              <option value="90">Up to 90 minutes</option>
              <option value="120">Up to 2 hours</option>
              <option value="180">Up to 3 hours</option>
              <option value="240">Up to 4 hours</option>
            </select>
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input name="free" type="checkbox" className="size-4" /> Free entry
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input name="indoors" type="checkbox" className="size-4" /> Indoor option
          </label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="submit" value="ask" disabled={busy}>
            Ask Atlas <ArrowRightIcon size={17} aria-hidden="true" />
          </Button>
          <Button type="submit" variant="outline" value="generate" disabled={busy}>
            <SparkleIcon size={17} aria-hidden="true" /> Generate a plan
          </Button>
        </div>
      </form>
      {busy && (
        <p className="mt-3" role="status">
          Finding a plan…
        </p>
      )}
      {error && (
        <p className="mt-3 text-red-800" role="alert">
          {error}
        </p>
      )}
      {result && (
        <div role="status" className="mt-5 rounded-xl border border-border bg-white p-4">
          <p className="text-xs font-bold tracking-wide text-zellige uppercase">
            {result.mode === "ai" ? "AI suggestion" : "Catalog suggestion"}
          </p>
          <p className="mt-2">{result.answer}</p>
          {result.plan && (
            <div className="mt-3">
              <h3 className="text-lg font-bold">{result.plan.title}</h3>
              <ol className="list-decimal space-y-2 pl-5">
                {result.plan.stops.map((stop) => (
                  <li key={stop.id}>
                    <a href={stop.source} className="font-semibold text-zellige underline">
                      {stop.name}
                    </a>{" "}
                    {stop.optional && <span className="text-sm text-zinc-600">· Optional</span>}
                    <p className="text-zinc-600">{stop.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {result.suggestions.length > 0 && (
            <ul className="mt-3 space-y-1">
              {result.suggestions.map((match) => (
                <li key={match.href}>
                  <Link
                    href={match.href}
                    className="inline-flex min-h-10 items-center font-semibold text-zellige hover:underline"
                  >
                    {match.title}
                  </Link>
                  <span className="ml-2 text-sm text-zinc-600">
                    {match.area} · about {match.time} min
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
