import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";


export const getProducts = async (req, res) => {
  try {

    const rows = await prisma.products.findMany({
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

export const getProductById = async (req, res) => {

  try {

    const { id } = req.params;

    const product = await prisma.products.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!product) {

      return res.status(404).json({
        message: "Produk tidak ditemukan",
      });

    }

    res.json(product);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};

export const createProduct = async (req, res) => {

  try {

    const {
      userId,
      namaUser,
      nama_produk,
      nama_produk_en,
      deskripsi,
      deskripsi_en,
      kelebihan,
      kelebihan_en,
      kekurangan,
      kekurangan_en,
    } = req.body;

    if (
      !nama_produk?.trim() ||
      !deskripsi?.trim() ||
      !kelebihan?.trim() ||
      !kekurangan?.trim()
    ) {

      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi.",
      });

    }

    const gambar = req.file
      ? req.file.filename
      : "";

    await prisma.products.create({

      data: {
        nama_produk,
        nama_produk_en,
        deskripsi,
        deskripsi_en,
        kelebihan,
        kelebihan_en,
        kekurangan,
        kekurangan_en,
        gambar,
      },

    });

    await logActivity({

      userId,
      namaUser,
      action: "Create",
      module: "Produk",
      description: `Menambahkan produk "${nama_produk}"`,

    });

    res.json({

      success: true,
      message: "Produk berhasil ditambahkan.",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,
      message: err.message,

    });

  }

};

export const updateProduct = async (req, res) => {
  try {

    const { id } = req.params;

    const {
      userId,
      namaUser,
      nama_produk,
      nama_produk_en,
      deskripsi,
      deskripsi_en,
      kelebihan,
      kelebihan_en,
      kekurangan,
      kekurangan_en,
    } = req.body;

    if (
      !nama_produk?.trim() ||
      !deskripsi?.trim() ||
      !kelebihan?.trim() ||
      !kekurangan?.trim()
    ) {

      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi.",
      });

    }

    const old = await prisma.products.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!old) {

      return res.status(404).json({
        success: false,
        message: "Produk tidak ditemukan.",
      });

    }

    let gambar = old.gambar;

    if (req.file) {

      if (gambar) {

        const oldPath = path.join(
          "uploads",
          "products",
          gambar
        );

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }

      }

      gambar = req.file.filename;

    }

    await prisma.products.update({

      where: {
        id: Number(id),
      },

      data: {
        nama_produk,
        nama_produk_en,
        deskripsi,
        deskripsi_en,
        kelebihan,
        kelebihan_en,
        kekurangan,
        kekurangan_en,
        gambar,
      },

    });

    await logActivity({

      userId,
      namaUser,
      action: "Edit",
      module: "Produk",
      description: `Mengubah produk "${nama_produk}"`,

    });

    res.json({

      success: true,
      message: "Produk berhasil diperbarui.",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,
      message: err.message,

    });

  }
};

export const deleteProduct = async (req, res) => {

  try {

    const { id } = req.params;
    const { userId, namaUser } = req.body;

    const old = await prisma.products.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!old) {

      return res.status(404).json({
        success: false,
        message: "Produk tidak ditemukan.",
      });

    }

    if (old.gambar) {

      const file = path.join(
        "uploads",
        "products",
        old.gambar
      );

      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }

    }

    await prisma.products.delete({
      where: {
        id: Number(id),
      },
    });

    await logActivity({

      userId,
      namaUser,
      action: "Delete",
      module: "Produk",
      description: `Menghapus produk "${old.nama_produk}"`,

    });

    res.json({

      success: true,
      message: "Produk berhasil dihapus.",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,
      message: err.message,

    });

  }

};  