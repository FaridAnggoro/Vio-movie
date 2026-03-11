// panggil model
const { User, Profile, Movie, Category, Genre } = require("../models");
// panggil jwt
const jwt = require("jsonwebtoken");

const SignToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// cookie
const CreateSendToken = (user, statusCode, res) => {
  const token = SignToken(user.id);
  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
      // 24 jam => 1 hari
      // 60 menit => 1 jam
      // 60 detik => 1 menit
      // 1000 ms => 1 detik
    ),
    httpOnly: true,
  };
  res.cookie("jwt", token, cookieOptions);
  user.password = undefined; // menyembunyikan password di response client menggunakan postman
  res.status(statusCode).json({
    status: "Success",
    data: {
      user,
    },
  });
};

exports.RegisterUser = async (req, res) => {
  try {
    // let { username, email, password, passwordConfirm } = req.body;

    if (req.body.password !== req.body.passwordConfirm) {
      return res.status(400).json({
        message: "Validasi Error",
        error: ["Password & Konfirmasi Password tidak valid"],
      });
    }

    // insert data
    const newUser = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
    });

    return CreateSendToken(newUser, 201, res);
  } catch (error) {
    return res.status(400).json({
      message: "Validasi Error",
      error: error.errors
        ? error.errors.map((err) => err.message)
        : error.message,
    });
  }
};

exports.LoginUser = async (req, res) => {
  // validasi
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({
      status: "Failed",
      message: "Validasi Error",
      error: ["Email & Password wajib diisi"],
    });
  }

  // cek email => terdaftar/belum terdaftar
  const userData = await User.findOne({ where: { email: req.body.email } });

  if (
    !userData ||
    !(await userData.CorrectPassword(req.body.password, userData.password))
  ) {
    return res.status(400).json({
      status: "Failed",
      message: "Login Gagal",
      error: ["Email atau Password Salah"],
    });
  }

  // buat token
  return CreateSendToken(userData, 200, res);
};

exports.LogoutUser = async (req, res) => {
  res.cookie("jwt", "", {
    expires: new Date(0),
    httpOnly: true,
  });
  res.status(200).json({
    message: "User berhasil keluar",
  });
};

exports.GetUserLogin = async (req, res) => {
  const currentUser = await User.findOne({
    where: {
      id: req.user.id,
    },
    include: [
      {
        model: Profile,
        attributes: {
          exclude: ["createdAt", "updatedAt", "userId"],
        },
      },
      {
        model: Movie,
        attributes: {
          exclude: ["createdAt", "updatedAt", "categoryId", "genreId"],
        },
        as: "historyReview",
        include: [
          {
            model: Category,
            attributes: ["name"],
          },
          {
            model: Genre,
            attributes: ["name"],
          },
        ],
      },
    ],
    attributes: {
      exclude: ["createdAt", "updatedAt", "password"],
    },
  });

  if (currentUser) {
    return res.status(200).json({
      data: currentUser,
    });
  }
  return res.status(404).json({
    message: "User Tidak Ditemukan",
  });
};
