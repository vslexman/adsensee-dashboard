import express from "express";
import cors from "cors";
import helmet from "helmet";

import config from "./config/env.js";
import { demoAuth } from "./middleware/auth.js";
import authRoutes from "./routes/auth.js";
import adsenseRoutes from "./routes/adsense.js";
import insightsRoutes from "./routes/insights.js";

const app = express();

// Security & parsing
app.use(helmet());
app.use(cors({ origin: config.frontendUrl, credentials: true }));
app.use(express.json());

// Demo auth — auto-login as demo user
app.use(demoAuth);

// Routes
app.use("/auth", authRoutes);
app.use("/api/adsense", adsenseRoutes);
app.use("/api/insights", insightsRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Global error handler
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  const message =
    config.nodeEnv === "production" ? "Internal server error" : err.message;
  res.status(status).json({ success: false, error: message });
});

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});

export default app;
