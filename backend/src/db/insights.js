// In-memory insight store
const insightStore = [];

export async function saveInsight(userId, insight) {
  const record = {
    id: insightStore.length + 1,
    user_id: userId,
    generated_at: new Date().toISOString(),
    period_start: insight.periodStart,
    period_end: insight.periodEnd,
    summary: insight.summary,
    anomaly: insight.anomaly,
    top_performer: insight.topPerformer,
    recommendation: insight.recommendation,
  };
  insightStore.unshift(record);
  return { ...record };
}

export async function getLatestInsight(userId) {
  const found = insightStore.find((i) => i.user_id === userId);
  return found ? { ...found } : null;
}

export async function getInsightHistory(userId, limit = 10) {
  return insightStore
    .filter((i) => i.user_id === userId)
    .slice(0, limit)
    .map((i) => ({ ...i }));
}
