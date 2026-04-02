import { env } from "./env";

export const serviceConfig = {
  name: env.SERVICE_NAME,
  port: env.PORT
};
