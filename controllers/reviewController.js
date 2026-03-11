// panggil handling
const AsyncHandle = require("../middleware/AsyncHandle");
// panggil model
const { Review, Movie } = require("../models");
const { Sequelize } = require("sequelize");

const averageDataMovie = async (idDataMovie) => {
  const resReview = await Review.findOne({
    attributes: [[Sequelize.fn("AVG", Sequelize.col("rating")), "average"]],
    where: {
      movieId: idDataMovie,
    },
    raw: true,
  });

  // const rataRata = resReview.dataValues.average;

  // 2. Ambil nilai, jika null (tidak ada review), set ke 0
  let rataRata = resReview.average || 0;

  // 3. Bulatkan ke 1 angka di belakang koma (opsional, sesuaikan tipe data DECIMAL Anda)
  nilaiFinal = parseFloat(rataRata).toFixed(1);

  await Movie.update(
    {
      rating_average: nilaiFinal,
    },
    {
      where: {
        id: idDataMovie,
      },
    },
  );
};

exports.createOrUpdateReview = AsyncHandle(async (req, res) => {
  // ambil id user & movie
  const idUser = req.user.id;
  const idMovie = req.params.movieId;

  const { rating, comment } = req.body;

  let message = "";

  const myReview = await Review.findOne({
    where: {
      userId: idUser,
      movieId: idMovie,
    },
  });

  if (myReview) {
    // update ulasan lama
    await Review.update(
      {
        rating,
        comment,
      },
      {
        where: {
          id: myReview.id,
        },
      },
    );
    await averageDataMovie(idMovie);

    message = "Review Berhasil Diupdate";
  } else {
    // Buat ulasan baru
    await Review.create({
      rating,
      comment,
      userId: idUser,
      movieId: idMovie,
    });

    // tambah nilai 1 di rating_average pada tabel movie
    await Movie.increment(
      {
        countReview: 1,
      },
      {
        where: {
          id: idMovie,
        },
      },
    );

    await averageDataMovie(idMovie);
    message = "Review Berhasil Dibuat";
  }

  return res.status(200).json({
    message: message,
  });
});
