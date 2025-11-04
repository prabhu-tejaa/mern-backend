const User = require("../models/user");

class UserRepository {
  async findByEmail(email) {
    return User.findOne({ email });
  }

  async findById(id) {
    return User.findById(id);
  }

  async createUser(data) {
    return User.create(data);
  }

  async deleteById(id) {
    return User.findByIdAndDelete(id);
  }

  async updateById(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true });
  }
}

module.exports = new UserRepository();
