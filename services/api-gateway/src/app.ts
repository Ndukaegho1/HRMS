import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import authProxy from "./routes/auth.proxy";
import consultationProxy from "./routes/consultation.proxy";
import departmentProxy from "./routes/department.proxy";
import fileProxy from "./routes/file.proxy";
import notificationProxy from "./routes/notification.proxy";
import patientProxy from "./routes/patient.proxy";
import prescriptionProxy from "./routes/prescription.proxy";
import queueProxy from "./routes/queue.proxy";
import userProxy from "./routes/user.proxy";
import visitProxy from "./routes/visit.proxy";
import { errorMiddleware } from "./middlewares/error.middleware";
import { rateLimitMiddleware } from "./middlewares/rate-limit.middleware";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);
app.use(morgan("dev"));
app.use(rateLimitMiddleware);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "API Gateway is running"
  });
});

const registerRoutes = (prefix: "/api" | "/api/v1") => {
  app.use(`${prefix}/auth`, authProxy);
  app.use(`${prefix}/users`, userProxy);
  app.use(`${prefix}/departments`, departmentProxy);
  app.use(`${prefix}/patients`, patientProxy);
  app.use(`${prefix}/visits`, visitProxy);
  app.use(`${prefix}/consultations`, consultationProxy);
  app.use(`${prefix}/queue`, queueProxy);
  app.use(`${prefix}/prescriptions`, prescriptionProxy);
  app.use(`${prefix}/files`, fileProxy);
  app.use(`${prefix}/notifications`, notificationProxy);
};

registerRoutes("/api");
registerRoutes("/api/v1");

app.use(errorMiddleware);
