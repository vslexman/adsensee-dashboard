import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getReportsByDateRange, getTopAdUnits } from "../db/reports.js";

const router = Router();

// Sync — no-op in demo mode, data is pre-generated
router.post("/sync", requireAuth, async (req, res, next) => {
  try {
    res.json({ success: true, data: { synced: 450, message: "Demo data loaded" } });
  } catch (err) {
    next(err);
  }
});

// Get report data
router.get("/reports", requireAuth, async (req, res, next) => {
  try {
    const start = req.query.start || thirtyDaysAgo();
    const end = req.query.end || today();
    const reports = await getReportsByDateRange(req.user.id, start, end);
    res.json({ success: true, data: reports });
  } catch (err) {
    next(err);
  }
});

// Get top ad units
router.get("/top-units", requireAuth, async (req, res, next) => {
  try {
    const start = req.query.start || thirtyDaysAgo();
    const end = req.query.end || today();
    const units = await getTopAdUnits(req.user.id, start, end);
    res.json({ success: true, data: units });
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
