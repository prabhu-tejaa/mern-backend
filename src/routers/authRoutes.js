const router = require("express").Router();
const { register, login, logout, deleteAccount, updateAccount } = require("../auths/authController");
const isLoggedIn = require("../middleware/isLoggedIn");

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.delete("/delete", isLoggedIn, deleteAccount);
router.put("/update", isLoggedIn, updateAccount);

module.exports = router;
