import express from "express";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

// مسیرهای مربوط به احراز هویت
app.use("/api/auth", authRoutes);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Meeting Room API is running"
  });
});

export default app;