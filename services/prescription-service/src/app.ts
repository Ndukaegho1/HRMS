import cors from "cors";
import express from "express";
import prescriptionRoutes from "./routes/prescription.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/prescriptions", prescriptionRoutes);

// Keep existing gateway compatibility.
app.use("/api/v1/prescriptions", prescriptionRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Prescription service is running"
  });
});

app.use(errorMiddleware);

export default app;
