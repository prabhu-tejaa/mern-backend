const authService = require("../services/authService");

exports.register = async (req, res) => {
  try {
    if (req.session.userId) {
      return res.status(400).json({ msg: "You are already logged in" });
    }

    const { name, email, password } = req.body;

    await authService.register({ name, email, password });

    res.status(201).json({ msg: "Registered successfully" });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    if (req.session.userId) {
      return res.status(400).json({ msg: "You are already logged in" });
    }

    const { email, password } = req.body;

    const user = await authService.login(email, password, req.session);

    res.json({
      msg: "Login successful",
      user: { id: user._id, email: user.email }
    });

  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.json({ msg: "Logged out" });
  });
};

exports.deleteAccount = async (req, res) => {
  try {
    const user = await authService.deleteAccount(req.session);

    req.session.destroy(() => {
      res.json({
        msg: "User account deleted",
        deletedUser: { name: user.name, email: user.email }
      });
    });

  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

exports.updateAccount = async (req, res) => {
  try {
    const updatedUser = await authService.updateAccount(req.session, req.body);

    res.json({
      msg: "Account updated",
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email
      }
    });

  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};
