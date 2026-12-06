import "dotenv/config";
import express from "express";
import pool from "./Configs/db.js";

const app = express();

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
  res.send("Server is running");
});

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Orbit backend is healthy",
        timestamp: new Date().toISOString()
    });
});

// DB Connection and Server Start
const startServer = async () => {
  try {
    await pool.query("SELECT 1");

    console.log("Database connection successful");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

startServer();
