import cors from "cors";
import express from "express";
import queueRoutes from "./routes/queue.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/queue", queueRoutes);

// Keep existing gateway compatibility.
app.use("/api/v1/queue", queueRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Queue service is running"
  });
});

app.use(errorMiddleware);

export default app;
