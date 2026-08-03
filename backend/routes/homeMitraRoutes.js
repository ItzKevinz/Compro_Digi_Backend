import express from "express";
import multer from "multer";
import path from "path";

import {
  getMitra,
  createMitra,
  updateMitra,
  deleteMitra,
} from "../controllers/homeMitraController.js";

const router = express.Router();

const storage = multer.diskStorage({

  destination(req, file, cb) {

    cb(null, "uploads/mitra");

  },

  filename(req, file, cb) {

    const ext = path.extname(file.originalname);

    cb(
      null,
      Date.now() + ext
    );

  },

});

const upload = multer({ storage });

router.get("/", getMitra);

router.post(
  "/",
  upload.single("logo"),
  createMitra
);

router.put(
  "/:id",
  upload.single("logo"),
  updateMitra
);

router.delete("/:id", deleteMitra);

export default router;