import db from "../config/db.js";
import fs from "fs";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";

export const getSettings = async (req, res) => {

    try {

        const [rows] = await db.query(

            "SELECT * FROM settings ORDER BY id ASC"

        );

        res.json(rows);

    }

    catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

export const createSetting = async (req, res) => {

    try {

        const {
    userId,
    namaUser,
    nama_setting
} = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Gambar wajib diupload."
            });
        }

        const isi_setting = req.file.filename;

        await db.query(
            `INSERT INTO settings
            (nama_setting, isi_setting)
            VALUES (?, ?)`,
            [nama_setting, isi_setting]
        );

await logActivity({
    userId,
    namaUser,
    action: "Create",
    module: "Pengaturan Lainnya",
    description: `Menambahkan "${nama_setting}"`,
});

        res.status(201).json({
            message: "Setting berhasil ditambahkan."
        });

    } catch (err) {

        console.log(err);
        res.status(500).json(err);

    }

};

export const getSidebarLogo = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT isi_setting
      FROM settings
      WHERE nama_setting = 'Logo Sidebar'
      LIMIT 1
    `);

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Logo Sidebar tidak ditemukan",
      });
    }

    res.json(rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const updateSetting = async (req, res) => {
  try {
    const { id } = req.params;
    const {
    userId,
    namaUser,
    nama_setting
} = req.body;

    const [rows] = await db.query(
      "SELECT * FROM settings WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    let isi_setting = rows[0].isi_setting;

    // Jika upload gambar baru
    if (req.file) {
      // hapus gambar lama
      const oldPath = path.join(
        "uploads/settings",
        rows[0].isi_setting
      );

      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }

      isi_setting = req.file.filename;
    }

    await db.query(
      `
      UPDATE settings
      SET
        nama_setting=?,
        isi_setting=?
      WHERE id=?
      `,
      [
        nama_setting,
        isi_setting,
        id,
      ]
    );

await logActivity({
    userId,
    namaUser,
    action: "Edit",
    module: "Pengaturan Lainnya",
    description: `Mengubah "${nama_setting}"`,
});

    res.json({
      message: "Berhasil diupdate.",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};