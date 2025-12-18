const bcrypt = require("bcrypt");
const User = require("../models/user.model");

exports.list = async (req, res) => {
  res.json(await User.list());
};

exports.create = async (req, res) => {
  const { email, password, role } = req.body;

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create([
    email,
    hash,
    role || "ADMIN"
  ]);

  res.status(201).json(user);
};
