import authRoutes from "./routes/authRoutes";
import express from "express";
import cors from "cors";

import storeRoutes from "./routes/storeRoutes";
import categoryRoutes from "./routes/categoryRoutes";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to SmartMart Backend!"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartMart backend is running!"
  });
});

app.use("/stores", storeRoutes);
app.use("/stores", categoryRoutes);
app.use("/stores", productRoutes);

export default app;
