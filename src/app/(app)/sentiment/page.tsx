"use client";

import { useMemo, useState } from "react";
import { getNews, getSentiment } from "@/lib/selectors";
import { formatTime } from "@/lib/format";
import {
  Badge,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import type { EventType } from "@/lib/types";

export default function SentimentPage() {
  const sentiment = getSentiment();
  const news = getNews();
  const [type, setType] = useState<EventType | "all">("all");
  const [symbol, setSymbol] = useState("all");

  const filtered = useMemo(() => {
    return news.filter((n) => {
      if (type !== "all" && n.type !== type) return false;
      if (symbol !== "all" && n.symbol !== symbol) return false;
      return true;
    });
  }, [news, type, symbol]);

  return (
    <div>
      <PageHeader
        title="News & Sentiment Intelligence"
        description="AI analyzes news, earnings, and social sentiment across the watchlist."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {sentiment.map((s) => (
          <Panel key={s.symbol}>
            <PanelHeader title={`${s.symbol} Sentiment`} />
            <div className="p-4">
              <div className="mb-3 flex h-3 overflow-hidden rounded-full">
                <div
                  className="bg-gain"
                  style={{ width: `${s.positive}%` }}
                />
                <div
                  className="bg-ink-faint"
                  style={{ width: `${s.neutral}%` }}
                />
                <div
                  className="bg-loss"
                  style={{ width: `${s.negative}%` }}
                />
              </div>
              <div className="mb-3 flex justify-between font-mono text-xs text-ink-muted">
                <span className="text-gain">Positive {s.positive}%</span>
                <span>Neutral {s.neutral}%</span>
                <span className="text-loss">Negative {s.negative}%</span>
              </div>
              <p className="text-sm text-ink-muted">{s.summary}</p>
            </div>
          </Panel>
        ))}
      </div>

      <Panel className="mt-4">
        <PanelHeader
          title="Market Events"
          action={
            <div className="flex gap-2">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as EventType | "all")}
                className="rounded-sm border border-border bg-bg px-2 py-1 text-xs text-ink"
              >
                <option value="all">All types</option>
                <option value="earnings">Earnings</option>
                <option value="fed">Fed</option>
                <option value="volatility">Volatility</option>
                <option value="macro">Macro</option>
                <option value="company">Company</option>
              </select>
              <select
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                className="rounded-sm border border-border bg-bg px-2 py-1 text-xs text-ink"
              >
                <option value="all">All symbols</option>
                {sentiment.map((s) => (
                  <option key={s.symbol} value={s.symbol}>
                    {s.symbol}
                  </option>
                ))}
              </select>
            </div>
          }
        />
        <div className="divide-y divide-border">
          {filtered.map((n) => (
            <div key={n.id} className="px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  tone={
                    n.impact === "High"
                      ? "loss"
                      : n.impact === "Medium"
                        ? "warn"
                        : "neutral"
                  }
                >
                  {n.impact}
                </Badge>
                <Badge tone="info">{n.type}</Badge>
                {n.symbol && (
                  <span className="font-mono text-xs text-accent">{n.symbol}</span>
                )}
                <span className="font-mono text-[10px] text-ink-faint">
                  {formatTime(n.timestamp)}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-ink">{n.title}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{n.summary}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
