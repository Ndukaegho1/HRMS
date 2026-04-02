import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT || "4000"),
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
  AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL || "http://localhost:4001",
  USER_SERVICE_URL: process.env.USER_SERVICE_URL || "http://localhost:4002",
  PATIENT_SERVICE_URL: process.env.PATIENT_SERVICE_URL || "http://localhost:4003",
  CONSULTATION_SERVICE_URL:
    process.env.CONSULTATION_SERVICE_URL || "http://localhost:4004",
  QUEUE_SERVICE_URL: process.env.QUEUE_SERVICE_URL || "http://localhost:4005",
  PRESCRIPTION_SERVICE_URL:
    process.env.PRESCRIPTION_SERVICE_URL || "http://localhost:4006",
  FILE_SERVICE_URL: process.env.FILE_SERVICE_URL || "http://localhost:4007",
  NOTIFICATION_SERVICE_URL:
    process.env.NOTIFICATION_SERVICE_URL || "http://localhost:4008"
};
