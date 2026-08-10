import prisma from "../config/prisma.js";

// ====================================
// GET ALL MENUS
// ====================================

export const getMenus = async (req, res) => {
  try {
    const menus = await prisma.menus.findMany({
      include: {
        user: {
          select: {
            nama: true,
          },
        },
        submenus: {
          orderBy: {
            id: "asc",
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    });

const result = menus.map((menu) => ({
  id: menu.id,
  nama_menu: menu.nama_menu,
  url: menu.url,
  status: menu.status,
  created_by: menu.created_by,
  created_at: menu.created_at,
  updated_at: menu.updated_at,

  dibuat_oleh: menu.user?.nama || null,

  submenu: menu.submenus,
}));

    res.json(result);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// GET MENU BY ID
// ====================================

export const getMenuById = async (req, res) => {
  try {
    const menu = await prisma.menus.findUnique({
      where: {
        id: Number(req.params.id),
      },
      include: {
        user: {
          select: {
            nama: true,
          },
        },
        submenus: {
          orderBy: {
            id: "asc",
          },
        },
      },
    });

    if (!menu) {
      return res.status(404).json({
        message: "Menu tidak ditemukan.",
      });
    }

    res.json({
      ...menu,
      dibuat_oleh: menu.user?.nama || null,
      submenu: menu.submenus,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// CREATE MENU
// ====================================

export const createMenu = async (req, res) => {
  try {
    const {
      nama_menu,
      url,
      status,
      submenu = [],
      created_by,
    } = req.body;

    await prisma.$transaction(async (tx) => {
      const menu = await tx.menus.create({
        data: {
          nama_menu,
          url,
          status,
          created_by: Number(created_by),
        },
      });

      if (submenu.length > 0) {
        await tx.submenus.createMany({
          data: submenu.map((item) => ({
            menu_id: menu.id,
            nama_submenu: item.nama_submenu,
            url: item.url,
            status: item.status,
          })),
        });
      }
    });

    res.status(201).json({
      message: "Menu berhasil ditambahkan.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// ====================================
// DELETE MENU
// ====================================

export const deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.$transaction(async (tx) => {
      await tx.submenus.deleteMany({
        where: {
          menu_id: Number(id),
        },
      });

      await tx.menus.delete({
        where: {
          id: Number(id),
        },
      });
    });

    res.json({
      success: true,
      message: "Menu berhasil dihapus.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus menu.",
    });
  }
};

// ====================================
// UPDATE MENU
// ====================================

export const updateMenu = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama_menu,
      url,
      status,
      submenu = [],
    } = req.body;

    await prisma.$transaction(async (tx) => {
      await tx.menus.update({
        where: {
          id: Number(id),
        },
        data: {
          nama_menu,
          url,
          status,
        },
      });

      await tx.submenus.deleteMany({
        where: {
          menu_id: Number(id),
        },
      });

      if (submenu.length > 0) {
        await tx.submenus.createMany({
          data: submenu.map((item) => ({
            menu_id: Number(id),
            nama_submenu: item.nama_submenu,
            url: item.url,
            status: item.status,
          })),
        });
      }
    });

    res.json({
      success: true,
      message: "Menu berhasil diperbarui.",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};