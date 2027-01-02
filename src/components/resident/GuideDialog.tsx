"use client";

import { useEffect, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react";
import { residentPlans } from "@/data/resident-plans";
import { PlanDetail } from "./PlanDetail";

export default function GuideDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [story, setStory] = useState(false);
  const plan = residentPlans.find((candidate) => candidate.id === id);

  useEffect(() => {
    const opener = document.activeElement;
    const modal = dialog.current;
    if (!modal) return;
    modal.showModal();
    closeButton.current?.focus();
    return () => {
      if (modal.open) modal.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  if (!plan) return null;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="guide-dialog-title"
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-1rem)] max-w-3xl overflow-hidden rounded-3xl border border-border bg-white p-0 text-foreground shadow-2xl backdrop:bg-[#11263e]/55 open:flex open:flex-col"
    >
      <div className="flex shrink-0 justify-end border-b border-border bg-[#fffdf8] px-4 py-1">
        <button
          ref={closeButton}
          type="button"
          onClick={() => dialog.current?.close()}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold text-zellige hover:bg-zellige-soft"
        >
          Close guide <XIcon size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="min-h-0 overflow-y-auto overscroll-contain">
        <PlanDetail plan={plan} showStory={story} onView={setStory} />
      </div>
    </dialog>
  );
}
