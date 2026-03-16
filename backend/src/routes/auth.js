import { Router } from "express";
import { DEMO_USER } from "../data/dummy.js";

const router = Router();

// In demo mode, always return the demo user
router.get("/me", (req, res) => {
  const { id, email, display_name } = req.user;
  res.json({ success: true, data: { id, email, displayName: display_name } });
});

router.get("/google", (_req, res) => {
  // Skip OAuth — redirect straight back
  res.redirect("http://localhost:3000");
});

router.post("/logout", (_req, res) => {
  res.json({ success: true });
});

export default router;
