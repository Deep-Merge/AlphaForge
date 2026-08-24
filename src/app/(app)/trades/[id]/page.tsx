import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDecisionsForTrade,
  getFsmForTrade,
  getFunds,
  getTradeById,
} from "@/lib/selectors";
import { formatDate, formatPct, formatUsd, fsmLabel } from "@/lib/format";
import {
  Badge,
  ConfidenceMeter,
  PageHeader,
  Panel,
  PanelHeader,
} from "@/components/ui/primitives";
import { DecisionTimeline } from "@/components/trades/DecisionTimeline";

export default async function TradeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const trade = getTradeById(id);
  if (!trade) notFound();

  const decisions = getDecisionsForTrade(trade.id);
  const fsm = getFsmForTrade(trade.id);
  const fund = getFunds().find((f) => f.id === trade.fundId);

  return (
    <div>
      <PageHeader
        title={trade.id}
        description={`${trade.symbol} · ${trade.side} · ${fund?.name ?? ""}`}
        action={
          <Link
            href="/trades"
            className="text-sm text-accent hover:underline"
          >
            ← Back to monitor
          </Link>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-1">
          <PanelHeader title="Trade Detail" />
          <div className="space-y-3 p-4 text-sm">
            <Row label="Symbol" value={trade.symbol} mono />
            <Row label="Side" value={trade.side} />
            <Row label="Entry" value={String(trade.entry)} mono />
            <Row label="Current" value={String(trade.current)} mono />
            <Row
              label="P/L"
              value={`${formatPct(trade.pnlPct)} (${formatUsd(trade.pnlAbs)})`}
            />
            <Row label="Quantity" value={trade.quantity.toLocaleString()} mono />
            <Row label="Opened" value={formatDate(trade.openedAt)} />
            <div className="flex items-center justify-between">
              <span className="text-ink-muted">FSM State</span>
              <Badge tone="accent">{fsmLabel(trade.fsmState)}</Badge>
            </div>
            {fsm && (
              <>
                <p className="pt-2 text-ink-muted">AI Decision</p>
                <p className="font-medium text-ink">{fsm.aiDecision}</p>
                <ConfidenceMeter value={fsm.confidence} />
                <Link
                  href={`/engine?position=${fsm.positionId}`}
                  className="inline-block text-xs text-accent hover:underline"
                >
                  Open in Decision Engine →
                </Link>
              </>
            )}
          </div>
        </Panel>

        <Panel className="lg:col-span-2">
          <PanelHeader
            title="AI Decision History"
            subtitle="Every gate from signal to current state"
          />
          <div className="p-4">
            <DecisionTimeline decisions={decisions} />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-muted">{label}</span>
      <span className={mono ? "font-mono text-ink" : "text-ink"}>{value}</span>
    </div>
  );
}
