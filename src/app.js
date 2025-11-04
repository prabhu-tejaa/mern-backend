require("dotenv").config();
const express = require("express");

const sessionConfig = require("./config/session");
const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Body parser
app.use(express.json());

// Session middleware
app.use(sessionConfig);

// DB Connection
connectDB();

// Mount routes
app.use("/auth", authRoutes);
app.use("/user", userRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("API Running...");
});

module.exports = app;
