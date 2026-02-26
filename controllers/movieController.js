// panggil model
const { where } = require("sequelize");
const { Movie } = require("../models");

exports.AllMovies = async (req, res) => {
  try {
    const movies = await Movie.findAll();
    return res.status(200).json({
      status: "Success",
      data: movies,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.DetailMovies = async (req, res) => {
  try {
    const id = req.params.id;
    const movies = await Movie.findByPk(id);

    if (!movies) {
      return res.status(404).json({
        status: "Failed",
        error: "Data Tidak Ditemukan",
      });
    }

    return res.status(200).json({
      status: "Success",
      data: movies,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.StoreMovies = async (req, res) => {
  try {
    let {
      title,
      slug,
      synopsis,
      release_date,
      duration,
      rating_average,
      poster_path,
      trailer_url,
    } = req.body;

    // insert data
    const newMovie = await Movie.create({
      title,
      slug,
      synopsis,
      release_date,
      duration,
      rating_average,
      poster_path,
      trailer_url,
    });
    res.status(201).json({
      status: "Success",
      data: newMovie,
    });
  } catch (error) {
    res.status(400).json({
      status: "Failed",
      error: error.errors,
    });
  }
};

exports.UpdateMovies = async (req, res) => {
  try {
    const id = req.params.id;
    await Movie.update(req.body, {
      where: { id: id },
    });
    const newMovie = await Movie.findByPk(id);
    if (!newMovie) {
      return res.status(404).json({
        status: "Failed",
        data: "Data Tidak Ditemukan",
      });
    }
    return res.status(200).json({
      status: "Success",
      data: newMovie,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.DestroyMovies = async (req, res) => {
  const id = req.params.id;
  const movie = await Movie.findByPk(id);

  if (!movie) {
    return res.status(404).json({
      status: "Failed",
      data: "Data Tidak Ditemukan",
    });
  }

  await Movie.destroy({
    where: { id: id },
  });
  return res.status(200).json({
    status: "Success",
    message: `Data film ${title} berhasil Dihapus`,
  });
};
