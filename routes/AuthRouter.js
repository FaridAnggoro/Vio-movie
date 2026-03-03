// package express
const express = require("express");
// package router
const router = express.Router();
// package controller
const {
  RegisterUser,
  LoginUser,
  LogoutUser,
  GetUserLogin,
} = require("../controllers/AuthController");

const { authMiddleware } = require("../middleware/UserMiddleware");

// routing
router.post("/register", RegisterUser);
router.post("/login", LoginUser);
router.post("/logout", authMiddleware, LogoutUser);
router.get("/account", authMiddleware, GetUserLogin);

// export router
module.exports = router;
