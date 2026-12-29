import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

import logger from "./middleware/logger.js";
import todoRoutes from "./routes/todos.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse incoming JSON
app.use(express.json());

// Log incoming requests
app.use(logger);

// Serve frontend files
app.use(express.static(path.join(__dirname, "../public")));

// API routes
app.use("/todos", todoRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "success",
    message: "Todo API is running",
  });
});

// Handle unknown API routes
app.use("/todos", (req, res) => {
  res.status(404).json({
    error: "Todo endpoint not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal server error",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Todo API running at http://localhost:${PORT}`);
});
