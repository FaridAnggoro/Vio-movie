// package express
const express = require("express");
// package router
const router = express.Router();
// package controller
const {
  AllGenre,
  StoreGenre,
  DetailGenres,
  UpdateGenres,
  DestroyGenres,
} = require("../controllers/genreController");

// package middleware
const {
  authMiddleware,
  permissionUser,
} = require("../middleware/UserMiddleware");

// Routing
router.get("/", AllGenre);
router.get("/:id", DetailGenres);
router.post("/", authMiddleware, permissionUser("Admin"), StoreGenre);
router.put("/:id", authMiddleware, permissionUser("Admin"), UpdateGenres);
router.delete("/:id", authMiddleware, permissionUser("Admin"), DestroyGenres);

// start routing
router.get("/", (req, res) => {
  res.send("Hello World!");
});
router.post("/", (req, res) => {
  res.send("Response berhasil");
});

// routing => route json
router.get("/movie", (req, res) => {
  res.json({
    message: "Data diambil dari json",
    data: [
      {
        id: 1,
        movie: "Venom",
      },
      {
        id: 2,
        movie: "Doraemon",
      },
      {
        id: 3,
        movie: "Spiderman",
      },
    ],
  });
});

// route filter data
router.get("/filterData", (req, res) => {
  res.send("Route Filter Data");
});

// routing => route parameter
router.get("/:nama", (req, res) => {
  res.send(`ini entpoint dari route parameter ${req.params.nama}`);
});

// end routing

// export router
module.exports = router;
