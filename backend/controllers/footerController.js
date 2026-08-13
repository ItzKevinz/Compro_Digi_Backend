import prisma from "../config/prisma.js";


export const getFooter = async (req, res) => {
  try {
    const { type, column } = req.query;

    let where = {};


    if (type === "settings") {
      where = {
        footer_column: null,
      };
    }

    if (column) {
      where = {
        footer_column: column,
      };
    }

    const rows = await prisma.footer.findMany({
      where,
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data.",
    });
  }
};

export const createFooter = async (req, res) => {
  try {
    const {
      nama,
      isi,
      isi_en,
      footer_column,
    } = req.body;

    let gambar = null;

    if (req.file) {
      gambar = req.file.filename;
    }

    await prisma.footer.create({
      data: {
        nama,
        isi,
        isi_en,
        footer_column: footer_column || null,
        gambar,
      },
    });

    res.json({
      message: "Footer berhasil ditambahkan",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateFooter = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama,
      isi,
      isi_en,
      footer_column,
    } = req.body;

    const existingFooter = await prisma.footer.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!existingFooter) {
      return res.status(404).json({
        message: "Data footer tidak ditemukan.",
      });
    }

    const data = {
      nama,
      isi,
      isi_en,
      footer_column:
        footer_column !== undefined
          ? footer_column
          : existingFooter.footer_column,
    };

    if (req.file) {
      data.gambar = req.file.filename;
    }
    await prisma.footer.update({
      where: {
        id: Number(id),
      },
      data,
    });

    res.json({
      message: "Footer berhasil diupdate",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const deleteFooter = async (req, res) => {
  try {
    await prisma.footer.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "Footer berhasil dihapus",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};