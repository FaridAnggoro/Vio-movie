"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Review extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Review.belongsTo(models.User, {
        foreignKey: "userId",
      });
    }
  }
  Review.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        validate: {
          notNull: {
            msg: "User ID wajib diisi",
          },
          isExist(value) {
            return sequelize.models.User.findByPk(value).then((el) => {
              if (!el) {
                throw new Error("User Id tidak ditemukan");
              }
            });
          },
        },
      },
      movieId: {
        type: DataTypes.UUID,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Movie ID wajib diisi",
          },
          isExist(value) {
            return sequelize.models.Movie.findByPk(value).then((el) => {
              if (!el) {
                throw new Error("Movie Id tidak ditemukan");
              }
            });
          },
        },
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Rating wajib diisi",
          },
          min: {
            args: [1],
            msg: "Rating tidak boleh kurang dari 1",
          },
          max: {
            args: [5],
            msg: "Rating tidak boleh lebih dari 5",
          },
        },
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notNull: {
            msg: "Komentar wajib diisi",
          },
        },
      },
    },
    {
      sequelize,
      modelName: "Review",
    },
  );
  return Review;
};
