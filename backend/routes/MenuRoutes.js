import express from "express";

import {
    getMenus,
    getMenuById,
    createMenu,
    updateMenu,
    deleteMenu
} from "../controllers/MenuController.js";

const router = express.Router();

/* ===========================
   MENU
=========================== */

router.get("/", getMenus);

router.get("/:id", getMenuById);

router.post("/", createMenu);

router.delete("/:id", deleteMenu);

router.put("/:id", updateMenu);

export default router;