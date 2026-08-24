"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getFunds, getOpenTrades } from "@/lib/selectors";
import { cn, formatPct, formatUsd, fsmLabel } from "@/lib/format";
import { Badge, PageHeader, Panel } from "@/components/ui/primitives";
import type { Trade } from "@/lib/types";

function TradesContent() {
  const funds = getFunds();
  const base = getOpenTrades();
  const [trades, setTrades] = useState(base);
  const [fund, setFund] = useState("all");
  const [side, setSide] = useState("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setTrades((prev) =>
        prev.map((t) => {
          const jitter = 1 + (Math.random() - 0.5) * 0.001;
          const current = Number((t.current * jitter).toFixed(2));
          const raw =
            t.side === "Long"
              ? ((current - t.entry) / t.entry) * 100
              : ((t.entry - current) / t.entry) * 100;
          return {
            ...t,
            current,
            pnlPct: Number(raw.toFixed(2)),
            pnlAbs: Math.round(
              (t.side === "Long" ? current - t.entry : t.entry - current) *
                t.quantity
            ),
          };
        })
      );
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    return trades.filter((t) => {
      if (fund !== "all" && t.fundId !== fund) return false;
      if (side !== "all" && t.side !== side) return false;
      if (q && !`${t.symbol} ${t.id}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      return true;
    });
  }, [trades, fund, side, q]);

  return (
    <div>
      <PageHeader
        title="Live Trade Monitor"
        description="Professional terminal view of open positions with live AI state."
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search symbol or trade ID"
          className="rounded-sm border border-border bg-bg-panel px-3 py-2 text-sm text-ink outline-none focus:border-accent"
        />
        <select
          value={fund}
          onChange={(e) => setFund(e.target.value)}
          className="rounded-sm border border-border bg-bg-panel px-3 py-2 text-sm text-ink"
        >
          <option value="all">All funds</option>
          {funds.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <select
          value={side}
          onChange={(e) => setSide(e.target.value)}
          className="rounded-sm border border-border bg-bg-panel px-3 py-2 text-sm text-ink"
        >
          <option value="all">All sides</option>
          <option value="Long">Long</option>
          <option value="Short">Short</option>
        </select>
      </div>

      <Panel className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-border text-xs text-ink-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Symbol</th>
              <th className="px-4 py-3 font-medium">Side</th>
              <th className="px-4 py-3 font-medium">Entry</th>
              <th className="px-4 py-3 font-medium">Current</th>
              <th className="px-4 py-3 font-medium">P/L</th>
              <th className="px-4 py-3 font-medium">AI State</th>
              <th className="px-4 py-3 font-medium">Trade</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <TradeRow key={t.id} trade={t} />
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}

function TradeRow({ trade: t }: { trade: Trade }) {
  return (
    <tr className="border-b border-border/60 transition hover:bg-bg-elevated">
      <td className="px-4 py-3 font-mono font-medium text-ink">{t.symbol}</td>
      <td className="px-4 py-3">
        <Badge tone={t.side === "Long" ? "gain" : "loss"}>{t.side}</Badge>
      </td>
      <td className="px-4 py-3 font-mono text-ink-muted">{t.entry}</td>
      <td className="px-4 py-3 font-mono text-ink">{t.current}</td>
      <td
        className={cn(
          "px-4 py-3 font-mono",
          t.pnlPct >= 0 ? "text-gain" : "text-loss"
        )}
      >
        {formatPct(t.pnlPct)}
        <span className="ml-1 text-ink-faint">
          {formatUsd(t.pnlAbs)}
        </span>
      </td>
      <td className="px-4 py-3">
        <Badge tone="accent">{fsmLabel(t.fsmState)}</Badge>
      </td>
      <td className="px-4 py-3">
        <Link href={`/trades/${t.id}`} className="font-mono text-xs text-accent hover:underline">
          {t.id}
        </Link>
      </td>
    </tr>
  );
}

export default function TradesPage() {
  return (
    <Suspense>
      <TradesContent />
    </Suspense>
  );
}
