import express from "express";
import prisma from "../config/prisma.js";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

// ====================================
// GET ALL HALAMAN
// ====================================

router.get("/", async (req, res) => {
  try {

    const halaman = await prisma.halaman.findMany({
      orderBy: [
        {
          urutan: "asc",
        },
        {
          id: "asc",
        },
      ],
    });

    const templateIds = [
      ...new Set(
        halaman.map((item) => item.template_id)
      ),
    ];

    const templates =
      templateIds.length > 0
        ? await prisma.page_templates.findMany({
            where: {
              id: {
                in: templateIds,
              },
            },
            select: {
              id: true,
              code: true,
              name: true,
            },
          })
        : [];

    const result = halaman.map((item) => {

      const template = templates.find(
        (t) => t.id === item.template_id
      );

      return {
        ...item,
        code: template?.code || null,
        template_name: template?.name || null,
      };

    });

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil halaman",
    });

  }
});

// ====================================
// GET HALAMAN BY ID
// ====================================

router.get("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const halaman = await prisma.halaman.findUnique({
      where: {
        id,
      },
    });

    if (!halaman) {

      return res.status(404).json({
        message: "Halaman tidak ditemukan",
      });

    }

    const template =
      await prisma.page_templates.findUnique({
        where: {
          id: halaman.template_id,
        },
        select: {
          code: true,
          name: true,
        },
      });

    res.json({
      ...halaman,
      code: template?.code || null,
      template_name: template?.name || null,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil detail halaman",
    });

  }
});

// ====================================
// CREATE HALAMAN
// ====================================

router.post("/", async (req, res) => {
  try {

    const {
      template_id,
      nama,
      slug,
      menu,
      icon,
      urutan,
      status,
      userId,
      namaUser,
    } = req.body;

    console.log(req.body);

    await prisma.halaman.create({
      data: {
        template_id: Number(template_id),
        nama,
        slug,
        menu,
        icon,
        urutan: Number(urutan),
        status,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Create",
      module: "Halaman",
      description: `${namaUser} menambahkan halaman "${nama}"`,
    });

    res.json({
      success: true,
      message: "Halaman berhasil dibuat",
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Gagal membuat halaman",
    });

  }
});

// ====================================
// UPDATE HALAMAN
// ====================================

router.put("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const {
      template_id,
      nama,
      slug,
      menu,
      icon,
      urutan,
      status,
      userId,
      namaUser,
    } = req.body;

    await prisma.halaman.update({
      where: {
        id,
      },
      data: {
        template_id: Number(template_id),
        nama,
        slug,
        menu,
        icon,
        urutan: Number(urutan),
        status,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Edit",
      module: "Halaman",
      description: `${namaUser} mengubah halaman "${nama}"`,
    });

    res.json({
      success: true,
      message: "Halaman berhasil diupdate",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal update halaman",
    });

  }
});

// ====================================
// UPDATE STATUS
// ====================================

router.put("/status/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const { status } = req.body;

    await prisma.halaman.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    res.json({
      success: true,
      message: "Status berhasil diubah",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal mengubah status",
    });

  }
});

// ====================================
// DELETE HALAMAN
// ====================================

router.delete("/:id", async (req, res) => {
  try {

    const id = Number(req.params.id);

    const {
      userId,
      namaUser,
    } = req.body;

    const halaman =
      await prisma.halaman.findUnique({
        where: {
          id,
        },
        select: {
          nama: true,
        },
      });

    if (!halaman) {

      return res.status(404).json({
        success: false,
        message: "Halaman tidak ditemukan",
      });

    }

    await prisma.halaman.delete({
      where: {
        id,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Delete",
      module: "Halaman",
      description: `${namaUser} menghapus halaman "${halaman.nama}"`,
    });

    res.json({
      success: true,
      message: "Halaman berhasil dihapus",
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus halaman",
    });

  }
});

export default router;