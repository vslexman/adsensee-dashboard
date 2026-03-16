import { ALL_REPORTS } from "../data/dummy.js";

export async function upsertReports() {
  // No-op — data is pre-generated
}

export async function getReportsByDateRange(_userId, startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const byDate = new Map();

  for (const r of ALL_REPORTS) {
    const d = new Date(r.date);
    if (d < start || d > end) continue;

    const existing = byDate.get(r.date) || {
      date: r.date,
      earnings: 0,
      impressions: 0,
      clicks: 0,
    };

    byDate.set(r.date, {
      date: r.date,
      earnings: existing.earnings + r.earnings,
      impressions: existing.impressions + r.impressions,
      clicks: existing.clicks + r.clicks,
    });
  }

  return Array.from(byDate.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((row) => ({
      ...row,
      earnings: parseFloat(row.earnings.toFixed(4)),
      ctr: row.impressions > 0
        ? parseFloat(((row.clicks / row.impressions) * 100).toFixed(4))
        : 0,
      rpm: row.impressions > 0
        ? parseFloat(((row.earnings / row.impressions) * 1000).toFixed(4))
        : 0,
    }));
}

export async function getTopAdUnits(_userId, startDate, endDate, limit = 5) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const byUnit = new Map();

  for (const r of ALL_REPORTS) {
    const d = new Date(r.date);
    if (d < start || d > end) continue;

    const existing = byUnit.get(r.adUnit) || {
      ad_unit: r.adUnit,
      total_earnings: 0,
      total_impressions: 0,
      total_clicks: 0,
    };

    byUnit.set(r.adUnit, {
      ad_unit: r.adUnit,
      total_earnings: existing.total_earnings + r.earnings,
      total_impressions: existing.total_impressions + r.impressions,
      total_clicks: existing.total_clicks + r.clicks,
    });
  }

  return Array.from(byUnit.values())
    .sort((a, b) => b.total_earnings - a.total_earnings)
    .slice(0, limit)
    .map((u) => ({
      ...u,
      total_earnings: parseFloat(u.total_earnings.toFixed(2)),
    }));
}
