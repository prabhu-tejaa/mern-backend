const router = require("express").Router();
const isLoggedIn = require("../middleware/isLoggedIn");

router.get("/dashboard", isLoggedIn, (req, res) => {
  res.send("Welcome to dashboard, user: " + req.session.userId);
});

router.get("/me", isLoggedIn, (req, res) => {
  res.json({
    msg: "Logged in",
    userId: req.session.userId
  });
});

module.exports = router;
