import express from "express";
import prisma from "../config/prisma.js";

const router = express.Router();

router.get("/api/dashboard", async (req, res) => {
  try {

    // ====================================
    // TOTAL CARD
    // ====================================

    const totalProduk = await prisma.products.count();

    const totalLayanan = await prisma.layanan.count();

    const totalMitra = await prisma.home_mitra.count();

    // ====================================
    // VISITOR HARI INI
    // ====================================

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const loginToday = await prisma.aktivitas.findMany({
      where: {
        action: "Login",
        created_at: {
          gte: today,
          lt: tomorrow,
        },
      },
      distinct: ["user_id"],
    });

    const visitorHariIni = loginToday.length;

    // ====================================
    // WEEKLY VISITOR
    // ====================================

    const startWeek = new Date();
    startWeek.setDate(startWeek.getDate() - 6);
    startWeek.setHours(0, 0, 0, 0);

    const weeklyData = await prisma.aktivitas.findMany({
      where: {
        action: "Login",
        created_at: {
          gte: startWeek,
        },
      },
      select: {
        created_at: true,
        user_id: true,
      },
    });

    const minggu = [
      "Minggu",
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
    ];

    const weeklyMap = {};

    weeklyData.forEach((item) => {

      const day = new Date(item.created_at).getDay();

      if (!weeklyMap[day]) {

        weeklyMap[day] = new Set();

      }

      weeklyMap[day].add(item.user_id);

    });

    const weeklyVisitor = minggu.map((hari, index) => ({
      hari,
      total: weeklyMap[index]
        ? weeklyMap[index].size
        : 0,
    }));

    // ====================================
    // POPULAR PAGES
    // ====================================

    const pageRows = await prisma.aktivitas.groupBy({
      by: ["module"],
      where: {
        action: "View Page",
      },
      _count: {
        module: true,
      },
      orderBy: {
        _count: {
          module: "desc",
        },
      },
      take: 6,
    });

    const maxViews = pageRows.length
      ? Math.max(...pageRows.map((i) => i._count.module))
      : 1;

    const popularPages = pageRows.map((item) => ({
      name: item.module,
      total: item._count.module,
      percent: Math.round(
        (item._count.module / maxViews) * 100
      ),
    }));

    // ====================================
    // POPULAR PLATFORM
    // ====================================

    const platformRows = await prisma.aktivitas.groupBy({
      by: ["platform"],
      where: {
        action: "View Page",
        NOT: {
          platform: null,
        },
      },
      _count: {
        platform: true,
      },
      orderBy: {
        _count: {
          platform: "desc",
        },
      },
      take: 6,
    });

    const maxPlatform = platformRows.length
      ? Math.max(...platformRows.map((i) => i._count.platform))
      : 1;

    const popularBrowser = platformRows.map((item) => ({
      name: item.platform,
      total: item._count.platform,
      percent: Math.round(
        (item._count.platform / maxPlatform) * 100
      ),
    }));

    // ====================================
    // RESPONSE
    // ====================================

    res.json({

      totalProduk,

      totalLayanan,

      totalMitra,

      visitorHariIni,

      weeklyVisitor,

      popularPages,

      popularBrowser,

    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message,
    });

  }
});

export default router;