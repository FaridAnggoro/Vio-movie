// package express
const express = require("express");
// package router
const router = express.Router();
// package controller
const {
  AllCategories,
  DetailCategories,
  StoreCategories,
  UpdateCategories,
  DestroyCategories,
} = require("../controllers/categoryController");

// package middleware
const {
  authMiddleware,
  permissionUser,
} = require("../middleware/UserMiddleware");

// start routing
// router.get("/", (req, res) => {
//   res.send("Tontonan yang saat ini sedang trending");
// });
router.get("/", AllCategories);
router.get("/:id", DetailCategories);
router.post("/", authMiddleware, permissionUser("Admin"), StoreCategories);
router.put("/:id", authMiddleware, permissionUser("Admin"), UpdateCategories);
router.delete(
  "/:id",
  authMiddleware,
  permissionUser("Admin"),
  DestroyCategories,
);

// export router
module.exports = router;
