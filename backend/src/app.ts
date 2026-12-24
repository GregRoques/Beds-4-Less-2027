import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import type { FacebookFeed } from "./facebook/types.js";
import { contactRouter } from "./routes/contact.js";
import { facebookFeedRouter } from "./routes/facebookFeed.js";

const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error("Unhandled error:", error instanceof Error ? error.message : error);
  res.status(500).json({ error: "Internal server error." });
};

export const createApp = (getFeed: () => Promise<FacebookFeed | null>) => {
  const app = express();
  // Apache runs on this machine. Without this, every visitor shares one rate limit.
  app.set("trust proxy", "loopback");
  app.use(cors({ origin: config.corsOrigin, methods: ["GET", "POST"], optionsSuccessStatus: 200 }));
  app.use(helmet());
  app.use(morgan(config.isProduction ? "combined" : "dev"));
  app.use(express.json({ limit: "10kb" }));
  app.use(express.urlencoded({ extended: false, limit: "10kb" }));
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 50,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: "Too many requests. Please try again later." },
    }),
  );
  app.use("/personaldata", contactRouter);
  app.use("/facebook-feed", facebookFeedRouter(getFeed));
  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });
  app.use(handleError);
  return app;
};
