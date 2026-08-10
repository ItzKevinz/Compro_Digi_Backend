import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// GET ALL
// ====================================

router.get("/", async (req, res) => {

  try {

    const rows = await prisma.postingan_menu.findMany({

      orderBy: [
        {
          urutan: "asc",
        },
        {
          id: "asc",
        },
      ],

    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil menu postingan",
    });

  }

});

// ====================================
// GET SIDEBAR
// ====================================

router.get("/sidebar", async (req, res) => {

  try {

    const rows = await prisma.postingan_menu.findMany({

      where: {
        status: "Publish",
      },

      orderBy: [
        {
          urutan: "asc",
        },
        {
          id: "asc",
        },
      ],

    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil menu sidebar",
    });

  }

});

// ====================================
// GET BY ID
// ====================================

router.get("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const menu =
      await prisma.postingan_menu.findUnique({

        where: {
          id,
        },

      });

    if (!menu) {

      return res.status(404).json({
        message:
          "Menu postingan tidak ditemukan",
      });

    }

    res.json(menu);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Gagal mengambil detail menu postingan",
    });

  }

});

// ====================================
// CREATE
// ====================================

router.post("/", async (req, res) => {

  try {

    const {
      nama,
      slug,
      urutan,
    } = req.body;

    await prisma.postingan_menu.create({

      data: {

        nama,
        slug,
        urutan: Number(urutan),

        // Sesuai behavior kode lama
        status: "Pending",

      },

    });

    res.json({

      success: true,

      message:
        "Menu postingan berhasil dibuat",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal membuat menu postingan",

    });

  }

});

// ====================================
// UPDATE
// ====================================

router.put("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const {
      nama,
      slug,
      urutan,
      status,
    } = req.body;

    await prisma.postingan_menu.update({

      where: {
        id,
      },

      data: {

        nama,
        slug,
        urutan: Number(urutan),
        status,

      },

    });

    res.json({

      success: true,

      message:
        "Menu postingan berhasil diupdate",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal update menu postingan",

    });

  }

});

// ====================================
// UPDATE STATUS
// ====================================

router.put(
  "/status/:id",
  async (req, res) => {

    try {

      const id = Number(req.params.id);

      const { status } = req.body;

      await prisma.postingan_menu.update({

        where: {
          id,
        },

        data: {
          status,
        },

      });

      res.json({

        success: true,

        message:
          "Status berhasil diubah",

      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          "Gagal mengubah status",

      });

    }

  }
);

// ====================================
// DELETE
// ====================================

router.delete("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    await prisma.postingan_menu.delete({
      where: {
        id,
      },
    });
    res.json({
      success: true,
      message:
        "Menu postingan berhasil dihapus",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message:
        "Gagal menghapus menu postingan",
    });
  }
});

export default router;