"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const tooltipStyle = {
  backgroundColor: "#162238",
  border: "1px solid rgba(168,190,220,0.22)",
  borderRadius: 10,
  fontSize: 12,
  color: "#F2F6FC",
};

export function ChartEquity({
  data,
}: {
  data: { date: string; value: number }[];
}) {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid stroke="rgba(168,190,220,0.1)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={56}
            tickFormatter={(v) => `${(v / 1e6).toFixed(1)}M`}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#3ECFBE"
            fill="rgba(62,207,190,0.18)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartDrawdown({
  data,
}: {
  data: { date: string; value: number }[];
}) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid stroke="rgba(168,190,220,0.1)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={40}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#F07178"
            fill="rgba(240,113,120,0.16)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartMonthly({
  data,
}: {
  data: { month: string; value: number }[];
}) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer>
        <BarChart data={data.slice(-12)}>
          <CartesianGrid stroke="rgba(168,190,220,0.1)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#9AABC4", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={36}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.slice(-12).map((d) => (
              <Cell
                key={d.month}
                fill={d.value >= 0 ? "#3DD68C" : "#F07178"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChartAllocation({
  data,
}: {
  data: { sector: string; pct: number }[];
}) {
  return (
    <div className="space-y-2">
      {data.map((row) => (
        <div key={row.sector}>
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-ink-muted">{row.sector}</span>
            <span className="font-mono text-ink">{row.pct}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-bg/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent"
              style={{ width: `${row.pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
