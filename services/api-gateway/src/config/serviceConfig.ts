import { env } from "./env";
import { services } from "./services";

export const serviceConfig = {
  port: env.PORT,
  frontendUrl: env.FRONTEND_URL,
  targets: {
    auth: services.auth,
    users: services.user,
    patients: services.patient,
    consultations: services.consultation,
    queue: services.queue,
    prescriptions: services.prescription,
    files: services.file,
    notifications: services.notification
  }
};
