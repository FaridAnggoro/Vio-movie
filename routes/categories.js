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

// start routing
// router.get("/", (req, res) => {
//   res.send("Tontonan yang saat ini sedang trending");
// });
router.get("/", AllCategories);
router.get("/:id", DetailCategories);
router.post("/", StoreCategories);
router.put("/:id", UpdateCategories);
router.delete("/:id", DestroyCategories);

// export router
module.exports = router;
