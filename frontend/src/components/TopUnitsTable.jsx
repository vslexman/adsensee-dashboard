import { motion } from "framer-motion";

const rowVariants = {
  hidden: { opacity: 0, x: -12 },
  show: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06, duration: 0.35, ease: "easeOut" },
  }),
};

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-800/50">
      <td className="py-4"><div className="h-4 shimmer-bg rounded w-3/4" /></td>
      <td className="py-4"><div className="h-4 shimmer-bg rounded w-16 ml-auto" /></td>
      <td className="py-4"><div className="h-4 shimmer-bg rounded w-20 ml-auto" /></td>
      <td className="py-4"><div className="h-4 shimmer-bg rounded w-12 ml-auto" /></td>
    </tr>
  );
}

function ProgressBar({ value, max }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="w-full bg-primary-500/10 rounded-full h-1.5 mt-1">
      <motion.div
        className="h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-violet-400"
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      />
    </div>
  );
}

export default function TopUnitsTable({ units, loading }) {
  if (loading) {
    return (
      <div className="glass rounded-2xl p-6 gradient-border">
        <h3 className="text-lg font-semibold t-heading mb-4">Top Ad Units</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left t-label border-b border-slate-800/50">
              <th className="pb-3 font-medium text-xs uppercase tracking-wider">Ad Unit</th>
              <th className="pb-3 font-medium text-xs uppercase tracking-wider text-right">Earnings</th>
              <th className="pb-3 font-medium text-xs uppercase tracking-wider text-right">Impressions</th>
              <th className="pb-3 font-medium text-xs uppercase tracking-wider text-right">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
          </tbody>
        </table>
      </div>
    );
  }

  if (!units || units.length === 0) {
    return (
      <div className="glass rounded-2xl p-6 gradient-border">
        <h3 className="text-lg font-semibold t-heading mb-2">Top Ad Units</h3>
        <p className="t-muted text-sm">No ad unit data available.</p>
      </div>
    );
  }

  const maxEarnings = Math.max(...units.map((u) => parseFloat(u.total_earnings)));

  return (
    <motion.div
      className="glass rounded-2xl p-6 gradient-border"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold t-heading">Top Ad Units</h3>
          <p className="text-xs t-muted mt-0.5">Ranked by revenue</p>
        </div>
        <span className="text-xs t-faint">{units.length} units</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left t-label border-b border-slate-800/50">
              <th className="pb-3 font-medium text-[11px] uppercase tracking-wider">#</th>
              <th className="pb-3 font-medium text-[11px] uppercase tracking-wider">Ad Unit</th>
              <th className="pb-3 font-medium text-[11px] uppercase tracking-wider text-right">Earnings</th>
              <th className="pb-3 font-medium text-[11px] uppercase tracking-wider text-right">Impressions</th>
              <th className="pb-3 font-medium text-[11px] uppercase tracking-wider text-right">Clicks</th>
            </tr>
          </thead>
          <tbody>
            {units.map((unit, i) => (
              <motion.tr
                key={unit.ad_unit || i}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="show"
                className="border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors"
              >
                <td className="py-4 pr-3">
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                    i === 0 ? "bg-amber-500/15 text-amber-500" :
                    i === 1 ? "bg-slate-500/15 t-muted" :
                    i === 2 ? "bg-orange-500/15 text-orange-500" :
                    "bg-slate-500/10 t-faint"
                  }`}>
                    {i + 1}
                  </span>
                </td>
                <td className="py-4">
                  <p className="font-medium t-heading">{unit.ad_unit}</p>
                  <ProgressBar value={parseFloat(unit.total_earnings)} max={maxEarnings} />
                </td>
                <td className="py-4 text-right">
                  <span className="font-semibold text-emerald-500">
                    ${parseFloat(unit.total_earnings).toFixed(2)}
                  </span>
                </td>
                <td className="py-4 text-right t-muted">
                  {parseInt(unit.total_impressions, 10).toLocaleString()}
                </td>
                <td className="py-4 text-right t-muted">
                  {parseInt(unit.total_clicks, 10).toLocaleString()}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
