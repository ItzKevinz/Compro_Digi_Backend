import express from "express";
import multer from "multer";
import path from "path";

import {
    getSettings,
    createSetting,
    getSidebarLogo,
    updateSetting
} from "../controllers/SettingController.js";

const router = express.Router();

const storage = multer.diskStorage({

    destination: function(req,file,cb){

        cb(null,"uploads/settings");

    },

    filename: function(req,file,cb){

        const ext = path.extname(file.originalname);

        cb(

            null,

            Date.now()+ext

        );

    }

});

const upload = multer({

    storage

});

router.get(
    "/sidebar-logo",
    getSidebarLogo
);

router.get(

    "/",

    getSettings

);

router.post(

    "/",

    upload.single("gambar"),

    createSetting

);

router.put(
    "/:id",
    upload.single("gambar"),
    updateSetting
);

export default router;
