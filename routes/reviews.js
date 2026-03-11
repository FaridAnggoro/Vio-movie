const express = require("express");
const router = express.Router();

const { createOrUpdateReview } = require("../controllers/reviewController");

// package middleware
const {
  authMiddleware,
  permissionUser,
} = require("../middleware/UserMiddleware");

router.post(
  "/:movieId",
  authMiddleware,
  permissionUser("User"),
  createOrUpdateReview,
);

module.exports = router;
