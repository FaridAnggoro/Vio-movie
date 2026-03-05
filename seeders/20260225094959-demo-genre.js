"use strict";
const { v4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert("genres", [
      {
        id: v4(),
        name: "Action",
        slug: "action",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Comedy",
        slug: "comedy",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Drama",
        slug: "drama",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Horror",
        slug: "horror",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: v4(),
        name: "Romance",
        slug: "romance",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("genres", null, {});
  },
};
