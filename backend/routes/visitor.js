import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// CREATE VISITOR
// ====================================

router.post("/api/visitor", async (req, res) => {

  try {

    const {
      page,
      browser,
      os,
      device,
    } = req.body;

    const ip =
      req.headers["x-forwarded-for"] ||
      req.socket.remoteAddress;

    await prisma.visitors.create({

      data: {

        ip_address: ip,
        page,
        browser,
        os,
        device,

      },

    });

    res.json({
      success: true,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
    });

  }

});

export default router;