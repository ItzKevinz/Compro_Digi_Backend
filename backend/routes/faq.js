import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const rows = await prisma.faq.findMany({
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});


router.get("/:id", async (req, res) => {
  try {
    const row = await prisma.faq.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!row) {
      return res.status(404).json({
        message: "FAQ tidak ditemukan",
      });
    }

    res.json(row);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});


router.post("/", async (req, res) => {
  try {
    const {
      pertanyaan,
      jawaban,
      pertanyaan_en,
      jawaban_en,
    } = req.body;

    await prisma.faq.create({
      data: {
        pertanyaan,
        jawaban,
        pertanyaan_en,
        jawaban_en,
      },
    });

    res.json({
      message: "FAQ berhasil ditambahkan",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const {
      pertanyaan,
      jawaban,
      pertanyaan_en,
      jawaban_en,
    } = req.body;

    await prisma.faq.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        pertanyaan,
        jawaban,
        pertanyaan_en,
        jawaban_en,
      },
    });

    res.json({
      message: "FAQ berhasil diupdate",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await prisma.faq.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "FAQ berhasil dihapus",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

export default router;