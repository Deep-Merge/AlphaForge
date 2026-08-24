"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getDecisions } from "@/lib/selectors";
import { formatTime, fsmLabel } from "@/lib/format";
import {
  Badge,
  PageHeader,
  Panel,
} from "@/components/ui/primitives";

function AuditContent() {
  const params = useSearchParams();
  const all = getDecisions();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [expanded, setExpanded] = useState<string | null>(
    params.get("q") === "98271" ? "dec-98271" : null
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return all;
    return all.filter(
      (d) =>
        String(d.number).includes(query) ||
        d.tradeId.toLowerCase().includes(query) ||
        d.symbol.toLowerCase().includes(query) ||
        d.action.toLowerCase().includes(query)
    );
  }, [all, q]);

  return (
    <div>
      <PageHeader
        title="AI Trade Explanation / Audit Log"
        description="Every decision recorded with reasons, FSM transition, and confidence."
      />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search Decision #, Trade ID, symbol…"
        className="mb-4 w-full max-w-md rounded-sm border border-border bg-bg-panel px-3 py-2 text-sm text-ink outline-none focus:border-accent"
      />

      <Panel>
        <div className="divide-y divide-border">
          {filtered.slice(0, 80).map((d) => {
            const open = expanded === d.id;
            const highlight = d.number === 98271;
            return (
              <div
                key={d.id}
                id={highlight ? "decision-98271" : undefined}
                className={highlight ? "bg-accent-soft/40" : undefined}
              >
                <button
                  type="button"
                  onClick={() => setExpanded(open ? null : d.id)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left hover:bg-bg-elevated"
                >
                  <div>
                    <p className="font-mono text-xs text-ink-muted">
                      Decision #{d.number} · {d.symbol} · {d.tradeId}
                    </p>
                    <p className="mt-0.5 text-sm text-ink">
                      {d.action.replace(/_/g, " ")}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-ink-faint">
                      {fsmLabel(d.fsmFrom)} → {fsmLabel(d.fsmTo)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-accent">{d.confidence}%</p>
                    <p className="mt-1 text-[10px] text-ink-faint">
                      {formatTime(d.timestamp)}
                    </p>
                  </div>
                </button>
                {open && (
                  <div className="border-t border-border bg-bg px-4 py-3">
                    <p className="text-sm text-ink-muted">{d.summary}</p>
                    <ul className="mt-2 space-y-1">
                      {d.reasons.map((r, i) => (
                        <li key={r} className="text-sm text-ink">
                          {i + 1}. {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <Badge tone="accent">
                        {fsmLabel(d.fsmFrom)} → {fsmLabel(d.fsmTo)}
                      </Badge>
                      <Link
                        href={`/trades/${d.tradeId}`}
                        className="text-xs text-accent hover:underline"
                      >
                        Open trade →
                      </Link>
                      <Link
                        href="/engine"
                        className="text-xs text-accent hover:underline"
                      >
                        Decision Engine →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}

export default function AuditPage() {
  return (
    <Suspense>
      <AuditContent />
    </Suspense>
  );
}
