import express from "express";
import multer from "multer";

import {

    getFooter,
    createFooter,
    updateFooter,
    deleteFooter

} from "../controllers/footerController.js";

const router = express.Router();

const storage = multer.diskStorage({

    destination(req, file, cb) {

        cb(null, "uploads/settings");

    },

    filename(req, file, cb) {

        cb(

            null,

            Date.now() + "-" + file.originalname

        );

    }

});

const upload = multer({

    storage

});

router.get("/", getFooter);

router.post("/", upload.single("gambar"), createFooter);

router.put("/:id", upload.single("gambar"), updateFooter);

router.delete("/:id", deleteFooter);

export default router;