import prisma from "../config/prisma.js";
import fs from "fs";
import path from "path";

// ====================================
// GET USERS
// ====================================

export const getUsers = async (req, res) => {
  try {
    const rows = await prisma.users.findMany({
      select: {
        id: true,
        username: true,
        nama: true,
        email: true,
        phone: true,
        photo: true,
        role: true,
      },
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

// ====================================
// CREATE USER
// ====================================

export const createUser = async (req, res) => {
  try {
    const {
      username,
      password,
      nama,
      email,
      phone,
      role,
    } = req.body;

    const photo = req.file ? req.file.filename : null;

    await prisma.users.create({
      data: {
        username,
        password,
        nama,
        email,
        phone,
        photo,
        role,
      },
    });

    res.status(201).json({
      message: "User berhasil ditambahkan",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

// ====================================
// UPDATE USER
// ====================================

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      username,
      nama,
      email,
      phone,
      password,
      role,
    } = req.body;

    const oldUser = await prisma.users.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!oldUser) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    let photo = oldUser.photo;

    if (req.file) {
      if (oldUser.photo) {
        const oldPath = path.join(
          "uploads",
          "users",
          oldUser.photo
        );

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      photo = req.file.filename;
    }

    const newPassword =
      password && password.trim() !== ""
        ? password
        : oldUser.password;

    await prisma.users.update({
      where: {
        id: Number(id),
      },
      data: {
        username,
        nama,
        email,
        phone,
        password: newPassword,
        role,
        photo,
      },
    });

    res.json({
      success: true,
      message: "User berhasil diperbarui",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// DELETE USER
// ====================================

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.users.findUnique({
      where: {
        id: Number(id),
      },
      select: {
        photo: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan",
      });
    }

    if (user.photo) {
      const photoPath = path.join(
        "uploads",
        "users",
        user.photo
      );

      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await prisma.users.delete({
      where: {
        id: Number(id),
      },
    });

    res.json({
      message: "User berhasil dihapus",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};