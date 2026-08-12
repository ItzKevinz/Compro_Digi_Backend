import prisma from "../config/prisma.js";


export const getActivities = async (req, res) => {
  try {

const rows = await prisma.aktivitas.findMany({
  where: {
    action: {
      not: "View Page",
    },
  },

  select: {
    id: true,
    nama_user: true,
    action: true,
    module: true,
    description: true,
    created_at: true,
  },

  orderBy: {
    created_at: "desc",
  },
});

    res.json({
      success: true,
      data: rows,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Gagal mengambil aktivitas",
    });

  }
};