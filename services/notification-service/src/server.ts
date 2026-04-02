import { connectDb } from "./config/db";
import { env } from "./config/env";
import { app } from "./app";
import { logger } from "./utils/logger";

async function bootstrap() {
  await connectDb();

  app.listen(env.PORT, () => {
    logger.info("notification-service running on port " + env.PORT);
  });
}

bootstrap().catch((error) => {
  logger.error("Failed to bootstrap service", error);
  process.exit(1);
});
