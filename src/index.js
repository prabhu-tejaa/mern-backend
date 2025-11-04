
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

const authRoutes = require("./routers/authRoutes");

const app = express();
const isLoggedIn = require("./middleware/isLoggedIn");

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60,
    httpOnly: true,
    secure: false
  }
}));

app.get("/dashboard", isLoggedIn, (req, res) => {
  res.send("Welcome to dashboard, user: " + req.session.userId);
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ DB Error:", err));


app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.get("/me", (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ msg: "Not logged in" });
  }
  res.json({ msg: "Logged in", userId: req.session.userId });
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running at http://localhost:${process.env.PORT}`)
);
