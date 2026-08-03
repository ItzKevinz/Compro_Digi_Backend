import express from "express";
import upload from "../middleware/UploadSocialMedia.js";

import {
    getSocialMedia,
    getSocialMediaById,
    createSocialMedia,
    updateSocialMedia,
    deleteSocialMedia
} from "../controllers/SocialMediaController.js";

const router = express.Router();

/* ===========================
   GET ALL
=========================== */

router.get("/", getSocialMedia);

/* ===========================
   GET BY ID
=========================== */

router.get("/:id", getSocialMediaById);

router.post(
    "/",
    upload.single("icon"),
    createSocialMedia
);

router.put(
    "/:id",
    upload.single("icon"),
    updateSocialMedia
);

router.delete(
    "/:id",
    deleteSocialMedia
);

export default router;