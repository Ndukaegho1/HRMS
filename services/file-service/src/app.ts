import cors from "cors";
import express from "express";
import fileRoutes from "./routes/file.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/files", fileRoutes);

// Keep existing gateway compatibility.
app.use("/api/v1/files", fileRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "File service is running"
  });
});

app.use(errorMiddleware);

export default app;
