import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { generateInsights } from "../services/claude.js";
import { getReportsByDateRange, getTopAdUnits } from "../db/reports.js";
import { saveInsight, getLatestInsight, getInsightHistory } from "../db/insights.js";

const router = Router();

// Generate new AI insight
router.post("/generate", requireAuth, async (req, res, next) => {
  try {
    const start = req.body.startDate || thirtyDaysAgo();
    const end = req.body.endDate || today();

    const [dailyTotals, topAdUnits] = await Promise.all([
      getReportsByDateRange(req.user.id, start, end),
      getTopAdUnits(req.user.id, start, end),
    ]);

    if (dailyTotals.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No report data found.",
      });
    }

    const insight = await generateInsights(
      { dailyTotals, topAdUnits },
      { start, end }
    );

    const saved = await saveInsight(req.user.id, {
      periodStart: start,
      periodEnd: end,
      ...insight,
    });

    res.json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
});

// Get latest insight
router.get("/latest", requireAuth, async (req, res, next) => {
  try {
    const insight = await getLatestInsight(req.user.id);
    res.json({ success: true, data: insight });
  } catch (err) {
    next(err);
  }
});

// Get insight history
router.get("/history", requireAuth, async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit || "10", 10), 50);
    const insights = await getInsightHistory(req.user.id, limit);
    res.json({ success: true, data: insights });
  } catch (err) {
    next(err);
  }
});

function thirtyDaysAgo() {
  const d = new Date();
  d.setDate(d.getDate() - 30);
  return d.toISOString().split("T")[0];
}

function today() {
  return new Date().toISOString().split("T")[0];
}

export default router;
