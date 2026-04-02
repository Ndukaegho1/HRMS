import cors from "cors";
import express, { type Response } from "express";
import { env } from "./config/env";
import authRoutes from "./routes/auth.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api/v1/auth", authRoutes);

app.get("/health", (_req, res): Response => {
  return res.status(200).json({
    success: true,
    message: "Auth service is running"
  });
});

app.use(errorMiddleware);

export default app;
