// package express
const express = require("express");
// fungsi express
const app = express();
// package dotenv
const dotenv = require("dotenv");

// configurasi
dotenv.config();

// package cors
const cors = require("cors");
// package morgan
const morgan = require("morgan");
// package cookie-parser
const cookieParse = require("cookie-parser");

const path = require("path");

// import router
const GenreRouter = require("./routes/genres");
const MoviesRouter = require("./routes/movies");
const CategoriesRouter = require("./routes/categories");
const ProfileRouter = require("./routes/profiles");
const ReviewRouter = require("./routes/reviews");
const AuthRouter = require("./routes/AuthRouter");

// Handling
const { errorHandler, notFound } = require("./middleware/ErrorMiddleware");

// Middleware
app.use(morgan("dev")); // morgan => mengecek endpoint yang berhasil berjalan
app.use(cors()); // Cors
app.use(cookieParse());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  "/public/uploads",
  express.static(path.join(__dirname + "/public/uploads")),
);

app.use((req, res, next) => {
  console.log("Hello ini dari Middleware");
  next(); // custom middleware
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next(); // menampilkan tanggal
});

// Routing
app.use("/api/v1/genres", GenreRouter);
app.use("/api/v1/movies", MoviesRouter);
app.use("/api/v1/categories", CategoriesRouter);
app.use("/api/v1/profiles", ProfileRouter);
app.use("/api/v1/reviews", ReviewRouter);
app.use("/api/v1/auth", AuthRouter);

// Handling Middleware
app.use(notFound);
app.use(errorHandler);

// server
const port = process.env.PORT; // port
app.listen(port, () => {
  console.log(`server berjalan di port ${port}`);
});
