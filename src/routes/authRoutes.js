const router = require("express").Router();

const {
  register,
  login,
  logout,
  deleteAccount,
  updateAccount
} = require("../controllers/authController");

const isLoggedIn = require("../middleware/isLoggedIn");
const guestOnly = require("../middleware/guestOnly");

// Routes for NOT logged-in users
router.post("/register", guestOnly, register);
router.post("/login", guestOnly, login);

// Routes for logged-in users only
router.post("/logout", isLoggedIn, logout);
router.delete("/delete", isLoggedIn, deleteAccount);
router.put("/update", isLoggedIn, updateAccount);

module.exports = router;
