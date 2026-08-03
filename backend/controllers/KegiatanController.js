import db from "../config/db.js";

export const getKegiatan = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT *
       FROM kegiatan
       ORDER BY id DESC`
    );

    res.json(rows);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getKegiatanById = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT *
       FROM kegiatan
       WHERE id = ?`,
      [req.params.id]
    );

    res.json(rows[0]);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const createKegiatan = async (req, res) => {
  try {

    const foto = req.file ? req.file.filename : "";

    await db.query(
      `INSERT INTO kegiatan
      (deskripsi, tipe, tanggal, foto)
      VALUES (?, ?, ?, ?)`,
      [
        req.body.deskripsi,
        req.body.tipe,
        req.body.tanggal,
        foto,
      ]
    );

    res.json({
      message: "Kegiatan berhasil ditambahkan.",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const updateKegiatan = async (req, res) => {
  try {

    const [rows] = await db.query(
      "SELECT * FROM kegiatan WHERE id=?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    const foto = req.file
      ? req.file.filename
      : rows[0].foto;

    await db.query(
      `UPDATE kegiatan
      SET
      deskripsi=?,
      tipe=?,
      tanggal=?,
      foto=?
      WHERE id=?`,
      [
        req.body.deskripsi,
        req.body.tipe,
        req.body.tanggal,
        foto,
        req.params.id,
      ]
    );

    res.json({
      message: "Kegiatan berhasil diupdate.",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const deleteKegiatan = async (req, res) => {
  try {

    await db.query(
      "DELETE FROM kegiatan WHERE id=?",
      [req.params.id]
    );

    res.json({
      message: "Kegiatan berhasil dihapus.",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};