"use client";

import { useState } from "react";
import { getStrategies } from "@/lib/selectors";
import { formatPct, formatUsd } from "@/lib/format";
import {
  Badge,
  KpiStat,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import {
  ChartDrawdown,
  ChartEquity,
  ChartMonthly,
} from "@/components/charts/Charts";

export default function StrategiesPage() {
  const strategies = getStrategies();
  const [selectedId, setSelectedId] = useState(strategies[0].id);
  const [toast, setToast] = useState<string | null>(null);
  const selected = strategies.find((s) => s.id === selectedId) ?? strategies[0];

  function queueBacktest() {
    setToast("Queued for backtest (demo)");
    setTimeout(() => setToast(null), 2500);
  }

  return (
    <div>
      <PageHeader
        title="Strategy Laboratory"
        description="Build rules, inspect AI scores, and review backtests — demo is read-only with rich seed performance."
      />

      {toast && (
        <div className="mb-4 rounded-sm border border-accent/40 bg-accent-soft px-3 py-2 text-sm text-accent">
          {toast}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Panel>
          <PanelHeader title="Strategies" />
          <div className="p-2">
            {strategies.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedId(s.id)}
                className={`mb-1 w-full rounded-sm px-3 py-2.5 text-left ${
                  selectedId === s.id
                    ? "bg-accent-soft"
                    : "hover:bg-bg-elevated"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-ink">{s.name}</span>
                  <Badge
                    tone={
                      s.status === "ACTIVE"
                        ? "gain"
                        : s.status === "MONITORING"
                          ? "warn"
                          : "neutral"
                    }
                  >
                    {s.status}
                  </Badge>
                </div>
                <p className="mt-1 font-mono text-xs text-gain">
                  {formatPct(s.returnPct)} · AI {s.aiScore}
                </p>
              </button>
            ))}
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <PanelHeader title="Strategy Builder" subtitle={selected.name} />
            <div className="grid gap-4 p-4 md:grid-cols-2">
              <Field label="Strategy Name" value={selected.name} />
              <Field label="Market" value={selected.market} />
              <div>
                <p className="mb-2 text-xs text-ink-muted">Entry Rules</p>
                <div className="flex flex-wrap gap-2">
                  {selected.entryRules.map((r) => (
                    <Badge key={r} tone="accent">
                      {r}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs text-ink-muted">Exit Rules</p>
                <div className="flex flex-wrap gap-2">
                  {selected.exitRules.map((r) => (
                    <Badge key={r} tone="warn">
                      {r}
                    </Badge>
                  ))}
                </div>
              </div>
              <p className="md:col-span-2 text-sm text-ink-muted">
                {selected.description}
              </p>
              <button
                type="button"
                onClick={queueBacktest}
                className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-bg md:col-span-2 md:w-fit"
              >
                Run backtest
              </button>
            </div>
          </Panel>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            <KpiStat label="Total Return" value={formatPct(selected.backtest.totalReturn)} tone="gain" />
            <KpiStat label="Win Rate" value={`${selected.backtest.winRate}%`} />
            <KpiStat label="Max Drawdown" value={`${selected.backtest.maxDrawdown}%`} tone="loss" />
            <KpiStat label="Trades" value={selected.backtest.trades.toLocaleString()} />
            <KpiStat label="Sharpe" value={selected.backtest.sharpe.toFixed(2)} tone="accent" />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Panel>
              <PanelHeader
                title="Equity Curve"
                subtitle={selected.backtest.period}
              />
              <div className="p-4">
                <ChartEquity data={selected.backtest.equityCurve} />
              </div>
            </Panel>
            <Panel>
              <PanelHeader title="Drawdown" />
              <div className="p-4">
                <ChartDrawdown data={selected.backtest.drawdownCurve} />
              </div>
            </Panel>
            <Panel className="lg:col-span-2">
              <PanelHeader title="Monthly Performance" subtitle="Last 12 months" />
              <div className="p-4">
                <ChartMonthly data={selected.backtest.monthlyReturns} />
              </div>
            </Panel>
          </div>

          <Panel>
            <PanelHeader title="Live Allocation" />
            <div className="grid gap-3 p-4 sm:grid-cols-3">
              <KpiStat label="Capital" value={formatUsd(selected.capital)} />
              <KpiStat label="Live Return" value={formatPct(selected.returnPct)} tone="gain" />
              <KpiStat label="AI Score" value={`${selected.aiScore}%`} tone="accent" />
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1 text-xs text-ink-muted">{label}</p>
      <div className="rounded-sm border border-border bg-bg-elevated px-3 py-2 text-sm text-ink">
        {value}
      </div>
    </div>
  );
}
