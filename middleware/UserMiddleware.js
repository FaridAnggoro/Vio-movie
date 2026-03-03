const jwt = require("jsonwebtoken");
const { User, Role } = require("../models");

// autentikasi token untuk akses halaman
exports.authMiddleware = async (req, res, next) => {
  // 1) Ambil token
  let token;
  // if (
  //   req.headers.authorization &&
  //   req.headers.authorization.startsWith("Bearer")
  // ) {
  //   token = req.headers.authorization.split(" ")[1];
  // }

  token = req.cookies.jwt;

  // 2) Jika token kosong
  if (!token) {
    return res.status(401).json({
      status: "Gagal",
      message: "Token tidak ditemukan, harap login/register terlebih dahulu.",
    });
  }

  // 3) Verifikasi token
  try {
    const decode = await jwt.verify(token, process.env.JWT_SECRET);

    // 4) Ambil user berdasarkan decode
    const currentUser = await User.findByPk(decode.id);

    if (!currentUser) {
      return res.status(401).json({
        status: "Gagal",
        message: "User sudah tidak terdaftar, token tidak valid.",
      });
    }

    // Simpan data user ke request untuk digunakan di controller berikutnya
    req.user = currentUser;
    next(); // Lanjut ke controller (misal: AllMovies)
  } catch (error) {
    // Jika ada error (JWT Malformed atau Expired), lempar ke Error Handler
    // Atau kirim satu kali respons saja di sini
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Masa token sudah habis, silahkan masuk kembali.",
        error: error.name,
      });
    }

    return res.status(401).json({
      message: "Token rusak atau tidak valid.",
      error: error.message,
    });
  }
};

exports.permissionUser = (...roles) => {
  return async (req, res, next) => {
    const rolesData = await Role.findByPk(req.user.role_id);

    const roleName = rolesData.name;
    if (!roles.includes(roleName)) {
      return res.status(403).json({
        status: "403",
        message: "Ooops!!!, anda tidak memiliki akses untuk halaman ini.",
      });
    }
    next();
  };
};
