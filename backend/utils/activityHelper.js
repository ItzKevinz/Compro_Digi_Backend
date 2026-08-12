import prisma from "../config/prisma.js";


export const getPlatform = (userAgent = "") => {

  if (userAgent.includes("Edg")) {
    return "Microsoft Edge";
  }

  if (
    userAgent.includes("OPR") ||
    userAgent.includes("Opera")
  ) {
    return "Opera";
  }

  if (userAgent.includes("Firefox")) {
    return "Mozilla Firefox";
  }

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


    await prisma.aktivitas.create({
      data: {
        user_id: userId,
        nama_user: namaUser,
        action,
        module,
        platform,
        description,
      },
    });


    const totalActivity = await prisma.aktivitas.count();


    if (totalActivity > 100) {

      const jumlahYangDihapus = totalActivity - 100;

      const oldActivities =
        await prisma.aktivitas.findMany({
          orderBy: {
            created_at: "asc",
          },
          take: jumlahYangDihapus,
          select: {
            id: true,
          },
        });

      if (oldActivities.length > 0) {

        await prisma.aktivitas.deleteMany({
          where: {
            id: {
              in: oldActivities.map(
                (activity) => activity.id
              ),
            },
          },
        });

      }

    }

  } catch (err) {

    console.error(
      "Activity Log Error:",
      err
    );

  }

};