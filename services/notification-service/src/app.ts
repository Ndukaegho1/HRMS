import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { notificationRouter } from "./routes/notification.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "notification-service healthy",
    data: {
      name: env.SERVICE_NAME,
      status: "ok",
      uptime: process.uptime()
    }
  });
});

app.use("/api/v1/notifications", notificationRouter);

app.use(errorMiddleware);
