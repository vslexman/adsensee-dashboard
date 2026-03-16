import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

const icons = {
  earnings: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  ),
  impressions: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  ),
  clicks: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M7.757 14.743l-1.59 1.59M6 10.5H3.75m4.007-4.243-1.59-1.59" />
    </svg>
  ),
  ctr: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  ),
  rpm: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
    </svg>
  ),
  days: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
    </svg>
  ),
};

function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-5 shimmer-bg">
      <div className="h-3 bg-slate-700/50 rounded w-3/4 mb-3" />
      <div className="h-7 bg-slate-700/50 rounded w-1/2" />
    </div>
  );
}

export default function StatsGrid({ totals, days, loading }) {
  const avgCtr =
    totals.impressions > 0
      ? ((totals.clicks / totals.impressions) * 100).toFixed(2)
      : "0.00";

  const avgRpm =
    totals.impressions > 0
      ? ((totals.earnings / totals.impressions) * 1000).toFixed(2)
      : "0.00";

  const stats = [
    { label: "Total Earnings", value: `$${totals.earnings.toFixed(2)}`, icon: icons.earnings, gradient: "from-emerald-500 to-green-400", iconBg: "bg-emerald-500/15 text-emerald-400" },
    { label: "Impressions", value: totals.impressions.toLocaleString(), icon: icons.impressions, gradient: "from-blue-500 to-cyan-400", iconBg: "bg-blue-500/15 text-blue-400" },
    { label: "Clicks", value: totals.clicks.toLocaleString(), icon: icons.clicks, gradient: "from-violet-500 to-purple-400", iconBg: "bg-violet-500/15 text-violet-400" },
    { label: "Avg CTR", value: `${avgCtr}%`, icon: icons.ctr, gradient: "from-amber-500 to-orange-400", iconBg: "bg-amber-500/15 text-amber-400" },
    { label: "Avg RPM", value: `$${avgRpm}`, icon: icons.rpm, gradient: "from-rose-500 to-pink-400", iconBg: "bg-rose-500/15 text-rose-400" },
    { label: "Days", value: days, icon: icons.days, gradient: "from-slate-400 to-slate-300", iconBg: "bg-slate-500/15 text-slate-400" },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s) => <SkeletonCard key={s.label} />)}
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={item}
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass rounded-2xl p-5 gradient-border cursor-default group"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] t-label uppercase tracking-wider font-medium">{stat.label}</p>
            <div className={`w-7 h-7 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
              {stat.icon}
            </div>
          </div>
          <p className={`text-2xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
            {stat.value}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
}
