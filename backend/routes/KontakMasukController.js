import prisma from "../config/prisma.js";

// ====================================
// GET ALL KONTAK MASUK
// ====================================

export const getKontakMasuk = async (req, res) => {
  try {

    const rows = await prisma.contact_messages.findMany({
      orderBy: {
        created_at: "desc",
      },
    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }
};

// ====================================
// GET KONTAK MASUK BY ID
// ====================================

export const getKontakMasukById = async (req, res) => {
  try {

    const data = await prisma.contact_messages.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!data) {
      return res.status(404).json({
        message: "Pesan tidak ditemukan.",
      });
    }

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }
};

// ====================================
// DELETE KONTAK MASUK
// ====================================

export const deleteKontakMasuk = async (req, res) => {
  try {

    await prisma.contact_messages.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "Pesan berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }
};