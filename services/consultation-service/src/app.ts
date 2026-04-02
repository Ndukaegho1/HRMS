import cors from "cors";
import express from "express";
import consultationRoutes from "./routes/consultation.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/consultations", consultationRoutes);

// Keep existing gateway compatibility.
app.use("/api/v1/consultations", consultationRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Consultation service is running"
  });
});

app.use(errorMiddleware);

export default app;
