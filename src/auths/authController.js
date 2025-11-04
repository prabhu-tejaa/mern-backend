const User = require("../models/user");
const bcrypt = require("bcryptjs");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (req.session.userId) {
      return res.status(400).json({ msg: "You are already logged in" });
    }
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ msg: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashed });
    res.status(201).json({ msg: "Registered successfully" });

  } catch (err) {
    res.status(500).json({ msg: "Registration failed", err });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (req.session.userId) {
      return res.status(400).json({ msg: "You are already logged in" });
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Invalid credentials" });

    req.session.userId = user._id;

    console.log("SESSION DATA:", req.session);

    res.json({ 
      msg: "Login successful",
      session: req.session
    });

  } catch (err) {
    res.status(500).json({ msg: "Login failed", err });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.json({ msg: "Logged out" });
  });
};

exports.deleteAccount = async (req, res) => {
  try {
    const user = await User.findById(req.session.userId).select("name email");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    await User.findByIdAndDelete(req.session.userId);

    req.session.destroy(() => {
      console.log(`🗑️ Deleted user: ${user.name} (${user.email})`);

      res.json({
        msg: "User account deleted",
        deletedUser: {
          name: user.name,
          email: user.email
        }
      });
    });

  } catch (err) {
    res.status(500).json({ msg: "Failed to delete account", err });
  }
};

exports.updateAccount = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    let updateData = {};

    if (name) updateData.name = name;
    if (email) updateData.email = email;

    // If password provided, hash it
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updateData.password = hashed;
    }

    const user = await User.findByIdAndUpdate(
      req.session.userId,
      updateData,
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({ msg: "Account updated", user });

  } catch (err) {
    res.status(500).json({ msg: "Failed to update account", err });
  }
};
