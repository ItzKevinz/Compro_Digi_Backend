import express from "express";

import {

    getKontakMasuk,

    getKontakMasukById,

    deleteKontakMasuk,

} from "../controllers/KontakMasukController.js";

const router = express.Router();

router.get("/", getKontakMasuk);

router.get("/:id", getKontakMasukById);

router.delete("/:id", deleteKontakMasuk);

export default router;