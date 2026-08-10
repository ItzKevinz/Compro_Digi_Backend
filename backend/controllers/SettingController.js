import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";
import { logActivity } from "../utils/activityHelper.js";

// ===========================
// GET SETTINGS
// ===========================

export const getSettings = async (req, res) => {
  try {
    const rows = await prisma.settings.findMany({
      orderBy: {
        id: "asc",
      },
    });

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json(err);
  }
};

// ===========================
// CREATE SETTING
// ===========================

export const createSetting = async (req, res) => {
  try {
    const { userId, namaUser, nama_setting } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Gambar wajib diupload.",
      });
    }

    const isi_setting = req.file.filename;

    await prisma.settings.create({
      data: {
        nama_setting,
        isi_setting,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Create",
      module: "Pengaturan Lainnya",
      description: `Menambahkan "${nama_setting}"`,
    });

    res.status(201).json({
      message: "Setting berhasil ditambahkan.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json(err);
  }
};

// ===========================
// GET SIDEBAR LOGO
// ===========================

export const getSidebarLogo = async (req, res) => {
  try {
    const row = await prisma.settings.findFirst({
      where: {
        nama_setting: "Logo Sidebar",
      },
      select: {
        isi_setting: true,
      },
    });

    if (!row) {
      return res.status(404).json({
        message: "Logo Sidebar tidak ditemukan",
      });
    }

    res.json(row);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// ===========================
// UPDATE SETTING
// ===========================

export const updateSetting = async (req, res) => {
  try {
    const { id } = req.params;

    const { userId, namaUser, nama_setting } = req.body;

    const row = await prisma.settings.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!row) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    let isi_setting = row.isi_setting;

    if (req.file) {
      const oldPath = path.join(
        "uploads",
        "settings",
        row.isi_setting
      );

      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }

      isi_setting = req.file.filename;
    }

    await prisma.settings.update({
      where: {
        id: Number(id),
      },
      data: {
        nama_setting,
        isi_setting,
      },
    });

    await logActivity({
      userId,
      namaUser,
      action: "Edit",
      module: "Pengaturan Lainnya",
      description: `Mengubah "${nama_setting}"`,
    });

    res.json({
      message: "Berhasil diupdate.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json(err);
  }
};

// ===========================
// DELETE SETTING
// ===========================

export const deleteSetting = async (req, res) => {
  try {
    const { id } = req.params;

    const row = await prisma.settings.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!row) {
      return res.status(404).json({
        message: "Data tidak ditemukan.",
      });
    }

    if (row.isi_setting) {
      const oldPath = path.join(
        "uploads",
        "settings",
        row.isi_setting
      );

      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    await prisma.settings.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({
      message: "Berhasil dihapus.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json(err);
  }
};