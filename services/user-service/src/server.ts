import mongoose from "mongoose";
import app from "./app";
import { env } from "./config/env";

const startServer = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log("User service database connected");

    app.listen(env.PORT, () => {
      console.log(`User service running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start user service:", error);
    process.exit(1);
  }
};

startServer();
