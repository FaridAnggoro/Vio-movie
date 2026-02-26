// package express
const express = require("express");
// package router
const router = express.Router();
// package controller
const { StoreUsers } = require("../controllers/userController");

// routing
router.post("/register", StoreUsers);

// export router
module.exports = router;
