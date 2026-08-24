"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FsmGraph } from "@/components/engine/FsmGraph";
import { PageHeader, Skeleton } from "@/components/ui/primitives";
import { getFsmSnapshots } from "@/lib/selectors";
import type { FsmState } from "@/lib/types";

const ORDER: FsmState[] = [
  "MarketMonitoring",
  "OpportunityDetection",
  "SignalValidation",
  "PositionOpening",
  "ActiveManagement",
  "ProfitProtection",
  "ExitRecovery",
];

function EngineContent() {
  const params = useSearchParams();
  const snapshots = getFsmSnapshots();
  const initial =
    params.get("position") ??
    snapshots.find((s) => s.symbol === "NVDA")?.positionId ??
    snapshots[0].positionId;

  const [selectedId, setSelectedId] = useState(initial);
  const [overrides, setOverrides] = useState<Record<string, FsmState>>({});

  const base = snapshots.find((s) => s.positionId === selectedId) ?? snapshots[0];
  const snapshot = useMemo(() => {
    const state = overrides[base.positionId] ?? base.currentState;
    return { ...base, currentState: state };
  }, [base, overrides]);

  function simulateNext() {
    setOverrides((prev) => {
      const current = prev[base.positionId] ?? base.currentState;
      const idx = ORDER.indexOf(current);
      const next = ORDER[Math.min(ORDER.length - 1, idx + 1)];
      return { ...prev, [base.positionId]: next };
    });
  }

  return (
    <div>
      <PageHeader
        title="AI Decision Engine"
        description="FSM-based trade lifecycle — every transition is gated, scored, and auditable."
        action={
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-sm border border-border bg-bg-panel px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          >
            {snapshots.map((s) => (
              <option key={s.positionId} value={s.positionId}>
                {s.symbol} · {s.tradeId}
              </option>
            ))}
          </select>
        }
      />
      <FsmGraph snapshot={snapshot} onSimulate={simulateNext} />
    </div>
  );
}

export default function EnginePage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-96 w-full" />
        </div>
      }
    >
      <EngineContent />
    </Suspense>
  );
}
