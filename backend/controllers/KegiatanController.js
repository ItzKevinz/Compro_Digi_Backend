import prisma from "../config/prisma.js";

// ====================================
// GET ALL
// ====================================

export const getKegiatan = async (req, res) => {
  try {
    const rows = await prisma.kegiatan.findMany({
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// GET BY ID
// ====================================

export const getKegiatanById = async (req, res) => {
  try {
    const data = await prisma.kegiatan.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// CREATE
// ====================================

export const createKegiatan = async (req, res) => {
  try {
    const foto = req.file ? req.file.filename : "";

    await prisma.kegiatan.create({
      data: {
        deskripsi: req.body.deskripsi,
        tipe: req.body.tipe,
        tanggal: new Date(req.body.tanggal),
        foto,
      },
    });

    res.json({
      message: "Kegiatan berhasil ditambahkan.",
    });

  } catch (err) {

    console.log("tes error");
    console.log(err);
    console.log(err.message);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// UPDATE
// ====================================

export const updateKegiatan = async (req, res) => {
  try {
    const old = await prisma.kegiatan.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!old) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    const foto = req.file
      ? req.file.filename
      : old.foto;

    await prisma.kegiatan.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        deskripsi: req.body.deskripsi,
        tipe: req.body.tipe,
        tanggal: req.body.tanggal,
        foto,
      },
    });

    res.json({
      message: "Kegiatan berhasil diupdate.",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// DELETE
// ====================================

export const deleteKegiatan = async (req, res) => {
  try {
    await prisma.kegiatan.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "Kegiatan berhasil dihapus.",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};