import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import { useReports } from "../hooks/useReports.js";
import { useInsights } from "../hooks/useInsights.js";
import Header from "../components/Header.jsx";
import StatsGrid from "../components/StatsGrid.jsx";
import EarningsChart from "../components/EarningsChart.jsx";
import InsightCard from "../components/InsightCard.jsx";
import DatePicker from "../components/DatePicker.jsx";
import TopUnitsTable from "../components/TopUnitsTable.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [dateRange, setDateRange] = useState(() => {
    const end = new Date().toISOString().split("T")[0];
    const start = new Date(Date.now() - 30 * 86400000).toISOString().split("T")[0];
    return { start, end };
  });

  const { reports, topUnits, loading: reportsLoading, sync } = useReports(dateRange);
  const { insight, loading: insightLoading, generate } = useInsights();

  const totals = reports.reduce(
    (acc, r) => ({
      earnings: acc.earnings + parseFloat(r.earnings || 0),
      impressions: acc.impressions + parseInt(r.impressions || 0, 10),
      clicks: acc.clicks + parseInt(r.clicks || 0, 10),
    }),
    { earnings: 0, impressions: 0, clicks: 0 }
  );

  return (
    <div className="min-h-screen relative">
      {/* Ambient background glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-violet-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-cyan-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header user={user} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <motion.div
            className="flex flex-wrap items-center justify-between gap-4 mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div>
              <h2 className="text-2xl font-bold t-heading">Dashboard</h2>
              <p className="text-sm t-muted mt-0.5">Your AdSense performance at a glance</p>
            </div>
            <div className="flex items-center gap-3">
              <DatePicker dateRange={dateRange} onChange={setDateRange} />
              <motion.button
                onClick={() => sync(dateRange)}
                disabled={reportsLoading}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary"
              >
                {reportsLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Syncing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
                    </svg>
                    Sync Data
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>

          <StatsGrid totals={totals} days={reports.length} loading={reportsLoading} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
              <EarningsChart data={reports} loading={reportsLoading} />
            </div>
            <div>
              <InsightCard
                insight={insight}
                loading={insightLoading}
                onGenerate={() => generate(dateRange)}
              />
            </div>
          </div>

          <div className="mt-8">
            <TopUnitsTable units={topUnits} loading={reportsLoading} />
          </div>

          <div className="mt-12 pb-6 text-center">
            <p className="text-xs text-slate-700">
              AdSensee — AI-Powered AdSense Intelligence
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
