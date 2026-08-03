import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/api/dashboard", async (req, res) => {
  try {

    // ==========================
    // STAT CARD
    // ==========================

    const [produk] = await db.query(`
      SELECT COUNT(*) AS total
      FROM products
    `);

    const [layanan] = await db.query(`
      SELECT COUNT(*) AS total
      FROM layanan
    `);

    const [mitra] = await db.query(`
      SELECT COUNT(*) AS total
      FROM home_mitra
    `);

    const [today] = await db.query(`
      SELECT COUNT(DISTINCT user_id) AS total
      FROM aktivitas
      WHERE action = 'Login'
      AND DATE(created_at) = CURDATE()
    `);

    // ==========================
    // GRAFIK MINGGUAN
    // ==========================

    const [weekly] = await db.query(`
      SELECT
        DAYOFWEEK(created_at) AS hari,
        COUNT(DISTINCT user_id) AS total
      FROM aktivitas
      WHERE action = 'Login'
      AND created_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
      GROUP BY DAYOFWEEK(created_at)
      ORDER BY DAYOFWEEK(created_at)
    `);

    const minggu = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];

    const weeklyVisitor = minggu.map((nama, index) => {

      const item = weekly.find(
        (w) => w.hari === index + 1
      );

      return {
        hari: nama,
        total: item ? item.total : 0,
      };

    });

    // ==========================
    // HALAMAN TERPOPULER
    // ==========================

    const [pages] = await db.query(`
      SELECT
        module AS name,
        COUNT(*) AS total
      FROM aktivitas
      WHERE action = 'View Page'
      GROUP BY module
      ORDER BY total DESC
      LIMIT 6
    `);

    const maxViews = pages.length
  ? Math.max(...pages.map(item => item.total))
  : 1;

const popularPages = pages.map(item => ({
  name: item.name,
  total: item.total,
  percent: Math.round((item.total / maxViews) * 100),
}));

    // ==========================
// PLATFORM POPULER
// ==========================

const [platforms] = await db.query(`
  SELECT
    platform AS name,
    COUNT(*) AS total
  FROM aktivitas
  WHERE action = 'View Page'
    AND platform IS NOT NULL
    AND platform <> ''
  GROUP BY platform
  ORDER BY total DESC
  LIMIT 6
`);

const maxPlatform = platforms.length
  ? Math.max(...platforms.map(item => item.total))
  : 1;

const popularBrowser = platforms.map(item => ({
  name: item.name,
  total: item.total,
  percent: Math.round((item.total / maxPlatform) * 100),
}));

    // ==========================
    // RESPONSE
    // ==========================

    res.json({

      totalProduk: produk[0].total,

      totalLayanan: layanan[0].total,

      totalMitra: mitra[0].total,

      visitorHariIni: today[0].total,

      weeklyVisitor,

      popularPages,

      popularBrowser,

    });

  } catch (err) {

    console.log(err);

    res.status(500).json(err);

  }
});

export default router;