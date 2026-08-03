import express from "express";

import {
    getSertifikat,
    getSertifikatById,
    createSertifikat,
    updateSertifikat,
    deleteSertifikat,
    upload,
} from "../controllers/SertifikatController.js";

const router = express.Router();

router.get("/", getSertifikat);

router.get("/:id", getSertifikatById);

router.post(
    "/",
    upload.single("gambar"),
    createSertifikat
);

router.put(
    "/:id",
    upload.single("gambar"),
    updateSertifikat
);

router.delete("/:id", deleteSertifikat);

export default router;