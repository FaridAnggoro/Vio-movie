// import kategori
const { where } = require("sequelize");
const { Genre } = require("../models");

exports.AllGenre = async (req, res) => {
  // Read Data
  try {
    const genre = await Genre.findAll();
    return res.status(200).json({
      status: "Success",
      data: genre,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Fail",
      error: "Server Down",
    });
  }
};

exports.DetailGenres = async (req, res) => {
  try {
    const id = req.params.id;
    const genres = await Genre.findByPk(id);

    if (!genres) {
      return res.status(404).json({
        status: "Failed",
        error: "Data Tidak Ditemukan",
      });
    }

    return res.status(200).json({
      status: "Success",
      data: genres,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.StoreGenre = async (req, res) => {
  try {
    let { name, slug } = req.body;
    // insert data
    const newGenre = await Genre.create({
      name,
      slug,
    });
    res.status(201).json({
      status: "Success",
      data: newGenre,
    });
  } catch (error) {
    res.status(400).json({
      status: "Failed",
      error: error.errors,
    });
  }
};

exports.UpdateGenres = async (req, res) => {
  try {
    const id = req.params.id;
    await Genre.update(req.body, {
      where: { id: id },
    });
    const newGenre = await Genre.findByPk(id);
    if (!newGenre) {
      return res.status(404).json({
        status: "Failed",
        data: "Data Tidak Ditemukan",
      });
    }
    return res.status(200).json({
      status: "Success",
      data: newGenre,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.DestroyGenres = async (req, res) => {
  const id = req.params.id;
  const genre = await Genre.findByPk(id);

  if (!genre) {
    return res.status(404).json({
      status: "Failed",
      data: "Data Tidak Ditemukan",
    });
  }

  await Genre.destroy({
    where: { id: id },
  });
  return res.status(200).json({
    status: "Success",
    message: `Data genre ${name} berhasil Dihapus`,
  });
};
