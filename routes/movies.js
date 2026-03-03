// package express
const express = require("express");
// package router
const router = express.Router();
// package controller
const {
  AllMovies,
  StoreMovies,
  DetailMovies,
  UpdateMovies,
  DestroyMovies,
} = require("../controllers/movieController");
// package middleware
const {
  authMiddleware,
  permissionUser,
} = require("../middleware/UserMiddleware");

// start routing
// router.get("/", (req, res) => {
//   res.send("Tontonan yang saat ini sedang trending");
// });
router.get("/", authMiddleware, AllMovies);
router.get("/:id", authMiddleware, DetailMovies);
router.post("/", authMiddleware, permissionUser("Admin"), StoreMovies);
router.put("/:id", authMiddleware, permissionUser("Admin"), UpdateMovies);
router.delete("/:id", authMiddleware, permissionUser("Admin"), DestroyMovies);

// export router
module.exports = router;
