import express from "express";
import { getActivities } from "../controllers/activityController.js";
import { logActivity, getPlatform } from "../utils/activityHelper.js";

const router = express.Router();
export const viewPage = async (req, res) => {

    const { userId, namaUser, module } = req.body;

    const platform = getPlatform(req.headers["user-agent"]);

    await logActivity({

        userId,

        namaUser,

        action: "View Page",

        module,

        platform,

        description: `${namaUser} membuka halaman ${module}`

    });

    res.json({
        success: true
    });

};


router.get("/", getActivities);
router.post("/view", viewPage);

export default router;