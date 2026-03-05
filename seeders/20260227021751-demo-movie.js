"use strict";
const { v4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Ambil semua ID yang barusan kita buat di tabel Categories
    const categories = await queryInterface.sequelize.query(
      `SELECT id FROM Categories`,
    );
    const categoryList = categories[0]; // Hasil query array

    // 2. Ambil ID Genre (Jika genreId adalah Foreign Key ke tabel Genres)
    const genres = await queryInterface.sequelize.query(
      `SELECT id FROM Genres`,
    );
    const genreList = genres[0];

    return queryInterface.bulkInsert("movies", [
      {
        id: v4(),
        title: "ONCE WE WERE US",
        slug: "26OWWU",
        synopsis:
          "Seoul, 2008. Di dalam bus menuju kampung halaman mereka, takdir mempertemukan Eun-ho dan Jeong-won, memicu persahabatan yang tak terduga. Sambil berjuang melawan hiruk pikuk kehidupan kota yang melelahkan, mereka menemukan diri mereka berbagi mimpi-mimpi besar dan cinta yang terasa luar biasa. Namun, pada akhirnya, kerasnya realitas kehidupan membuat mereka berpisah. Lebih dari satu dekade setelah perpisahan itu, keduanya secara tak terduga bertemu kembali dalam penerbangan kembali ke Korea, di mana mereka merenungkan waktu yang telah hilang.",
        categoryId: categoryList[0].id,
        genreId: genreList[0].id,
        release_date: "2026-02-20",
        duration: 120,
        rating_average: 4.8,
        poster_path:
          "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26OWWU.jpg",
        trailer_url: "https://www.youtube.com/watch?v=9pP_Rl3go8k",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        title: "PANDA PLAN: THE MAGICAL TRIBE",
        slug: "26PP2X",
        synopsis:
          "Panda raksasa Hu Hu dan Jackie Chan secara tak sengaja bertemu dengan sebuah suku primitif misterius, memulai petualangan yang belum pernah terjadi sebelumnya dan sangat lucu.",
        categoryId: categoryList[1].id,
        genreId: genreList[1].id,
        release_date: "2026-02-25",
        duration: 100,
        rating_average: 4.6,
        poster_path:
          "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26PP2X.jpg",
        trailer_url: "https://www.youtube.com/watch?v=CXYixLauBgg",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        title: "SHELTER",
        slug: "26SHER",
        synopsis:
          "Mason (Jason Statham) hidup tenang di tempat terpencil di tepi laut. Ketika ia memilih untuk menyelamatkan seorang gadis kecil yang nyaris tenggelam dalam badai dahsyat, tanpa disadarinya ia memicu reaksi berantai yang membawanya kembali pada dunia yang sudah lama ia hindari.",
        categoryId: categoryList[2].id,
        genreId: genreList[2].id,
        release_date: "2026-01-28",
        duration: 107,
        rating_average: 4.7,
        poster_path:
          "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26SHER.jpg",
        trailer_url: "https://www.youtube.com/watch?v=GNmnf6N8XCE",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        title: "WHISTLE",
        slug: "26WHIE",
        synopsis:
          "Sekelompok siswa SMA yang tidak menyadari apa pun menemukan sebuah benda terkutuk, sebuah peluit Kematian Aztec kuno. Mereka menemukan bahwa meniup peluit dan suara mengerikan yang dihasilkannya akan membuat mereka diburu oleh kematian.",
        release_date: "2026-02-11",
        categoryId: categoryList[3].id,
        genreId: genreList[3].id,
        duration: 100,
        rating_average: 4.9,
        poster_path:
          "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/26WHIE.jpg",
        trailer_url: "https://www.youtube.com/watch?v=VGndEWmugZo",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        title: "GREENLAND 2 : MIGRATION",
        slug: "26GMIN",
        synopsis:
          "Setelah menemukan bunker Greenland yang aman saat komet Clarke menghantam Bumi, keluarga Garrity kini harus mengambil resiko untuk memulai perjalanan berbahaya melintasi Eropa untuk menemukan rumah baru.",
        categoryId: categoryList[4].id,
        genreId: genreList[4].id,
        release_date: "2026-01-07",
        duration: 100,
        rating_average: 4.8,
        poster_path:
          "https://nos.jkt-1.neo.id/media.cinema21.co.id/movie-images/25GMIN.jpg",
        trailer_url: "https://www.youtube.com/watch?v=_FEOCxb6gC0",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete("movies", null, {});
  },
};
