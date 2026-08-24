"use client";

import { motion } from "framer-motion";
import { cn, fsmLabel } from "@/lib/format";
import type { FsmSnapshot, FsmState } from "@/lib/types";
import { Badge, ConfidenceMeter, Panel, PanelHeader } from "@/components/ui/primitives";

const STATES: FsmState[] = [
  "MarketMonitoring",
  "OpportunityDetection",
  "SignalValidation",
  "PositionOpening",
  "ActiveManagement",
  "ProfitProtection",
  "ExitRecovery",
];

export function FsmGraph({
  snapshot,
  onSimulate,
}: {
  snapshot: FsmSnapshot;
  onSimulate?: () => void;
}) {
  const activeIdx = STATES.indexOf(snapshot.currentState);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]" id="fsm-graph">
      <Panel>
        <PanelHeader
          title="FSM Lifecycle"
          subtitle={`${snapshot.symbol} · ${snapshot.tradeId}`}
          action={
            onSimulate ? (
              <button
                type="button"
                onClick={onSimulate}
                className="rounded-sm border border-accent/40 px-2 py-1 text-xs text-accent hover:bg-accent-soft"
              >
                Simulate next
              </button>
            ) : null
          }
        />
        <div className="space-y-2 p-4">
          {STATES.map((state, i) => {
            const isActive = state === snapshot.currentState;
            const isPast = i < activeIdx;
            return (
              <motion.div
                key={state}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.25 }}
                className={cn(
                  "flex items-center gap-3 rounded-sm border px-3.5 py-3 transition",
                  isActive
                    ? "animate-pulse-node border-accent/40 bg-accent-soft shadow-soft"
                    : isPast
                      ? "border-border bg-bg-soft/60 opacity-90"
                      : "border-border/50 bg-bg/40 opacity-55"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px]",
                    isActive
                      ? "bg-accent text-bg"
                      : isPast
                        ? "bg-gain/20 text-gain"
                        : "bg-bg-panel text-ink-muted"
                  )}
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink">{fsmLabel(state)}</p>
                  {isActive && (
                    <p className="text-xs text-accent">{snapshot.aiDecision}</p>
                  )}
                </div>
                {isActive && <Badge tone="accent">ACTIVE</Badge>}
                {isPast && !isActive && <Badge tone="gain">DONE</Badge>}
              </motion.div>
            );
          })}
        </div>
      </Panel>

      <div className="space-y-4">
        <Panel>
          <PanelHeader title="Active State Detail" />
          <div className="space-y-4 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-muted">Status</span>
              <Badge tone="accent">{fsmLabel(snapshot.currentState)}</Badge>
            </div>
            <ConfidenceMeter value={snapshot.confidence} />
            <div>
              <p className="mb-2 text-xs text-ink-muted">Entry conditions</p>
              <ul className="space-y-1.5">
                {snapshot.entryConditions.map((c) => (
                  <li key={c.label} className="flex items-center gap-2 text-sm">
                    <span className={c.met ? "text-gain" : "text-ink-faint"}>
                      {c.met ? "✓" : "○"}
                    </span>
                    <span className={c.met ? "text-ink" : "text-ink-muted"}>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs text-ink-muted">Exit conditions</p>
              <ul className="space-y-1.5">
                {snapshot.exitConditions.map((c) => (
                  <li key={c.label} className="flex items-center gap-2 text-sm">
                    <span className={c.met ? "text-warn" : "text-ink-faint"}>
                      {c.met ? "✓" : "○"}
                    </span>
                    <span className={c.met ? "text-ink" : "text-ink-muted"}>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-sm border border-border bg-bg-elevated p-3 text-sm text-ink-muted">
              {snapshot.notes}
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
