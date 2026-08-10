import prisma from "../config/prisma.js";

// ====================================
// GET HOME PRODUK
// ====================================

export const getHomeProduk = async (req, res) => {

  try {

    const data = await prisma.home_produk.findUnique({
      where: {
        id: 1,
      },
    });

    res.json(data);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};

// ====================================
// UPDATE HOME PRODUK
// ====================================

export const updateHomeProduk = async (req, res) => {

  try {

    const {
      slogan,
      deskripsi,
    } = req.body;

    await prisma.home_produk.update({

      where: {
        id: 1,
      },

      data: {
        slogan,
        deskripsi,
      },

    });

    res.json({
      success: true,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }

};