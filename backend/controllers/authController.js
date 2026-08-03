import db from "../config/db.js";
import { logActivity } from "../utils/activityHelper.js";

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const [rows] = await db.execute(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Username tidak ditemukan",
      });
    }

    const user = rows[0];

    // sementara plain text
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Password salah",
      });
    }

    await logActivity({
  userId: user.id,
  namaUser: user.nama,
  action: "Login",
  module: "Authentication",
  description: `${user.nama} login ke sistem`,
});

    res.json({
      success: true,
      message: "Login berhasil",
      user: {
        id: user.id,
        username: user.username,
        nama: user.nama,
        email: user.email,
        phone: user.phone,
        photo: user.photo,
        role: user.role,
      },
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const logout = async (req, res) => {
  try {

    const { userId, namaUser } = req.body;

    await logActivity({
      userId,
      namaUser,
      action: "Logout",
      module: "Authentication",
      description: `${namaUser} keluar dari sistem`,
    });

    res.json({
      success: true,
      message: "Logout berhasil",
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};