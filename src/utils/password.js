const bcrypt = require("bcryptjs");

exports.hashPassword = async (password) => {
  return bcrypt.hash(password, 10);
};

exports.comparePassword = async (input, hashed) => {
  return bcrypt.compare(input, hashed);
};
