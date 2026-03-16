import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl px-4 py-3 shadow-glow-lg">
      <p className="text-xs t-muted mb-1">{label}</p>
      <p className="text-lg font-bold text-emerald-500">
        ${parseFloat(payload[0].value).toFixed(2)}
      </p>
      {payload[1] && (
        <p className="text-xs text-blue-500 mt-0.5">
          {parseInt(payload[1].value, 10).toLocaleString()} impressions
        </p>
      )}
    </div>
  );
}

export default function EarningsChart({ data, loading }) {
  if (loading) {
    return (
      <div className="glass rounded-2xl p-6 gradient-border h-[400px]">
        <div className="h-5 shimmer-bg rounded w-36 mb-4" />
        <div className="h-[320px] shimmer-bg rounded-xl" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="glass rounded-2xl p-6 gradient-border h-[400px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 t-muted" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75Z" />
            </svg>
          </div>
          <p className="t-muted text-sm">No data yet. Sync to see charts.</p>
        </div>
      </div>
    );
  }

  const chartData = data.map((d) => ({
    date: new Date(d.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    earnings: parseFloat(d.earnings),
    impressions: parseInt(d.impressions, 10),
  }));

  return (
    <motion.div
      className="glass rounded-2xl p-6 gradient-border"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold t-heading">Daily Earnings</h3>
          <p className="text-xs t-muted mt-0.5">Revenue trend over selected period</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-primary-400" />
            <span className="t-muted">Earnings</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/50" />
            <span className="t-muted">Impressions</span>
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#818cf8" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="impressionsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: "#64748b" }}
            axisLine={{ stroke: "rgba(148,163,184,0.15)" }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickFormatter={(v) => `$${v}`}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(99,102,241,0.2)" }} />
          <Area
            type="monotone"
            dataKey="impressions"
            stroke="rgba(34,211,238,0.3)"
            fill="url(#impressionsGrad)"
            strokeWidth={1.5}
            yAxisId={0}
            hide
          />
          <Area
            type="monotone"
            dataKey="earnings"
            stroke="#818cf8"
            fill="url(#earningsGrad)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: "#818cf8", stroke: "#1e1b4b", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
