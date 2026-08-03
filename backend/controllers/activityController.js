import db from "../config/db.js";

export const getActivities = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        id,
        nama_user,
        action,
        module,
        description,
        created_at
      FROM aktivitas  
      ORDER BY created_at DESC
    `);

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