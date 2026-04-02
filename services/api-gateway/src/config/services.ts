import { env } from "./env";

export const services = {
  auth: env.AUTH_SERVICE_URL,
  user: env.USER_SERVICE_URL,
  patient: env.PATIENT_SERVICE_URL,
  consultation: env.CONSULTATION_SERVICE_URL,
  queue: env.QUEUE_SERVICE_URL,
  prescription: env.PRESCRIPTION_SERVICE_URL,
  file: env.FILE_SERVICE_URL,
  notification: env.NOTIFICATION_SERVICE_URL
};
