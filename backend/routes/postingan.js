import express from "express";
import db from "../config/db.js";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

/* ===========================================
   GET POSTINGAN BERDASARKAN KATEGORI
=========================================== */

router.get("/", async (req, res) => {
  try {
    const { kategori } = req.query;

    let sql = `
      SELECT *
      FROM postingan
    `;

    const params = [];

    if (kategori) {
      sql += ` WHERE kategori = ?`;
      params.push(kategori);
    }

    sql += ` ORDER BY id DESC`;

    const [rows] = await db.query(sql, params);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data postingan."
    });

  }
});

router.get("/publish", async (req, res) => {
  try {
    const { kategori } = req.query;

    let sql = `
      SELECT *
      FROM postingan
      WHERE status = 'Publish'
    `;

    const params = [];

    if (kategori) {
      sql += ` AND kategori = ?`;
      params.push(kategori);
    }

    sql += ` ORDER BY id DESC`;

    const [rows] = await db.query(sql, params);

    res.json(rows);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil postingan publish.",
    });
  }
});

/* ===========================================
   CREATE POSTINGAN
=========================================== */

router.post("/", async (req, res) => {
  try {
const {
  userId,
  namaUser,

  kategori,
  tipe,
  diposting_oleh,
  judul,
  slug,
  konten,
  konten_pendek,
  gambar,
  judul_seo,
  deskripsi_seo,
  status,
} = req.body;

    await db.query(
      `
      INSERT INTO postingan
      (
        kategori,
        tipe,
        diposting_oleh,
        judul,
        slug,
        konten,
        konten_pendek,
        gambar,
        judul_seo,
        deskripsi_seo,
        status
      )
      VALUES (?,?,?,?,?,?,?,?,?,?,?)
      `,
      [
        kategori,
        tipe,
        diposting_oleh,
        judul,
        slug,
        konten,
        konten_pendek,
        gambar,
        judul_seo,
        deskripsi_seo,
        status,
      ]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Create",
  module: "Postingan",
  description: `Menambahkan postingan "${judul}"`,
});

    res.json({
      success: true,
      message: "Postingan berhasil ditambahkan.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan postingan.",
    });
  }
});

/* ===========================================
   GET POSTINGAN BY ID
=========================================== */

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `
      SELECT *
      FROM postingan
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Postingan tidak ditemukan.",
      });
    }

    res.json(rows[0]);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data postingan.",
    });

  }
});

/* ===========================================
   UPDATE POSTINGAN
=========================================== */

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

const {
  userId,
  namaUser,

  judul,
  konten,
  konten_pendek,
  judul_seo,
  deskripsi_seo,
} = req.body;

    await db.query(
      `
      UPDATE postingan
      SET
        judul = ?,
        slug = ?,
        konten = ?,
        konten_pendek = ?,
        judul_seo = ?,
        deskripsi_seo = ?,
        status = 'Pending'
      WHERE id = ?
      `,
[
  judul,
  judul
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-"),
  konten,
  konten_pendek,
  judul_seo,
  deskripsi_seo,
  id,
]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Edit",
  module: "Postingan",
  description: `Mengubah postingan "${judul}"`,
});

    res.json({
      success: true,
      message: "Postingan berhasil diperbarui.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui postingan.",
    });

  }
});

/* ===========================================
   DELETE POSTINGAN
=========================================== */

router.delete("/:id", async (req, res) => {
  try {

const { id } = req.params;
const { userId, namaUser } = req.body;

const [rows] = await db.query(
  "SELECT judul FROM postingan WHERE id = ?",
  [id]
);

const judul = rows.length ? rows[0].judul : "Postingan";



    await db.query(
      "DELETE FROM postingan WHERE id = ?",
      [id]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Delete",
  module: "Postingan",
  description: `Menghapus postingan "${judul}"`,
});

    res.json({
      success: true,
      message: "Postingan berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus postingan.",
    });

  }
});

/* ===========================================
   UPDATE STATUS POSTINGAN
=========================================== */

router.put("/status/:id", async (req, res) => {

  try {
    const { id } = req.params;
    const {
  status,
  userId,
  namaUser,
} = req.body;

    const [rows] = await db.query(
  "SELECT judul FROM postingan WHERE id = ?",
  [id]
);

const judul = rows.length ? rows[0].judul : "Postingan";

    await db.query(
      `
      UPDATE postingan
      SET status = ?
      WHERE id = ?
      `,
      [status, id]
    );
let description = "";

switch (status) {
  case "Publish":
    description = `Mempublish postingan "${judul}"`;
    break;

  case "Pending":
    description = `Mengubah status menjadi Pending pada postingan "${judul}"`;
    break;

  case "Reject":
    description = `Menolak postingan "${judul}"`;
    break;

  default:
    description = `Mengubah status postingan "${judul}" menjadi ${status}`;
}

await logActivity({
  userId,
  namaUser,
  action: "Edit",
  module: "Konfirmasi Postingan",
  description,
});

    res.json({
      success: true,
      message: "Status postingan berhasil diubah.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal mengubah status postingan.",
    });

  }
});

export default router;