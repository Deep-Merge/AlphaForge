"use client";

import { formatTime } from "@/lib/format";
import type { Decision } from "@/lib/types";
import { Badge } from "@/components/ui/primitives";

export function DecisionTimeline({ decisions }: { decisions: Decision[] }) {
  return (
    <div className="space-y-0" id="timeline">
      {decisions.map((d, i) => (
        <div key={d.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
            {i < decisions.length - 1 && (
              <div className="w-px flex-1 bg-border" />
            )}
          </div>
          <div className="pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-ink-muted">
                {formatTime(d.timestamp)}
              </span>
              <Badge tone="accent">{d.action.replace(/_/g, " ")}</Badge>
              <span className="font-mono text-[10px] text-ink-faint">
                #{d.number}
              </span>
            </div>
            <p className="mt-1 text-sm text-ink">{d.summary}</p>
            <ul className="mt-1 space-y-0.5">
              {d.reasons.map((r) => (
                <li key={r} className="text-xs text-ink-muted">
                  · {r}
                </li>
              ))}
            </ul>
            <p className="mt-1 font-mono text-[10px] text-ink-faint">
              {d.fsmFrom} → {d.fsmTo} · {d.confidence}%
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
