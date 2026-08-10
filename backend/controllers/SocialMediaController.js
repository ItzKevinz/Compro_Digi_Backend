import prisma from "../config/prisma.js";

// ====================================
// GET ALL SOCIAL MEDIA
// ====================================

export const getSocialMedia = async (req, res) => {
  try {
    const rows = await prisma.social_media.findMany({
include: {
  users: {
    select: {
      nama: true,
    },
  },
},
      orderBy: {
        order_number: "asc",
      },
    });

    const result = rows.map((item) => ({
      ...item,
      dibuat_oleh: item.users?.nama || null,
    }));

    res.json(result);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// GET SOCIAL MEDIA BY ID
// ====================================

export const getSocialMediaById = async (req, res) => {
  try {
    const data = await prisma.social_media.findUnique({
      where: {
        id: Number(req.params.id),
      },
include: {
  users: {
    select: {
      nama: true,
    },
  },
},
    });

    if (!data) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    res.json({
      ...data,
      dibuat_oleh: data.users?.nama || null,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// CREATE SOCIAL MEDIA
// ====================================

export const createSocialMedia = async (req, res) => {
  try {
    const {
      nama,
      url,
      order_number,
      created_by,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Logo wajib diupload.",
      });
    }

    await prisma.social_media.create({
      data: {
        nama,
        url,
        icon: req.file.filename,
        order_number: Number(order_number),
        created_by: Number(created_by),
      },
    });

    res.status(201).json({
      success: true,
      message: "Sosial Media berhasil ditambahkan.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ====================================
// UPDATE SOCIAL MEDIA
// ====================================

export const updateSocialMedia = async (req, res) => {
  try {
    const { nama, url, order_number } = req.body;

    const id = Number(req.params.id);

    const data = {
      nama,
      url,
      order_number: Number(order_number),
    };

    if (req.file) {
      data.icon = req.file.filename;
    }

    await prisma.social_media.update({
      where: {
        id,
      },
      data,
    });

    res.json({
      success: true,
      message: "Sosial Media berhasil diupdate.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ====================================
// DELETE SOCIAL MEDIA
// ====================================

export const deleteSocialMedia = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const data = await prisma.social_media.findUnique({
      where: {
        id,
      },
    });

    if (!data) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    await prisma.social_media.delete({
      where: {
        id,
      },
    });

    res.json({
      success: true,
      message: "Sosial Media berhasil dihapus.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};