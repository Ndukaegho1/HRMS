import dotenv from "dotenv";

dotenv.config();

const mongodbUri = process.env.MONGODB_URI ?? process.env.MONGO_URI;

if (!mongodbUri) {
  throw new Error("MONGODB_URI (or MONGO_URI) is required");
}

export const env = {
  PORT: process.env.PORT ?? "4002",
  MONGODB_URI: mongodbUri,
  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:5173"
};
