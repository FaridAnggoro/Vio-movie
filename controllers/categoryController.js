// panggil model
const { Category, Movie } = require("../models");
// panggil handling
const AsyncHandle = require("../middleware/AsyncHandle");

exports.AllCategories = AsyncHandle(async (req, res) => {
  const categories = await Category.findAll();
  return res.status(200).json({
    status: "Success",
    data: categories,
  });
});

exports.DetailCategories = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  const categories = await Category.findByPk(id, {
    include: [
      {
        model: Movie,
        attributes: { exclude: ["categoryId"] },
      },
    ],
  });

  if (!categories) {
    res.status(404);
    throw new Error(`Kategori Film dengan ID ${id} tidak ditemukan`);
  }

  return res.status(200).json({
    status: "Success",
    data: categories,
  });
});

exports.StoreCategories = AsyncHandle(async (req, res) => {
  let { name, slug } = req.body;

  // insert data
  const newCategory = await Category.create({
    name,
    slug,
  });
  res.status(201).json({
    status: "Success",
    data: newCategory,
  });
});

exports.UpdateCategories = AsyncHandle(async (req, res) => {
  const id = req.params.id;

  // await Category.update(req.body, {
  //   where: { id: id },
  // });

  let { name, slug } = req.body;
  const categoryData = await Category.findByPk(id);
  if (!categoryData) {
    res.status(404);
    throw new Error(
      `Ooops!!! Kategori Film dengan ID ${id} tidak ada didalam daftar`,
    );
  }

  categoryData.name = name || categoryData.name;
  categoryData.slug = slug || categoryData.slug;

  categoryData.save();

  return res.status(200).json({
    message: "Kategori Film Berhasil Diupdate",
    data: categoryData,
  });
});

exports.DestroyCategories = AsyncHandle(async (req, res) => {
  const id = req.params.id;
  const category = await Category.findByPk(id);

  if (category) {
    category.destroy();

    return res.status(200).json({
      message: `Kategori film dengan ID ${id} berhasil Dihapus`,
    });
  } else {
    res.status(404);
    throw new Error(
      `Ooops!!! Kategori Film dengan ID ${id} tidak ada didalam daftar film`,
    );
  }

  // await Category.destroy({
  //   where: { id: id },
  // });
});
