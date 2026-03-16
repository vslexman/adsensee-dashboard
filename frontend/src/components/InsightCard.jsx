import { motion, AnimatePresence } from "framer-motion";

const sectionIcons = {
  Summary: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
    </svg>
  ),
  "Anomaly Detected": (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
    </svg>
  ),
  "Top Performer": (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.996.178-1.768-.767-1.768-1.768v-.236h16.036v.236c0 1.001-.772 1.946-1.768 1.768" />
    </svg>
  ),
  Recommendation: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  ),
};

const sectionColors = {
  Summary: "text-blue-500 bg-blue-500/10",
  "Anomaly Detected": "text-amber-500 bg-amber-500/10",
  "Top Performer": "text-emerald-500 bg-emerald-500/10",
  Recommendation: "text-violet-500 bg-violet-500/10",
};

export default function InsightCard({ insight, loading, onGenerate }) {
  return (
    <motion.div
      className="glass rounded-2xl p-6 gradient-border h-full flex flex-col"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-semibold t-heading">AI Insights</h3>
          <p className="text-xs t-muted mt-0.5">Powered by Claude</p>
        </div>
        <div className="flex items-center gap-1.5 bg-violet-500/10 text-violet-500 px-2.5 py-1 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-400" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wider">AI</span>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {[1, 0.75, 0.5, 0.65].map((w, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3 shimmer-bg rounded w-24" />
                  <div className="h-3 shimmer-bg rounded" style={{ width: `${w * 100}%` }} />
                </div>
              ))}
            </motion.div>
          ) : insight ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 text-sm"
            >
              <Section title="Summary" text={insight.summary} />
              <Section title="Anomaly Detected" text={insight.anomaly} />
              <Section title="Top Performer" text={insight.top_performer || insight.topPerformer} />
              <Section title="Recommendation" text={insight.recommendation} />
              <p className="text-[10px] t-faint pt-1">
                Generated {new Date(insight.generated_at).toLocaleString()}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-8 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-3 animate-float">
                <svg className="w-7 h-7 text-violet-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                </svg>
              </div>
              <p className="t-body text-sm font-medium">No insights yet</p>
              <p className="t-muted text-xs mt-1">Click below to analyze your data</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.button
        onClick={onGenerate}
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="btn-accent w-full mt-5"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Analyzing...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
            </svg>
            Generate Insights
          </span>
        )}
      </motion.button>
    </motion.div>
  );
}

function Section({ title, text }) {
  if (!text) return null;
  const icon = sectionIcons[title];
  const color = sectionColors[title] || "t-muted bg-slate-500/10";
  return (
    <div className="group">
      <div className="flex items-center gap-2 mb-1">
        <span className={`w-5 h-5 rounded-md ${color} flex items-center justify-center`}>
          {icon}
        </span>
        <p className="text-xs font-semibold t-label uppercase tracking-wider">{title}</p>
      </div>
      <p className="t-body leading-relaxed pl-7">{text}</p>
    </div>
  );
}
