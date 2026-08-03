import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT
        h.id,
        h.nama,
        h.slug,
        h.menu AS menu_group,
        h.icon,
        h.urutan,
        h.status,
        h.template_id,

        pt.page_key

      FROM halaman h

      JOIN page_templates pt
      ON pt.id = h.template_id

      WHERE h.status='Publish'

      ORDER BY h.menu,h.urutan,h.id
    `);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:"Gagal mengambil sidebar"
    });

  }
});

export default router;