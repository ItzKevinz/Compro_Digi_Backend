import express from "express";

import {

    getHomeKontak,

    createHomeKontak,

    updateHomeKontak,

    deleteHomeKontak

} from "../controllers/homeKontakController.js";

const router = express.Router();

// =======================
// GET
// =======================

router.get(

    "/",

    getHomeKontak

);

// =======================
// POST
// =======================

router.post(

    "/",

    createHomeKontak

);

// =======================
// PUT
// =======================

router.put(

    "/:id",

    updateHomeKontak

);

// =======================
// DELETE
// =======================

router.delete(

    "/:id",

    deleteHomeKontak

);

export default router;