import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";

export const getMitra = async (req, res) => {
  try {
    const rows = await prisma.home_mitra.findMany({
      orderBy: {
        id: "desc",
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

export const createMitra = async (req, res) => {
  try {
    const { nama_mitra } = req.body;

    const logo = req.file ? req.file.filename : null;

    await prisma.home_mitra.create({
      data: {
        nama_mitra,
        logo,
        created_by: "Admin",
      },
    });

    res.json({
      message: "Berhasil tambah mitra",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

export const updateMitra = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_mitra } = req.body;

    const old = await prisma.home_mitra.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!old) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    let logo = old.logo;

    if (req.file) {
      if (old.logo) {
        const filePath = path.join(
          "uploads",
          "mitra",
          old.logo
        );

        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      logo = req.file.filename;
    }

    await prisma.home_mitra.update({
      where: {
        id: Number(id),
      },
      data: {
        nama_mitra,
        logo,
      },
    });

    res.json({
      message: "Berhasil update",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

export const deleteMitra = async (req, res) => {
  try {
    const { id } = req.params;

    const old = await prisma.home_mitra.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!old) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    if (old.logo) {
      const filePath = path.join(
        "uploads",
        "mitra",
        old.logo
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await prisma.home_mitra.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({
      message: "Berhasil hapus",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};