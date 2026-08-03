import db from "../config/db.js";

export const getPlatform = (userAgent = "") => {
  if (userAgent.includes("Edg")) return "Microsoft Edge";
  if (userAgent.includes("OPR") || userAgent.includes("Opera")) return "Opera";
  if (userAgent.includes("Firefox")) return "Mozilla Firefox";

  if (
    userAgent.includes("Chrome") &&
    !userAgent.includes("Edg") &&
    !userAgent.includes("OPR")
  ) {
    return "Google Chrome";
  }

  if (
    userAgent.includes("Safari") &&
    !userAgent.includes("Chrome")
  ) {
    return "Safari";
  }

  return "Lainnya";
};

export const logActivity = async ({
  userId,
  namaUser,
  action,
  module,
  platform,
  description,
}) => {
  try {
    await db.query(
      `
      INSERT INTO aktivitas
      (user_id, nama_user, action, module, platform, description)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        userId,
        namaUser,
        action,
        module,
        platform,
        description,
      ]
    );
  } catch (err) {
    console.error("Activity Log Error:", err);
  }
};