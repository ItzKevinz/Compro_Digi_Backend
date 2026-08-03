import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET ALL
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT *
      FROM tipe_postingan
      ORDER BY id ASC
    `);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data tipe postingan",
    });

  }
});

// GET BY ID
router.get("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const [rows] = await db.query(
      `
      SELECT *
      FROM tipe_postingan
      WHERE id = ?
      `,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    res.json(rows[0]);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data",
    });

  }
});

// CREATE
router.post("/", async (req, res) => {
  try {

    const {
      tipe,
      menu,
    } = req.body;

    await db.query(
      `
      INSERT INTO tipe_postingan
      (
        tipe,
        menu
      )
      VALUES (?,?)
      `,
      [
        tipe,
        menu,
      ]
    );

    res.json({
      success: true,
      message: "Tipe berhasil ditambahkan",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan tipe",
    });

  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    const {
      tipe,
      menu,
    } = req.body;

    await db.query(
      `
      UPDATE tipe_postingan
      SET
        tipe = ?,
        menu = ?
      WHERE id = ?
      `,
      [
        tipe,
        menu,
        id,
      ]
    );

    res.json({
      success: true,
      message: "Tipe berhasil diupdate",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal mengupdate tipe",
    });

  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    await db.query(
      `
      DELETE FROM tipe_postingan
      WHERE id = ?
      `,
      [id]
    );

    res.json({
      success: true,
      message: "Tipe berhasil dihapus",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus tipe",
    });

  }
});

export default router;