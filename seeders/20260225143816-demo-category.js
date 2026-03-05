"use strict";
const { v4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("categories", [
      {
        id: v4(),
        name: "Drama",
        slug: "drama",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Film",
        slug: "film",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Series",
        slug: "series",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Anime",
        slug: "anime",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Sports",
        slug: "sports",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("categories", null, {});
  },
};
