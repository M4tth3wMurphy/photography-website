import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import healthRoutes from "./routes/health.routes.js";
import photoRoutes from "./routes/photo.routes.js";
import authRoutes from "./routes/auth.routes.js";
import albumRoutes from "./routes/album.routes.js";

dotenv.config();

const app = express();

connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.use("/api/health", healthRoutes);
app.use("/api/photos", photoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/albums", albumRoutes);

app.use(notFound);
app.use(errorHandler);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
