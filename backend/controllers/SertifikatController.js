import prisma from "../config/prisma.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "uploads/sertifikat";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + path.extname(file.originalname)
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp/;

  const ext = allowed.test(
    path.extname(file.originalname).toLowerCase()
  );

  const mime = allowed.test(file.mimetype);

  if (ext && mime) {
    cb(null, true);
  } else {
    cb(new Error("File harus berupa gambar"));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// ====================================
// GET ALL
// ====================================

export const getSertifikat = async (req, res) => {
  try {
    const rows = await prisma.sertifikat.findMany({
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// GET BY ID
// ====================================

export const getSertifikatById = async (req, res) => {
  try {
    const data = await prisma.sertifikat.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// CREATE
// ====================================

export const createSertifikat = async (req, res) => {
  try {
    const gambar = req.file
      ? `/uploads/sertifikat/${req.file.filename}`
      : "";

    await prisma.sertifikat.create({
      data: {
        nama: req.body.nama,
        gambar,
        created_by: "Admin",
      },
    });

    res.json({
      message: "Berhasil ditambahkan",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// UPDATE
// ====================================

export const updateSertifikat = async (req, res) => {
  try {
    const old = await prisma.sertifikat.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!old) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    let gambar = old.gambar;

    if (req.file) {
      gambar = `/uploads/sertifikat/${req.file.filename}`;
    }

    await prisma.sertifikat.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        nama: req.body.nama,
        gambar,
      },
    });

    res.json({
      message: "Berhasil diupdate",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// DELETE
// ====================================

export const deleteSertifikat = async (req, res) => {
  try {
    await prisma.sertifikat.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "Berhasil dihapus",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};