import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ==========================
// GET ALL
// ==========================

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

// ==========================
// GET BY ID
// ==========================

router.get("/:id", async (req, res) => {
  try {
    const row = await prisma.faq.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json(row);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// ==========================
// CREATE
// ==========================

router.post("/", async (req, res) => {
  try {
    const { pertanyaan, jawaban } = req.body;

    await prisma.faq.create({
      data: {
        pertanyaan,
        jawaban,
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

// ==========================
// UPDATE
// ==========================

router.put("/:id", async (req, res) => {
  try {
    const { pertanyaan, jawaban } = req.body;

    await prisma.faq.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        pertanyaan,
        jawaban,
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

// ==========================
// DELETE
// ==========================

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