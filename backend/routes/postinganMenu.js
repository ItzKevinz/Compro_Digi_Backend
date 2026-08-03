import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET Semua Menu Postingan
router.get("/", async (req, res) => {
  try {

    const [rows] = await db.query(`
SELECT *
FROM postingan_menu
ORDER BY urutan ASC,id ASC
    `);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil menu postingan"
    });

  }
});

router.get("/sidebar", async (req, res) => {
  try {

    const [rows] = await db.query(`
SELECT *
FROM postingan_menu
WHERE status='Publish'
ORDER BY urutan ASC,id ASC
    `);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil menu sidebar"
    });

  }
});

router.get("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const [rows] = await db.query(
      `
      SELECT *
      FROM postingan_menu
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Menu postingan tidak ditemukan"
      });
    }

    res.json(rows[0]);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil detail menu postingan"
    });

  }
});

router.post("/", async (req, res) => {
  try {

    const {
      nama,
      slug,
      urutan,
      status,
    } = req.body;

    await db.query(
`
INSERT INTO postingan_menu
(
nama,
slug,
urutan,
status
)
VALUES (?,?,?,?)
`,
[
nama,
slug,
urutan,
"Pending",
]
);

    res.json({
      success: true,
      message: "Menu postingan berhasil dibuat",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal membuat menu postingan",
    });

  }
});

router.put("/:id", async (req, res) => {
  try {

    const { id } = req.params;

const {
  nama,
  slug,
  urutan,
} = req.body;

    await db.query(
      `
      UPDATE postingan_menu
      SET
        nama = ?,
        slug = ?,
        urutan = ?,
        status = ?
      WHERE id = ?
      `,
      [
        nama,
        slug,
        urutan,
        status,
        id,
      ]
    );

    res.json({
      success: true,
      message: "Menu postingan berhasil diupdate",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal update menu postingan",
    });

  }
});

router.put("/status/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { status } = req.body;

    await db.query(
      `
      UPDATE postingan_menu
      SET status = ?
      WHERE id = ?
      `,
      [status, id]
    );

    res.json({
      success: true,
      message: "Status berhasil diubah",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal mengubah status",
    });

  }
});

router.delete("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    await db.query(
      `
      DELETE FROM postingan_menu
      WHERE id = ?
      `,
      [id]
    );

    res.json({
      success: true,
      message: "Menu postingan berhasil dihapus",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus menu postingan",
    });

  }
});

export default router;