import express from "express";
import cors from "cors";
import patientRoutes from "./routes/patient.routes";
import visitRoutes from "./routes/visit.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/patients", patientRoutes);
app.use("/visits", visitRoutes);

// Keep existing gateway compatibility.
app.use("/api/v1/patients", patientRoutes);
app.use("/api/v1/visits", visitRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Patient service is running"
  });
});

export default app;

