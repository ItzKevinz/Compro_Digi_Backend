import express from "express";
import prisma from "../config/prisma.js";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

// ====================================
// GET ALL POSTINGAN
// ====================================

router.get("/", async (req, res) => {
  try {

    const { kategori } = req.query;

    const where = {};

    if (kategori) {
      where.kategori = kategori;
    }

    const rows = await prisma.postingan.findMany({
      where,
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data postingan.",
    });

  }
});

// ====================================
// GET POSTINGAN PUBLISH
// ====================================

router.get("/publish", async (req, res) => {
  try {

    const { kategori } = req.query;

    const where = {
      status: "Publish",
    };

    if (kategori) {
      where.kategori = kategori;
    }

    const rows = await prisma.postingan.findMany({
      where,
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil postingan publish.",
    });

  }
});

// ====================================
// CREATE POSTINGAN
// ====================================

router.post("/", async (req, res) => {
  try {

    const {
      userId,
      namaUser,
      kategori,
      tipe,
      diposting_oleh,
      judul,
      slug,
      konten,
      konten_pendek,
      gambar,
      judul_seo,
      deskripsi_seo,
      status,
    } = req.body;

    await prisma.postingan.create({
      data: {
        kategori,
        tipe,
        diposting_oleh,
        judul,
        slug,
        konten,
        konten_pendek,
        gambar,
        judul_seo,
        deskripsi_seo,
        status,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Create",
      module: "Postingan",
      description:
        `Menambahkan postingan "${judul}"`,
    });

    res.json({
      success: true,
      message: "Postingan berhasil ditambahkan.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menambahkan postingan.",
    });

  }
});

// ====================================
// GET POSTINGAN BY ID
// ====================================

router.get("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const data = await prisma.postingan.findUnique({
      where: {
        id,
      },
    });

    if (!data) {

      return res.status(404).json({
        message: "Postingan tidak ditemukan.",
      });

    }

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data postingan.",
    });

  }
});

// ====================================
// UPDATE POSTINGAN
// ====================================

router.put("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const {
      userId,
      namaUser,
      judul,
      konten,
      konten_pendek,
      judul_seo,
      deskripsi_seo,
    } = req.body;

    const slug = judul
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");

    await prisma.postingan.update({
      where: {
        id,
      },
      data: {
        judul,
        slug,
        konten,
        konten_pendek,
        judul_seo,
        deskripsi_seo,
        status: "Pending",
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Edit",
      module: "Postingan",
      description:
        `Mengubah postingan "${judul}"`,
    });

    res.json({
      success: true,
      message: "Postingan berhasil diperbarui.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal memperbarui postingan.",
    });

  }
});

// ====================================
// DELETE POSTINGAN
// ====================================

router.delete("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const {
      userId,
      namaUser,
    } = req.body;

    const old = await prisma.postingan.findUnique({
      where: {
        id,
      },
      select: {
        judul: true,
      },
    });

    const judul = old
      ? old.judul
      : "Postingan";

    if (!old) {

      return res.status(404).json({
        success: false,
        message: "Postingan tidak ditemukan.",
      });

    }

    await prisma.postingan.delete({
      where: {
        id,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Delete",
      module: "Postingan",
      description:
        `Menghapus postingan "${judul}"`,
    });

    res.json({
      success: true,
      message: "Postingan berhasil dihapus.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus postingan.",
    });

  }
});

// ====================================
// UPDATE STATUS POSTINGAN
// ====================================

router.put("/status/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const {
      status,
      userId,
      namaUser,
    } = req.body;

    const old = await prisma.postingan.findUnique({
      where: {
        id,
      },
      select: {
        judul: true,
      },
    });

    const judul = old
      ? old.judul
      : "Postingan";

    if (!old) {

      return res.status(404).json({
        success: false,
        message: "Postingan tidak ditemukan.",
      });

    }

    await prisma.postingan.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    let description = "";

    switch (status) {

      case "Publish":

        description =
          `Mempublish postingan "${judul}"`;

        break;

      case "Pending":

        description =
          `Mengubah status menjadi Pending pada postingan "${judul}"`;

        break;

      case "Reject":

        description =
          `Menolak postingan "${judul}"`;

        break;

      default:

        description =
          `Mengubah status postingan "${judul}" menjadi ${status}`;

    }

    await logActivity({
      userId,
      namaUser,
      action: "Edit",
      module: "Konfirmasi Postingan",
      description,
    });

    res.json({
      success: true,
      message:
        "Status postingan berhasil diubah.",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message:
        "Gagal mengubah status postingan.",
    });

  }
});

export default router;