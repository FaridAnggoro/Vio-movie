// import genre
const { Genre, Movie } = require("../models");
// panggil handling
const AsyncHandle = require("../middleware/AsyncHandle");

exports.AllGenre = AsyncHandle(async (req, res) => {
  // Read Data
  const genre = await Genre.findAll();
  return res.status(200).json({
    status: "Success",
    data: genre,
  });
});

exports.DetailGenres = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  const genres = await Genre.findByPk(id, {
    include: [
      {
        model: Movie,
        attributes: { exclude: ["genreId"] },
      },
    ],
  });

  if (!genres) {
    res.status(404);
    throw new Error("Id Genre Film tidak ditemukan");
  }

  return res.status(200).json({
    status: "Success",
    data: genres,
  });
});

exports.StoreGenre = AsyncHandle(async (req, res) => {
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
});

exports.UpdateGenres = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  // await Genre.update(req.body, {
  //   where: { id: id },
  // });
  let { name, slug } = req.body;
  const genreData = await Genre.findByPk(id);
  if (!genreData) {
    res.status(404);
    throw new Error(
      `Ooops!!! Genre Film dengan ID ${id} tidak ada didalam daftar`,
    );
  }
  genreData.name = name || genreData.name;
  genreData.slug = slug || genreData.slug;

  genreData.save();

  return res.status(200).json({
    message: "Genre Film Berhasil Diupdate",
    data: genreData,
  });
});

exports.DestroyGenres = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  const genre = await Genre.findByPk(id);

  if (genre) {
    genre.destroy();

    return res.status(200).json({
      message: `Genre film dengan ID = ${id} berhasil Dihapus`,
    });
  } else {
    res.status(404);
    throw new Error(
      `Ooops!!! Genre Film dengan ID = ${id} tidak ada didalam daftar film`,
    );
  }

  // await Genre.destroy({
  //   where: { id: id },
  // });
});
