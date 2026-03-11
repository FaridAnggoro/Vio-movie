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
      Movie.belongsTo(models.Category, {
        foreignKey: "categoryId",
      });
      Movie.belongsTo(models.Genre, {
        foreignKey: "genreId",
      });
      Movie.hasMany(models.Review, {
        foreignKey: "movieId",
      });
    }
  }
  Movie.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Judul Film wajib diisi",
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
            msg: "Inputan Nama Slug wajib diisi",
          },
        },
      },
      synopsis: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Sinopsis wajib diisi",
          },
        },
      },
      categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Kategori Film wajib diisi",
          },
          isExist(value) {
            return sequelize.models.Category.findByPk(value).then((el) => {
              if (!el) {
                throw new Error("Kategori Film tidak ditemukan");
              }
            });
          },
        },
      },
      genreId: {
        type: DataTypes.UUID,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Genre Film wajib diisi",
          },
          isExist(value) {
            return sequelize.models.Genre.findByPk(value).then((el) => {
              if (!el) {
                throw new Error("Genre Film tidak ditemukan");
              }
            });
          },
        },
      },
      release_date: {
        type: DataTypes.DATE,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Tanggal Rilis Film wajib diisi",
          },
        },
      },
      duration: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Durasi Film wajib diisi",
          },
        },
      },
      countReview: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      rating_average: {
        type: DataTypes.DECIMAL(3, 1),
        defaultValue: 0,
        validate: {
          min: 0, // Rating minimal 0
          max: 5, // Rating maksimal 5
        },
      },
      poster_path: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Poster Film wajib diisi",
          },
        },
      },
      trailer_url: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Inputan Trailer Film wajib diisi",
          },
        },
      },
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
