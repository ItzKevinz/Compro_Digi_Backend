import express from "express";
import prisma from "../config/prisma.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

// ====================================
// MULTER
// ====================================

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, "uploads/produk-layanan");
  },

  filename: (req, file, cb) => {

    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);

  },

});

const upload = multer({
  storage,
});

// ====================================
// GET ALL PRODUK LAYANAN
// ====================================

router.get("/", async (req, res) => {

  try {

    const rows = await prisma.produk_layanan.findMany({

      include: {

        layanan: {
          select: {
            judul: true,
          },
        },

        produk_layanan_tools: {
          select: {
            nama_tools: true,
          },
        },

      },

      orderBy: {
        id: "desc",
      },

    });

    const result = rows.map((item) => ({

      ...item,

      nama_layanan:
        item.layanan?.judul || null,

      tools:
        item.produk_layanan_tools || [],

    }));

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Gagal mengambil data produk layanan.",
    });

  }

});

// ====================================
// GET PRODUK LAYANAN BY ID
// ====================================

router.get("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const produk =
      await prisma.produk_layanan.findUnique({

        where: {
          id,
        },

        include: {

          layanan: {
            select: {
              judul: true,
            },
          },

          produk_layanan_tools: {

            orderBy: {
              id: "asc",
            },

            include: {

              produk_layanan_gambar: {

                orderBy: {
                  id: "asc",
                },

                select: {
                  id: true,
                  gambar: true,
                },

              },

            },

          },

        },

      });

    if (!produk) {

      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });

    }

    const result = {

      ...produk,

      nama_layanan:
        produk.layanan?.judul || null,

      tools:
        produk.produk_layanan_tools.map(
          (tool) => ({

            id: tool.id,

            nama_tools:
              tool.nama_tools,

            lokasi:
              tool.lokasi,

            gambar:
              tool.produk_layanan_gambar,

          })
        ),

    };

    res.json(result);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message:
        "Gagal mengambil detail produk layanan.",
    });

  }

});

// ====================================
// CREATE PRODUK LAYANAN
// ====================================

router.post(
  "/",
  upload.any(),
  async (req, res) => {

    try {

      const {
        nama_produk,
        slug,
        deskripsi,
        layanan_id,
        dibuat_oleh,
        userId,
        namaUser,
      } = req.body;

      const tools =
        JSON.parse(req.body.tools || "[]");

      const files = req.files || [];

      const produk =
        await prisma.produk_layanan.create({

          data: {

            nama_produk,
            slug,
            deskripsi,
            layanan_id: Number(layanan_id),
            dibuat_oleh,

            produk_layanan_tools: {

              create: tools.map(
                (tool, index) => {

                  const gambarTools =
                    files.filter(
                      (file) =>
                        file.fieldname ===
                        `gambar_${index}`
                    );

                  return {

                    nama_tools:
                      tool.nama,

                    lokasi:
                      tool.lokasi,

                    produk_layanan_gambar: {

                      create:
                        gambarTools.map(
                          (gambar) => ({
                            gambar:
                              gambar.filename,
                          })
                        ),

                    },

                  };

                }
              ),

            },

          },

        });

      await logActivity({

        userId,
        namaUser,
        action: "Create",
        module: "Produk Layanan",
        description:
          `${namaUser} menambahkan produk layanan "${nama_produk}"`,

      });

      res.json({

        success: true,

        produkId:
          produk.id,

        message:
          "Produk layanan berhasil ditambahkan.",

      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          "Gagal menambahkan produk layanan.",

      });

    }

  }
);

// ====================================
// UPDATE PRODUK LAYANAN
// ====================================

router.put(
  "/:id",
  upload.any(),
  async (req, res) => {

    try {

      const id = Number(req.params.id);

      const {
        nama_produk,
        slug,
        deskripsi,
        layanan_id,
        userId,
        namaUser,
      } = req.body;

      const tools =
        JSON.parse(req.body.tools || "[]");

      const files = req.files || [];

      // ====================================
      // CEK DATA LAMA
      // ====================================

      const old =
        await prisma.produk_layanan.findUnique({

          where: {
            id,
          },

          include: {

            produk_layanan_tools: {

              include: {

                produk_layanan_gambar: {

                  select: {
                    gambar: true,
                  },

                },

              },

            },

          },

        });

      if (!old) {

        return res.status(404).json({

          success: false,

          message:
            "Produk layanan tidak ditemukan.",

        });

      }

      // ====================================
      // HAPUS FILE GAMBAR LAMA
      // ====================================

      for (
        const tool
        of old.produk_layanan_tools
      ) {

        for (
          const gambar
          of tool.produk_layanan_gambar
        ) {

          const filePath = path.join(
            process.cwd(),
            "uploads",
            "produk-layanan",
            gambar.gambar
          );

          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }

        }

      }

      // ====================================
      // UPDATE DATABASE
      // ====================================

      await prisma.$transaction(
        async (tx) => {

          await tx.produk_layanan.update({

            where: {
              id,
            },

            data: {

              nama_produk,
              slug,
              deskripsi,
              layanan_id:
                Number(layanan_id),

              produk_layanan_tools: {

                deleteMany: {},

                create: tools.map(
                  (tool, index) => {

                    const gambarTools =
                      files.filter(
                        (file) =>
                          file.fieldname ===
                          `gambar_${index}`
                      );

                    return {

                      nama_tools:
                        tool.nama,

                      lokasi:
                        tool.lokasi,

                      produk_layanan_gambar: {

                        create:
                          gambarTools.map(
                            (gambar) => ({
                              gambar:
                                gambar.filename,
                            })
                          ),

                      },

                    };

                  }
                ),

              },

            },

          });

        }
      );

      await logActivity({

        userId,
        namaUser,
        action: "Edit",
        module: "Produk Layanan",
        description:
          `${namaUser} mengubah produk layanan "${nama_produk}"`,

      });

      res.json({

        success: true,

        message:
          "Produk layanan berhasil diperbarui.",

      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message:
          "Gagal memperbarui produk layanan.",

      });

    }

  }
);

// ====================================
// DELETE PRODUK LAYANAN
// ====================================

router.delete("/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const {
      userId,
      namaUser,
    } = req.body;

    // ====================================
    // CARI PRODUK + GAMBAR
    // ====================================

    const produk =
      await prisma.produk_layanan.findUnique({

        where: {
          id,
        },

        include: {

          produk_layanan_tools: {

            include: {

              produk_layanan_gambar: {

                select: {
                  gambar: true,
                },

              },

            },

          },

        },

      });

    if (!produk) {

      return res.status(404).json({

        success: false,

        message:
          "Produk layanan tidak ditemukan.",

      });

    }

    // ====================================
    // HAPUS FILE GAMBAR
    // ====================================

    for (
      const tool
      of produk.produk_layanan_tools
    ) {

      for (
        const gambar
        of tool.produk_layanan_gambar
      ) {

        const filePath = path.join(
          process.cwd(),
          "uploads",
          "produk-layanan",
          gambar.gambar
        );

        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }

      }

    }

    // ====================================
    // HAPUS DATABASE
    // Cascade:
    // produk_layanan
    // -> tools
    // -> gambar
    // ====================================

    await prisma.produk_layanan.delete({

      where: {
        id,
      },

    });

    // ====================================
    // ACTIVITY LOG
    // ====================================

    await logActivity({

      userId,
      namaUser,
      action: "Delete",
      module: "Produk Layanan",
      description:
        `${namaUser} menghapus produk layanan "${produk.nama_produk}"`,

    });

    res.json({

      success: true,

      message:
        "Produk layanan berhasil dihapus.",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Gagal menghapus produk layanan.",

    });

  }

});

export default router;