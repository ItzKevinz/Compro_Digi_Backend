import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// GET ALL PAGE TEMPLATES
// ====================================

router.get("/", async (req, res) => {

  try {

    const { menu } = req.query;

    const rows = await prisma.page_templates.findMany({

      where: menu
        ? {
            category: menu,
          }
        : undefined,

      orderBy: {
        name: "asc",
      },

    });

    res.json(rows);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: "Gagal mengambil template.",
    });

  }

});

export default router;