import express from "express";

import {
    getHomeProduk,
    updateHomeProduk
} from "../controllers/HomeProdukController.js";

const router = express.Router();

router.get(
    "/",
    getHomeProduk
);

router.put(
    "/",
    updateHomeProduk
);

export default router;