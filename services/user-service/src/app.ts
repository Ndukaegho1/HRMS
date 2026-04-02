import cors from "cors";
import express from "express";
import { env } from "./config/env";
import userRoutes from "./routes/user.routes";
import departmentRoutes from "./routes/department.routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true
  })
);
app.use(express.json());

app.get("/health", (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "User service is running"
  });
});

app.use("/users", userRoutes);
app.use("/departments", departmentRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/departments", departmentRoutes);

app.use(errorMiddleware);

export default app;
