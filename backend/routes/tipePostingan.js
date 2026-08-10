import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// GET ALL
// ====================================

router.get("/", async (req, res) => {

  try {

    const rows = await prisma.tipe_postingan.findMany({

      orderBy: {
        id: "asc",
      },

    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Gagal mengambil data tipe postingan",
    });

  }

});

// ====================================
// GET BY ID
// ====================================

router.get("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const data =
      await prisma.tipe_postingan.findUnique({

        where: {
          id,
        },

      });

    if (!data) {

      return res.status(404).json({
        message: "Data tidak ditemukan",
      });

    }

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data",
    });

  }

});

// ====================================
// CREATE
// ====================================

router.post("/", async (req, res) => {

  try {

    const {
      tipe,
      menu,
    } = req.body;

    await prisma.tipe_postingan.create({

      data: {

        tipe,
        menu,

      },

    });

    res.json({

      success: true,

      message:
        "Tipe berhasil ditambahkan",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal menambahkan tipe",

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
      tipe,
      menu,
    } = req.body;

    await prisma.tipe_postingan.update({

      where: {
        id,
      },

      data: {

        tipe,
        menu,

      },

    });

    res.json({

      success: true,

      message:
        "Tipe berhasil diupdate",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal mengupdate tipe",

    });

  }

});

// ====================================
// DELETE
// ====================================

router.delete("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    await prisma.tipe_postingan.delete({

      where: {
        id,
      },

    });

    res.json({

      success: true,

      message:
        "Tipe berhasil dihapus",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal menghapus tipe",

    });

  }

});

export default router;