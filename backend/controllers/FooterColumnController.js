import prisma from "../config/prisma.js";
import { mapFooterColumn } from "../utils/enumMapper.js";

// ==========================
// GET ALL
// ==========================

export const getFooterColumns = async (req, res) => {
  try {
    console.log("🔥 Prisma GET Footer Column");
    const rows = await prisma.footer_columns.findMany({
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

// ==========================
// GET BY ID
// ==========================

export const getFooterColumnById = async (req, res) => {
  try {
    const { id } = req.params;

    const row = await prisma.footer_columns.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!row) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    res.json(row);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==========================
// CREATE
// ==========================

export const createFooterColumn = async (req, res) => {
  try {
    const { nama, footer_column } = req.body;
await prisma.footer_columns.create({
  data: {
    nama,
    footer_column: mapFooterColumn(footer_column),
  },
});

    res.json({
      message: "Footer Column berhasil ditambahkan.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==========================
// UPDATE
// ==========================

export const updateFooterColumn = async (req, res) => {
  try {
    const { id } = req.params;

    const { nama, footer_column } = req.body;

await prisma.footer_columns.update({
  where: {
    id: Number(id),
  },
  data: {
    nama,
    footer_column: mapFooterColumn(footer_column),
  },
});

    res.json({
      message: "Footer Column berhasil diupdate.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ==========================
// DELETE
// ==========================

export const deleteFooterColumn = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.footer_columns.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({
      message: "Footer Column berhasil dihapus.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};