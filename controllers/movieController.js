// panggil model
const { Movie, Category, Genre, Review, User, Profile } = require("../models");
// panggil handling
const AsyncHandle = require("../middleware/AsyncHandle");
// panggil file system
const fs = require("fs");
// panggil op
const { Op } = require("sequelize");

// Digunakan jika hanya memiliki include hanya 1 saja
// exports.AllMovies = AsyncHandle(async (req, res) => {
//   // search
//   const { search, limit, page } = req.query;
//   let movieData = "";

//   if (search || limit || page) {
//     const pageData = page * 1 || 1;
//     const limitData = limit * 1 || 10;
//     const offsetData = (pageData - 1) * limitData;
//     const searchData = search || "";

//     const movies = await Movie.findAndCountAll({
//       limit: limitData,
//       offset: offsetData,
//       where: {
//         title: {
//           [Op.like]: `%${searchData}%`,
//         },
//       },
//       include: [
//         {
//           model: Category,
//           attributes: { exclude: ["createdAt", "updatedAt"] },
//         },
//         {
//           model: Genre,
//           attributes: { exclude: ["createdAt", "updatedAt"] },
//         },
//       ],
//     });
//     movieData = movies;
//   } else {
//     const movies = await Movie.findAndCountAll();
//     movieData = movies;
//   }
//   return res.status(200).json({
//     data: movieData,
//   });
// });

// Digunakan jika memiliki include lebih dari 1
exports.AllMovies = AsyncHandle(async (req, res) => {
  const { search, limit, page } = req.query;

  // Definisikan include satu kali agar bisa dipakai di mana saja
  const includeData = [
    {
      model: Category,
      attributes: { exclude: ["createdAt", "updatedAt", "slug"] },
    },
    {
      model: Genre,
      attributes: { exclude: ["createdAt", "updatedAt", "slug"] },
    },
  ];

  let queryOptions = {
    include: includeData, // Pastikan include selalu ada
  };

  if (search || limit || page) {
    const pageData = page * 1 || 1;
    const limitData = limit * 1 || 10;
    const offsetData = (pageData - 1) * limitData;
    const searchData = search || "";

    queryOptions.limit = limitData;
    queryOptions.offset = offsetData;
    queryOptions.where = {
      title: { [Op.like]: `%${searchData}%` },
    };
  }

  const movieData = await Movie.findAndCountAll(queryOptions);

  return res.status(200).json({
    data: movieData,
  });
});

exports.DetailMovies = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  const movies = await Movie.findByPk(id, {
    include: [
      {
        model: Category,
        attributes: { exclude: ["createdAt", "updatedAt"] },
      },
      {
        model: Genre,
        attributes: { exclude: ["createdAt", "updatedAt"] },
      },
      {
        model: Review,
        attributes: { exclude: ["userId", "movieId"] },
        include: [
          {
            model: User,
            attributes: ["username"],
            include: [
              {
                model: Profile,
                attributes: ["fullname", "age", "avatar"],
              },
            ],
          },
        ],
      },
    ],
  });

  if (!movies) {
    res.status(404);
    throw new Error("Id Film tidak ditemukan");
  }

  return res.status(200).json({
    status: "Success",
    data: movies,
  });
});

exports.StoreMovies = AsyncHandle(async (req, res) => {
  let {
    title,
    slug,
    synopsis,
    categoryId,
    genreId,
    release_date,
    duration,
    countReview,
    rating_average,
    trailer_url,
  } = req.body;

  const file = req.file;
  if (!file) {
    res.status(400);
    throw new Error("Poster Film wajib diisi");
  }

  const fileName = file.filename;
  const pathFile = `${req.protocol}://${req.get("host")}/public/uploads/${fileName}`;

  // insert data
  const newMovie = await Movie.create({
    title,
    slug,
    synopsis,
    categoryId,
    genreId,
    release_date,
    duration,
    countReview,
    rating_average,
    poster_path: pathFile,
    trailer_url,
  });
  return res.status(201).json({
    status: "Success",
    data: newMovie,
  });
});

exports.UpdateMovies = AsyncHandle(async (req, res) => {
  // request params & request body
  const id = req.params.id;
  let {
    title,
    slug,
    synopsis,
    categoryId,
    genreId,
    release_date,
    duration,
    countReview,
    rating_average,
    trailer_url,
  } = req.body;

  // await Movie.update(req.body, {
  //   where: { id: id },
  // });

  // ambil data film
  const movieData = await Movie.findByPk(id);

  // kondisi jika data film tidak ada
  if (!movieData) {
    res.status(404);
    throw new Error(
      `Ooops!!! ID Film dengan nomor ${id} tidak ada didalam daftar film`,
    );
  }

  // req file
  const file = req.file;
  // kondisi jika file gambar di update
  if (file) {
    // ambil file gambar lama
    const nameImage = movieData.poster_path.replace(
      `${req.protocol}://${req.get("host")}/public/uploads/`,
      "",
    );
    // tempat file gambar lama
    const filePath = `./public/uploads/${nameImage}`;

    // hapus file gambar lama
    fs.unlink(filePath, (err) => {
      if (err) {
        res.status(400);
        throw new Error("File gambar tidak ditemukan");
      }
    });

    const fileName = file.filename;
    const pathFile = `${req.protocol}://${req.get("host")}/public/uploads/${fileName}`;

    movieData.poster_path = pathFile;
  }

  movieData.title = title || movieData.title;
  movieData.slug = slug || movieData.slug;
  movieData.synopsis = synopsis || movieData.synopsis;
  movieData.categoryId = categoryId || movieData.categoryId;
  movieData.genreId = genreId || movieData.genreId;
  movieData.release_date = release_date || movieData.release_date;
  movieData.duration = duration || movieData.duration;
  movieData.countReview = countReview || movieData.countReview;
  movieData.rating_average = rating_average || movieData.rating_average;
  movieData.trailer_url = trailer_url || movieData.trailer_url;

  movieData.save();

  return res.status(200).json({
    message: "Data Film Berhasil Diupdate",
    data: movieData,
  });
});

exports.DestroyMovies = AsyncHandle(async (req, res) => {
  // ambil id
  const id = req.params.id;
  // ambil data film berdasarkan id
  const movie = await Movie.findByPk(id);

  if (movie) {
    // ambil file gambar lama
    const nameImage = movie.poster_path.replace(
      `${req.protocol}://${req.get("host")}/public/uploads/`,
      "",
    );
    // tempat file gambar lama
    const filePath = `./public/uploads/${nameImage}`;

    // hapus file gambar lama
    fs.unlink(filePath, (err) => {
      if (err) {
        res.status(400);
        throw new Error("File gambar tidak ditemukan");
      }
    });

    movie.destroy();

    return res.status(200).json({
      message: "Data Film Berhasil Dihapus",
    });
  } else {
    res.status(404);
    throw new Error(
      `Ooops!!! ID Film dengan nomor ${id} tidak ada didalam daftar film`,
    );
  }
});
