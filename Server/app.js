import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env file first, then template.env as fallback
dotenv.config({ path: path.join(__dirname, ".env") });
import appRoutes from "./routes/app.routes.js";
const app = express();
const PORT = process.env.PORT || 5000;


console.log(
  "🔗 NVIDIA_API_URL:",
  process.env.NVIDIA_API_URL ||
    "https://integrate.api.nvidia.com/v1/chat/completions",
);

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/healthCheck", (req, res) => {
  res.send("Ok");
});
app.use("/api", appRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
