import express from "express";
import multer from "multer";
import path from "path";

import {
  getKegiatan,
  getKegiatanById,
  createKegiatan,
  updateKegiatan,
  deleteKegiatan,
} from "../controllers/KegiatanController.js";

const router = express.Router();

/* ===========================
   MULTER CONFIG
=========================== */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/kegiatan");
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
    cb(new Error("Format gambar tidak didukung."));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

/* ===========================
   ROUTES
=========================== */

router.get("/", getKegiatan);

router.get("/:id", getKegiatanById);

router.post(
  "/",
  upload.single("foto"),
  createKegiatan
);

router.put(
  "/:id",
  upload.single("foto"),
  updateKegiatan
);

router.delete("/:id", deleteKegiatan);

export default router;