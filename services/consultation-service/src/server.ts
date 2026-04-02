import mongoose from "mongoose";
import app from "./app";

const PORT = process.env.PORT || 4004;
const MONGODB_URI = process.env.MONGODB_URI || process.env.MONGO_URI;

const startServer = async () => {
  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URI (or MONGO_URI) is required");
    }

    await mongoose.connect(MONGODB_URI);
    console.log("Consultation service database connected");

    app.listen(PORT, () => {
      console.log(`Consultation service running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start consultation service:", error);
    process.exit(1);
  }
};

void startServer();
