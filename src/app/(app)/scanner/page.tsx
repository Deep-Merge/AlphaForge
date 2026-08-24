"use client";

import { useState } from "react";
import Link from "next/link";
import {
  getOpenTrades,
  getScanner,
  getSentiment,
} from "@/lib/selectors";
import {
  Badge,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";

export default function ScannerPage() {
  const opportunities = getScanner();
  const [selected, setSelected] = useState(opportunities[0].id);
  const item = opportunities.find((o) => o.id === selected) ?? opportunities[0];
  const sentiment = getSentiment().find((s) => s.symbol === item.symbol);
  const position = getOpenTrades().find((t) => t.symbol === item.symbol);

  return (
    <div>
      <PageHeader
        title="AI Market Scanner"
        description="Continuous scan across stocks, ETFs, crypto, and options — ranked by AI score."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Panel className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-border text-xs text-ink-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Symbol</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Class</th>
                <th className="px-4 py-3 font-medium">Bias</th>
                <th className="px-4 py-3 font-medium">Top reason</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map((o) => (
                <tr
                  key={o.id}
                  onClick={() => setSelected(o.id)}
                  className={`cursor-pointer border-b border-border/60 hover:bg-bg-elevated ${
                    selected === o.id ? "bg-accent-soft/50" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-mono font-medium text-ink">
                    {o.symbol}
                  </td>
                  <td className="px-4 py-3 font-mono text-accent">
                    {o.score}/100
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{o.assetClass}</td>
                  <td className="px-4 py-3">
                    <Badge
                      tone={
                        o.bias === "Bullish"
                          ? "gain"
                          : o.bias === "Bearish"
                            ? "loss"
                            : "neutral"
                      }
                    >
                      {o.bias}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">{o.reasons[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel>
          <PanelHeader title={`${item.symbol} Detail`} />
          <div className="space-y-4 p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-2xl text-accent">{item.score}</span>
              <Badge
                tone={
                  item.bias === "Bullish"
                    ? "gain"
                    : item.bias === "Bearish"
                      ? "loss"
                      : "neutral"
                }
              >
                {item.bias}
              </Badge>
            </div>
            <ul className="space-y-2">
              {item.reasons.map((r) => (
                <li key={r} className="text-sm text-ink-muted">
                  · {r}
                </li>
              ))}
            </ul>
            {sentiment && (
              <div className="rounded-sm border border-border bg-bg-elevated p-3">
                <p className="text-xs text-ink-muted">Sentiment</p>
                <p className="mt-1 text-sm text-ink">
                  +{sentiment.positive}% / {sentiment.neutral}% / −
                  {sentiment.negative}%
                </p>
                <p className="mt-1 text-xs text-ink-muted">{sentiment.summary}</p>
              </div>
            )}
            {position ? (
              <Link
                href={`/trades/${position.id}`}
                className="inline-block text-xs text-accent hover:underline"
              >
                Open position {position.id} →
              </Link>
            ) : (
              <p className="text-xs text-ink-faint">No open position in book</p>
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}
