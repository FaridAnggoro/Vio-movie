// package express
const express = require("express");
// fungsi express
const app = express();
// package dotenv
const dotenv = require("dotenv");
// package cors
const cors = require("cors");

// package categories
const GenreRouter = require("./routes/genres");
// package film
const MoviesRouter = require("./routes/movies");
// package categori
const CategoriesRouter = require("./routes/categories");
// package user
const UsersRouter = require("./routes/users");

// package morgan
const morgan = require("morgan");

// configurasi
dotenv.config();

// Middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log("Hello ini dari Middleware");
  next(); // custom middleware
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next(); // menampilkan tanggal
});

app.use(morgan("dev")); // morgan => mengecek endpoint yang berhasil berjalan
app.use(cors()); // Cors

// Routing
app.use("/api/v1/genres", GenreRouter);
app.use("/api/v1/movies", MoviesRouter);
app.use("/api/v1/categories", CategoriesRouter);
app.use("/api/v1/users", UsersRouter);

// server
const port = process.env.PORT; // port
app.listen(port, () => {
  console.log(`server berjalan di port ${port}`);
});
