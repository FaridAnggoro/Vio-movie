// panggil model
const { Category } = require("../models");

exports.AllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    return res.status(200).json({
      status: "Success",
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.DetailCategories = async (req, res) => {
  try {
    const id = req.params.id;
    const categories = await Category.findByPk(id);

    if (!categories) {
      return res.status(404).json({
        status: "Failed",
        error: "Data Tidak Ditemukan",
      });
    }

    return res.status(200).json({
      status: "Success",
      data: categories,
    });
  } catch (error) {
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.StoreCategories = async (req, res) => {
  try {
    let { name, slug } = req.body;

    // insert data
    const newCategory = await Movie.create({
      name,
      slug,
    });
    res.status(201).json({
      status: "Success",
      data: newCategory,
    });
  } catch (error) {
    res.status(400).json({
      status: "Failed",
      error: error.errors,
    });
  }
};

exports.UpdateCategories = async (req, res) => {
  try {
    const id = req.params.id;
    await Category.update(req.body, {
      where: { id: id },
    });
    const newCategory = await Category.findByPk(id);
    if (!newCategory) {
      return res.status(404).json({
        status: "Failed",
        data: "Data Tidak Ditemukan",
      });
    }
    return res.status(200).json({
      status: "Success",
      data: newCategory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "Failed",
      error: "Server Down",
    });
  }
};

exports.DestroyCategories = async (req, res) => {
  const id = req.params.id;
  const category = await Category.findByPk(id);

  if (!category) {
    return res.status(404).json({
      status: "Failed",
      data: "Data Tidak Ditemukan",
    });
  }

  await Category.destroy({
    where: { id: id },
  });
  return res.status(200).json({
    status: "Success",
    message: `Data kategori ${name} berhasil Dihapus`,
  });
};
