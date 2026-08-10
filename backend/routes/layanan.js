import express from "express";
import prisma from "../config/prisma.js";
import multer from "multer";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

// ====================================
// MULTER
// ====================================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/layanan");
  },

  filename: (req, file, cb) => {

    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);

  },

});

const upload = multer({
  storage,
});

// ====================================
// GET ALL LAYANAN
// ====================================

router.get("/", async (req, res) => {

  try {

    const { tipe } = req.query;

const where = {};

if (tipe) {
  where.tipe =
    tipe === "Layanan Produk"
      ? "Layanan_Produk"
      : "Layanan";
}

    const rows = await prisma.layanan.findMany({

      where,

      orderBy: {
        id: "desc",
      },

    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data layanan.",
    });

  }

});

// ====================================
// GET LAYANAN BY ID
// ====================================

router.get("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const data = await prisma.layanan.findUnique({
      where: {
        id,
      },
    });

    if (!data) {

      return res.status(404).json({
        message: "Layanan tidak ditemukan.",
      });

    }

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil detail layanan.",
    });

  }

});

// ====================================
// CREATE LAYANAN
// ====================================

router.post(
  "/",
  upload.single("gambar"),
  async (req, res) => {

    try {

      const {
        userId,
        namaUser,
        judul,
        slug,
        deskripsi,
        tipe,
        dibuat_oleh,
      } = req.body;

      const gambar = req.file
        ? req.file.filename
        : "";

      // ====================================
      // KONVERSI TIPE UNTUK PRISMA ENUM
      // ====================================

      const tipePrisma =
        tipe === "Layanan Produk"
          ? "Layanan_Produk"
          : "Layanan";

      await prisma.layanan.create({

        data: {

          judul,
          slug,
          deskripsi,
          gambar,
          tipe: tipePrisma,
          dibuat_oleh,

        },

      });

      await logActivity({

        userId,
        namaUser,
        action: "Create",
        module: "Layanan",
        description:
          `Menambahkan layanan "${judul}"`,

      });

      res.json({

        success: true,
        message:
          "Layanan berhasil ditambahkan.",

      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,
        message:
          "Gagal menambahkan layanan.",

      });

    }

  }
);

// ====================================
// UPDATE LAYANAN
// ====================================

router.put(
  "/:id",
  upload.single("gambar"),
  async (req, res) => {

    try {

      const id = Number(req.params.id);

      const {
        userId,
        namaUser,
        judul,
        slug,
        deskripsi,
        tipe,
      } = req.body;

      const old =
        await prisma.layanan.findUnique({

          where: {
            id,
          },

          select: {
            gambar: true,
          },

        });

      if (!old) {

        return res.status(404).json({
          message:
            "Layanan tidak ditemukan.",
        });

      }

      let gambar = old.gambar;

      if (req.file) {
        gambar = req.file.filename;
      }

      await prisma.layanan.update({

        where: {
          id,
        },

        data: {

          judul,
          slug,
          deskripsi,
          gambar,
          tipe,

        },

      });

      await logActivity({

        userId,
        namaUser,
        action: "Edit",
        module: "Layanan",
        description:
          `Mengubah layanan "${judul}"`,

      });

      res.json({

        success: true,
        message:
          "Layanan berhasil diperbarui.",

      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,
        message:
          "Gagal memperbarui layanan.",

      });

    }

  }
);

// ====================================
// DELETE LAYANAN
// ====================================

router.delete("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const {
      userId,
      namaUser,
    } = req.body;

    const old =
      await prisma.layanan.findUnique({

        where: {
          id,
        },

        select: {
          judul: true,
        },

      });

    const judul = old
      ? old.judul
      : "Layanan";

    if (!old) {

      return res.status(404).json({

        success: false,
        message:
          "Layanan tidak ditemukan.",

      });

    }

    await prisma.layanan.delete({

      where: {
        id,
      },

    });

    await logActivity({

      userId,
      namaUser,
      action: "Delete",
      module: "Layanan",
      description:
        `Menghapus layanan "${judul}"`,

    });

    res.json({

      success: true,
      message:
        "Layanan berhasil dihapus.",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,
      message:
        "Gagal menghapus layanan.",

    });

  }

});

export default router;