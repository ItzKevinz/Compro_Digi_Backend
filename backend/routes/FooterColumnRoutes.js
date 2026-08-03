import express from "express";

import {

    getFooterColumns,
    getFooterColumnById,
    createFooterColumn,
    updateFooterColumn,
    deleteFooterColumn

} from "../controllers/FooterColumnController.js";

const router = express.Router();

router.get("/", getFooterColumns);

router.get("/:id", getFooterColumnById);

router.post("/", createFooterColumn);

router.put("/:id", updateFooterColumn);

router.delete("/:id", deleteFooterColumn);

export default router;