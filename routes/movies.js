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

// start routing
// router.get("/", (req, res) => {
//   res.send("Tontonan yang saat ini sedang trending");
// });
router.get("/", AllMovies);
router.get("/:id", DetailMovies);
router.post("/", StoreMovies);
router.put("/:id", UpdateMovies);
router.delete("/:id", DestroyMovies);

// export router
module.exports = router;
