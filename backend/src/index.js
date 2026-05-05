require("dotenv").config();
const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check — Render pings this to confirm the service is up
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Drugstore API is running" });
});

// Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`🚀 Drugstore API running on port ${PORT}`);
});
