import express from "express";
import db from "../config/db.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/produk-layanan");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/* ===========================================
   GET SEMUA PRODUK LAYANAN
=========================================== */

router.get("/", async (req, res) => {
  try {

const [rows] = await db.query(`
SELECT
    pl.*,
    l.judul AS nama_layanan
FROM produk_layanan pl
JOIN layanan l
ON pl.layanan_id = l.id
ORDER BY pl.id DESC
`);

for (const item of rows) {
  const [tools] = await db.query(
    `
    SELECT nama_tools
    FROM produk_layanan_tools
    WHERE produk_layanan_id = ?
    `,
    [item.id]
  );

  item.tools = tools;
}

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data produk layanan.",
    });

  }
});

/* ===========================================
   GET DETAIL PRODUK LAYANAN
=========================================== */

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Detail produk
    const [rows] = await db.query(
      `
      SELECT
        pl.*,
        l.judul AS nama_layanan
      FROM produk_layanan pl
      JOIN layanan l
        ON pl.layanan_id = l.id
      WHERE pl.id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    const produk = rows[0];

    // Ambil semua tools
    const [tools] = await db.query(
      `
      SELECT
        id,
        nama_tools,
        lokasi
      FROM produk_layanan_tools
      WHERE produk_layanan_id = ?
      ORDER BY id ASC
      `,
      [id]
    );

    // Ambil gambar tiap tools
    for (const tool of tools) {

      const [gambar] = await db.query(
        `
        SELECT
          id,
          gambar
        FROM produk_layanan_gambar
        WHERE tools_id = ?
        ORDER BY id ASC
        `,
        [tool.id]
      );

      tool.gambar = gambar;
    }

    produk.tools = tools;

    res.json(produk);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil detail produk layanan.",
    });

  }
});

/* ===========================================
   CREATE PRODUK LAYANAN
=========================================== */

router.post("/", upload.any(), async (req, res) => {
  try {
const {
  nama_produk,
  slug,
  deskripsi,
  layanan_id,
  dibuat_oleh,
  userId,
  namaUser,
} = req.body;

    // Parse tools dari FormData
    const tools = JSON.parse(req.body.tools || "[]");

    // Simpan produk layanan
    const [result] = await db.query(
      `
      INSERT INTO produk_layanan
      (
        nama_produk,
        slug,
        deskripsi,
        layanan_id,
        dibuat_oleh
      )
      VALUES (?,?,?,?,?)
      `,
      [
        nama_produk,
        slug,
        deskripsi,
        layanan_id,
        dibuat_oleh,
      ]
    );

    const produkId = result.insertId;

    // Simpan tools + gambar
    for (let i = 0; i < tools.length; i++) {

      const tool = tools[i];

      const [toolResult] = await db.query(
        `
        INSERT INTO produk_layanan_tools
        (
          produk_layanan_id,
          nama_tools,
          lokasi
        )
        VALUES (?,?,?)
        `,
        [
          produkId,
          tool.nama,
          tool.lokasi,
        ]
      );

      const toolsId = toolResult.insertId;

      // Cari semua file milik tools ini
      const gambarTools = req.files.filter(
        (file) => file.fieldname === `gambar_${i}`
      );

      // Simpan nama file
      for (const gambar of gambarTools) {

        await db.query(
          `
          INSERT INTO produk_layanan_gambar
          (
            tools_id,
            gambar
          )
          VALUES (?,?)
          `,
          [
            toolsId,
            gambar.filename,
          ]
        );

      }

    }

    await logActivity({
  userId,
  namaUser,
  action: "Create",
  module: "Produk Layanan",
  description: `${namaUser} menambahkan produk layanan "${nama_produk}"`,
});

    res.json({
      success: true,
      produkId,
      message: "Produk layanan berhasil ditambahkan.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan produk layanan.",
    });

  }
});

/* ===========================================
   UPDATE PRODUK LAYANAN
=========================================== */

router.put("/:id", upload.any(), async (req, res) => {
  try {

    const { id } = req.params;

const {
  nama_produk,
  slug,
  deskripsi,
  layanan_id,
  userId,
  namaUser,
} = req.body;

    const tools = JSON.parse(req.body.tools || "[]");

    /* ===========================
       UPDATE PRODUK
    =========================== */

    await db.query(
      `
      UPDATE produk_layanan
      SET
        nama_produk = ?,
        slug = ?,
        deskripsi = ?,
        layanan_id = ?
      WHERE id = ?
      `,
      [
        nama_produk,
        slug,
        deskripsi,
        layanan_id,
        id,
      ]
    );

    /* ===========================
       AMBIL FILE LAMA
    =========================== */

    const [gambarRows] = await db.query(
      `
      SELECT plg.gambar
      FROM produk_layanan_gambar plg
      JOIN produk_layanan_tools plt
      ON plg.tools_id = plt.id
      WHERE plt.produk_layanan_id = ?
      `,
      [id]
    );

    /* ===========================
       HAPUS FILE LAMA
    =========================== */

    for (const item of gambarRows) {

      const filePath = path.join(
        process.cwd(),
        "uploads",
        "produk-layanan",
        item.gambar
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

    }

    /* ===========================
       HAPUS TOOLS LAMA
    =========================== */

    await db.query(
      `
      DELETE FROM produk_layanan_tools
      WHERE produk_layanan_id = ?
      `,
      [id]
    );

    /* ===========================
       INSERT ULANG TOOLS
    =========================== */

    for (let i = 0; i < tools.length; i++) {

      const tool = tools[i];

      const [toolResult] = await db.query(
        `
        INSERT INTO produk_layanan_tools
        (
          produk_layanan_id,
          nama_tools,
          lokasi
        )
        VALUES (?,?,?)
        `,
        [
          id,
          tool.nama,
          tool.lokasi,
        ]
      );

      const toolsId = toolResult.insertId;

      const gambarTools = req.files.filter(
        (file) => file.fieldname === `gambar_${i}`
      );

      for (const gambar of gambarTools) {

        await db.query(
          `
          INSERT INTO produk_layanan_gambar
          (
            tools_id,
            gambar
          )
          VALUES (?,?)
          `,
          [
            toolsId,
            gambar.filename,
          ]
        );

      }

    }

    await logActivity({
  userId,
  namaUser,
  action: "Edit",
  module: "Produk Layanan",
  description: `${namaUser} mengubah produk layanan "${nama_produk}"`,
});

    res.json({
      success: true,
      message: "Produk layanan berhasil diperbarui.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui produk layanan.",
    });

  }
});

/* ===========================================
   DELETE PRODUK LAYANAN
=========================================== */

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, namaUser } = req.body;

    // Ambil semua file gambar yang terkait produk
    const [gambarRows] = await db.query(
      `
      SELECT plg.gambar
      FROM produk_layanan_gambar plg
      JOIN produk_layanan_tools plt
        ON plg.tools_id = plt.id
      WHERE plt.produk_layanan_id = ?
      `,
      [id]
    );

    // Hapus file fisik
    for (const item of gambarRows) {
      const filePath = path.join(
        process.cwd(),
        "uploads",
        "produk-layanan",
        item.gambar
      );

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const [produk] = await db.query(
  `
  SELECT nama_produk
  FROM produk_layanan
  WHERE id = ?
  `,
  [id]
);

    // Hapus produk
    // Tools & gambar akan ikut terhapus karena ON DELETE CASCADE
    await db.query(
      `
      DELETE FROM produk_layanan
      WHERE id = ?
      `,
      [id]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Delete",
  module: "Produk Layanan",
  description: `${namaUser} menghapus produk layanan "${produk[0].nama_produk}"`,
});

    res.json({
      success: true,
      message: "Produk layanan berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus produk layanan.",
    });

  }
});

export default router;