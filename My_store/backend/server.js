import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// Connect to DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => res.send("API is running..."));

app.listen(process.env.PORT || 4000, () => {
  console.log("MONGO_URI:", process.env.MONGO_URI);

  console.log(`🚀 Server running on port ${process.env.PORT || 4000}`);
});
