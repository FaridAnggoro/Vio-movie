const asyncHandle = require("../middleware/AsyncHandle");
const { Profile } = require("../models");

exports.UpdateOrCreateProfile = asyncHandle(async (req, res) => {
  const { fullname, age, gender, avatar } = req.body;
  //   ambil user yang sedang login
  const iduser = req.user.id;

  const userData = await Profile.findOne({ where: { userId: iduser } });

  let message = "";
  if (userData) {
    // update profile
    await Profile.update(
      {
        fullname: fullname || userData.fullname,
        age: age || userData.age,
        gender: gender || userData.gender,
        avatar: avatar || userData.avatar,
      },
      {
        where: {
          userId: iduser,
        },
      },
    );
    message = "Data Profile Berhasil Diupdate";
  } else {
    //   buat data profile
    await Profile.create({
      fullname,
      age,
      gender,
      avatar,
      userId: iduser,
    });
    message = "Data Profile Berhasil Dibuat";
  }

  return res.status(201).json({
    message: message,
  });
});

exports.uploadAvatarData = asyncHandle(async (req, res) => {
  // ambil user login
  const iduser = req.user.id;

  const profileData = await Profile.findOne({ where: { userId: iduser } });
  if (!profileData) {
    res.status(400);
    throw new Error("Data profile harap dilengkapi");
  }
  // request file
  const file = req.file;

  if (profileData.avatar) {
    //   ambil file gambar lama
    const nameAvatar = profileData.avatar.replace(
      `${req.protocol}://${req.get("host")}/public/uploads/`,
      "",
    );

    // tempat file gambar lama
    const filePath = `./public/uploads/${nameAvatar}`;

    // hapus file gambar lama
    fs.unlink(filePath, (err) => {
      if (err) {
        res.status(400);
        throw new Error("File gambar tidak ditemukan");
      }
    });
  }

  if (!file) {
    res.status(400);
    throw new Error("Avatar wajib diisi");
  }

  const fileNewAvatar = file.filename;
  const basePath = `${req.protocol}://${req.get("host")}/public/uploads/${fileNewAvatar}`;

  // update avatar
  await Profile.update(
    {
      avatar: basePath,
    },
    {
      where: {
        id: profileData.id,
      },
    },
  );

  // response
  return res.status(200).json({
    message: "Avatar Berhasil Diupdate",
  });
});
