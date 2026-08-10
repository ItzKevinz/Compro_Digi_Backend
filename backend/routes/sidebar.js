import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// GET SIDEBAR
// ====================================

router.get("/", async (req, res) => {

  try {

    const rows = await prisma.halaman.findMany({

      where: {
        status: "Publish",
      },

      select: {

        id: true,
        nama: true,
        slug: true,
        menu: true,
        icon: true,
        urutan: true,
        status: true,
        template_id: true,

        page_templates: {
          select: {
            page_key: true,
          },
        },

      },

      orderBy: [

        {
          menu: "asc",
        },

        {
          urutan: "asc",
        },

        {
          id: "asc",
        },

      ],

    });

    const result = rows.map((item) => ({

      id: item.id,
      nama: item.nama,
      slug: item.slug,

      // Tetap pakai nama field dari API lama
      menu_group: item.menu,

      icon: item.icon,
      urutan: item.urutan,
      status: item.status,
      template_id: item.template_id,

      page_key:
        item.page_templates?.page_key || null,

    }));

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil sidebar",
    });

  }

});

export default router;