import express from "express";

import {
  getSidebarMenus,
  getSidebarMenuById,
  createSidebarMenu,
  updateSidebarMenu,
  deleteSidebarMenu
} from "../controllers/CmsSidebarController.js";

const router = express.Router();

router.get("/", getSidebarMenus);

router.get("/:id", getSidebarMenuById);

router.post("/", createSidebarMenu);

router.put("/:id", updateSidebarMenu);

router.delete("/:id", deleteSidebarMenu);

export default router;