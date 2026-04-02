import dotenv from "dotenv";

dotenv.config();

const mongodbUri = process.env.MONGODB_URI ?? process.env.MONGO_URI;
const jwtSecret = process.env.JWT_SECRET;

if (!mongodbUri) {
  throw new Error("MONGODB_URI (or MONGO_URI) is required");
}

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required");
}

export const env = {
  PORT: process.env.PORT ?? "4001",
  MONGODB_URI: mongodbUri,
  JWT_SECRET: jwtSecret,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "7d",
  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:5173"
};
