"use client";

import { useEffect, useState } from "react";
import { useDemo } from "@/components/providers/DemoProvider";
import { demoSteps } from "@/lib/demo-script";

export function DemoWalkthrough() {
  const { active, step, stepIndex, next, prev, exit } = useDemo();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") exit();
      if (e.key === "ArrowRight" || e.key === "Enter") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    setVisible(true);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, exit, next, prev]);

  if (!active || !step) return null;

  return (
    <div
      className={`surface-panel fixed bottom-6 left-1/2 z-50 w-[min(560px,calc(100%-2rem))] -translate-x-1/2 rounded-md p-5 backdrop-blur-xl transition-opacity ring-1 ring-accent/25 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      role="dialog"
      aria-label="Demo walkthrough"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium text-accent">
          DEMO {stepIndex + 1}/{demoSteps.length}
        </p>
        <button
          type="button"
          onClick={exit}
          className="text-xs text-ink-muted transition hover:text-ink"
        >
          Esc to exit
        </button>
      </div>
      <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
        {step.description}
      </p>
      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={prev}
          disabled={stepIndex === 0}
          className="rounded-sm border border-border px-3.5 py-2 text-xs text-ink-muted transition hover:bg-bg-soft disabled:opacity-40"
        >
          Back
        </button>
        <div className="flex gap-1.5">
          {demoSteps.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 w-7 rounded-full transition ${
                i === stepIndex ? "bg-accent" : "bg-border-strong"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="rounded-sm bg-accent px-3.5 py-2 text-xs font-semibold text-bg transition hover:bg-accent-dim"
        >
          {stepIndex === demoSteps.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
