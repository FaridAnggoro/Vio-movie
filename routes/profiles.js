// package express
const express = require("express");
// package router
const router = express.Router();

// package controller
const {
  UpdateOrCreateProfile,
  uploadAvatarData,
} = require("../controllers/profileController");

// package middleware
const {
  authMiddleware,
  permissionUser,
} = require("../middleware/UserMiddleware");
const { uploadOption } = require("../utils/FileUpload");

router.post("/", authMiddleware, permissionUser("User"), UpdateOrCreateProfile);

router.post(
  "/upload",
  authMiddleware,
  permissionUser("User"),
  uploadOption.single("avatar"),
  uploadAvatarData,
);

// export router
module.exports = router;
