import cors from "cors";
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import issueRoutes from "./routes/issues.js";
import { notFound, errorHandler } from "./middleware/errors.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
  app.use(express.json({ limit: "100kb" }));
  app.use(
    "/api",
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: "draft-8",
      legacyHeaders: false
    })
  );

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "campus-connect-api" });
  });
  app.use("/api/issues", issueRoutes);

  const clientDist = resolve(process.cwd(), "client/dist");
  if (existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.use((req, res, next) => {
      if (req.method === "GET" && req.accepts("html")) {
        return res.sendFile(resolve(clientDist, "index.html"));
      }
      next();
    });
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
