module.exports = (req, res, next) => {
    if (req.session.userId) {
      return res.status(400).json({ msg: "You are already logged in" });
    }
    next();
  };
  