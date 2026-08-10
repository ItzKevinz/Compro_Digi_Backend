import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

// ====================================
// GET PROFILE
// ====================================

router.get("/api/profile/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const user = await prisma.users.findUnique({

      where: {
        id,
      },

      select: {
        id: true,
        nama: true,
        username: true,
        email: true,
        phone: true,
        role: true,
        photo: true,
      },

    });

    if (!user) {

      return res.status(404).json({
        message: "User tidak ditemukan",
      });

    }

    res.json(user);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

});

// ====================================
// UPDATE PROFILE
// ====================================

router.put("/api/profile/:id", async (req, res) => {

  try {

    const id = Number(req.params.id);

    const {
      nama,
      email,
      phone,
      password,
    } = req.body;

    const user =
      await prisma.users.findUnique({

        where: {
          id,
        },

      });

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User tidak ditemukan",
      });

    }

    await prisma.users.update({

      where: {
        id,
      },

      data: {

        nama,
        email,
        phone,
        password,

      },

    });

    res.json({

      success: true,

      message:
        "Profil berhasil diperbarui",

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message: err.message,

    });

  }

});

export default router;