import express from "express";
import db from "../config/db.js";
import multer from "multer";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/layanan");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const upload = multer({ storage });


/* ===========================================
   GET SEMUA LAYANAN
=========================================== */

router.get("/", async (req, res) => {
  try {
    const { tipe } = req.query;

    let sql = `
      SELECT *
      FROM layanan
    `;

    const params = [];

    if (tipe) {
      sql += ` WHERE tipe = ?`;
      params.push(tipe);
    }

    sql += ` ORDER BY id DESC`;

    const [rows] = await db.query(sql, params);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data layanan.",
    });

  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `
      SELECT *
      FROM layanan
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Layanan tidak ditemukan.",
      });
    }

    res.json(rows[0]);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil detail layanan.",
    });
  }
});

/* ===========================================
   CREATE LAYANAN
=========================================== */

router.post("/", upload.single("gambar"), async (req, res) => {
  try {
const {
  userId,
  namaUser,

  judul,
  slug,
  deskripsi,
  tipe,
  dibuat_oleh,
} = req.body;

const gambar = req.file ? req.file.filename : "";

    await db.query(
`
INSERT INTO layanan
(
  judul,
  slug,
  deskripsi,
  gambar,
  tipe,
  dibuat_oleh
)
VALUES (?,?,?,?,?,?)
`,
[
  judul,
  slug,
  deskripsi,
  gambar,
  tipe,
  dibuat_oleh,
]
);

await logActivity({
  userId,
  namaUser,
  action: "Create",
  module: "Layanan",
  description: `Menambahkan layanan "${judul}"`,
});

    res.json({
      success: true,
      message: "Layanan berhasil ditambahkan.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan layanan.",
    });

  }
});

/* ===========================================
   UPDATE LAYANAN
=========================================== */

router.put("/:id", upload.single("gambar"), async (req, res) => {
  try {

    const { id } = req.params;

const {
  userId,
  namaUser,

  judul,
  slug,
  deskripsi,
  tipe,
} = req.body;

    const [rows] = await db.query(
      "SELECT gambar FROM layanan WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Layanan tidak ditemukan.",
      });
    }

    let gambar = rows[0].gambar;

    if (req.file) {
      gambar = req.file.filename;
    }

    await db.query(
      `
      UPDATE layanan
      SET
        judul = ?,
        slug = ?,
        deskripsi = ?,
        gambar = ?,
        tipe = ?
      WHERE id = ?
      `,
      [
        judul,
        slug,
        deskripsi,
        gambar,
        tipe,
        id,
      ]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Edit",
  module: "Layanan",
  description: `Mengubah layanan "${judul}"`,
});

    res.json({
      success: true,
      message: "Layanan berhasil diperbarui.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui layanan.",
    });

  }
});

/* ===========================================
   DELETE LAYANAN
=========================================== */

router.delete("/:id", async (req, res) => {
  try {

    const { id } = req.params;
    const { userId, namaUser } = req.body;

    const [rows] = await db.query(
      "SELECT judul FROM layanan WHERE id = ?",
      [id]
    );

    const judul =
      rows.length > 0
        ? rows[0].judul
        : "Layanan";

    await db.query(
      "DELETE FROM layanan WHERE id = ?",
      [id]
    );

    await logActivity({
      userId,
      namaUser,
      action: "Delete",
      module: "Layanan",
      description: `Menghapus layanan "${judul}"`,
    });

    res.json({
      success: true,
      message: "Layanan berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus layanan.",
    });

  }
});



export default router;