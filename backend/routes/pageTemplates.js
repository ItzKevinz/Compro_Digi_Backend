import express from "express";
import db from "../config/db.js";

const router = express.Router();

// GET ALL PAGE TEMPLATES
router.get("/", async (req, res) => {
  try {
    const { menu } = req.query;

    let sql = `
      SELECT *
      FROM page_templates
    `;

    const params = [];

    if (menu) {
      sql += ` WHERE category = ?`;
      params.push(menu);
    }

    sql += ` ORDER BY name`;

    const [rows] = await db.query(sql, params);

    res.json(rows);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Gagal mengambil template."
    });

  }
});

export default router;