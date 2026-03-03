"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Movie extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Movie.init(
    {
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Judul Film wajib diisi",
          },
        },
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          args: true,
          msg: "Nama Slug sudah digunakan",
        },
        validate: {
          notNull: {
            msg: "Nama Slug wajib diisi",
          },
        },
      },
      synopsis: DataTypes.TEXT,
      release_date: DataTypes.DATE,
      duration: DataTypes.INTEGER,
      rating_average: DataTypes.DECIMAL,
      poster_path: DataTypes.STRING,
      trailer_url: DataTypes.STRING,
    },
    {
      hooks: {
        afterValidate: (movie, options) => {
          if (movie.title && movie.slug) {
            movie.title = movie.title.toUpperCase();
            movie.slug = movie.slug.toUpperCase();
          }
        },
      },
      sequelize,
      modelName: "Movie",
    },
  );
  return Movie;
};
