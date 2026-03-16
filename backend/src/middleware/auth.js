import { DEMO_USER } from "../data/dummy.js";

// No-op in demo mode — no real OAuth needed
export function configurePassport() {}

// Auto-inject demo user on every request
export function demoAuth(req, _res, next) {
  req.user = { ...DEMO_USER };
  req.isAuthenticated = () => true;
  next();
}

export function requireAuth(req, res, next) {
  if (req.user) return next();
  res.status(401).json({ success: false, error: "Authentication required" });
}
