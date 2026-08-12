import prisma from "../config/prisma.js";


export const getHomeKontak = async (req, res) => {
  try {
    const rows = await prisma.home_kontak.findMany({
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data",
    });
  }
};


export const createHomeKontak = async (req, res) => {
  try {
    const {
      nama,
      isi,
      nama_en,
      isi_en,
    } = req.body;

    await prisma.home_kontak.create({
      data: {
        nama,
        isi,
        nama_en,
        isi_en,
        created_by: "Admin",
      },
    });

    res.json({
      message: "Berhasil ditambahkan",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal menambah data",
    });
  }
};


export const updateHomeKontak = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama,
      isi,
      nama_en,
      isi_en,
    } = req.body;

    await prisma.home_kontak.update({
      where: {
        id: Number(id),
      },
      data: {
        nama,
        isi,
        nama_en,
        isi_en,
      },
    });

    res.json({
      message: "Berhasil diupdate",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal update",
    });
  }
};


export const deleteHomeKontak = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.home_kontak.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({
      message: "Berhasil dihapus",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal delete",
    });
  }
};