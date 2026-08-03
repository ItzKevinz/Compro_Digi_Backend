import db from "../config/db.js";
import fs from "fs";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";


export const getProducts = async (req,res)=>{

    try{

        const [rows]=await db.query(

            "SELECT * FROM products ORDER BY id DESC"

        );

        res.json(rows);

    }

    catch(err){

        console.log(err);

        res.status(500).json(err);

    }

};

export const getProductById = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(

            "SELECT * FROM products WHERE id = ?",

            [id]

        );

        if (rows.length === 0) {

            return res.status(404).json({

                message: "Produk tidak ditemukan"

            });

        }

        res.json(rows[0]);

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

export const createProduct = async (req, res) => {
  try {
    const {
      userId,
      namaUser,
      nama_produk,
      deskripsi,
      kelebihan,
      kekurangan,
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

    const gambar = req.file ? req.file.filename : "";

    await db.query(
      `
      INSERT INTO products
      (
        nama_produk,
        deskripsi,
        kelebihan,
        kekurangan,
        gambar
      )
      VALUES (?,?,?,?,?)
      `,
      [
        nama_produk,
        deskripsi,
        kelebihan,
        kekurangan,
        gambar,
      ]
    );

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
      message: "Gagal menambahkan produk.",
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
      deskripsi,
      kelebihan,
      kekurangan,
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

    const [old] = await db.query(
      "SELECT gambar FROM products WHERE id = ?",
      [id]
    );

    if (old.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Produk tidak ditemukan.",
      });
    }

    let gambar = old[0].gambar;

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

    await db.query(
      `
      UPDATE products
      SET
        nama_produk = ?,
        deskripsi = ?,
        kelebihan = ?,
        kekurangan = ?,
        gambar = ?
      WHERE id = ?
      `,
      [
        nama_produk,
        deskripsi,
        kelebihan,
        kekurangan,
        gambar,
        id,
      ]
    );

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
      message: "Gagal memperbarui produk.",
    });

  }
};

export const deleteProduct = async (req, res) => {
  try {

    const { id } = req.params;
    const { userId, namaUser } = req.body;

    const [old] = await db.query(
      "SELECT nama_produk, gambar FROM products WHERE id = ?",
      [id]
    );

    if (old.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Produk tidak ditemukan.",
      });
    }

    const namaProduk = old[0].nama_produk;

    if (old[0].gambar) {

      const file = path.join(
        "uploads",
        "products",
        old[0].gambar
      );

      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
      }

    }

    await db.query(
      "DELETE FROM products WHERE id = ?",
      [id]
    );

    await logActivity({
      userId,
      namaUser,
      action: "Delete",
      module: "Produk",
      description: `Menghapus produk "${namaProduk}"`,
    });

    res.json({
      success: true,
      message: "Produk berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus produk.",
    });

  }
};