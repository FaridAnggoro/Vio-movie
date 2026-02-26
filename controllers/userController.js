// panggil model
const { User } = require("../models");

exports.StoreUsers = async (req, res) => {
  try {
    let { username, email, password } = req.body;

    // insert data
    const newUser = await User.create({
      username,
      email,
      password,
    });
    res.status(201).json({
      status: "Success",
      data: newUser,
    });
  } catch (error) {
    res.status(400).json({
      status: "Failed",
      error: error.errors,
    });
  }
};
