import dotenv from "dotenv";
dotenv.config({ override: true });

const config = Object.freeze({
  port: parseInt(process.env.PORT || "4000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",

  anthropic: Object.freeze({
    apiKey: process.env.ANTHROPIC_API_KEY,
  }),

  session: Object.freeze({
    secret: process.env.SESSION_SECRET || "dev-secret-change-me",
  }),
});

export default config;
