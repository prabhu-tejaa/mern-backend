const userRepository = require("../repositories/userRepository");
const { hashPassword, comparePassword } = require("../utils/password");

class AuthService {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new Error("Email already exists");

    const hashed = await hashPassword(password);
    await userRepository.createUser({ name, email, password: hashed });
  }

  async login(email, password, session) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new Error("Invalid credentials");

    const match = await comparePassword(password, user.password);
    if (!match) throw new Error("Invalid credentials");

    session.userId = user._id;
    return user;
  }

  async deleteAccount(session) {
    const user = await userRepository.findById(session.userId);
    if (!user) throw new Error("User not found");

    await userRepository.deleteById(session.userId);
    return user;
  }

  async updateAccount(session, data) {
    if (data.password) {
      data.password = await hashPassword(data.password);
    }

    const user = await userRepository.updateById(session.userId, data);
    if (!user) throw new Error("User not found");

    return user;
  }
}

module.exports = new AuthService();
