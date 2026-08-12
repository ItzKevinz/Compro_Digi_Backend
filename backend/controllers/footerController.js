import prisma from "../config/prisma.js";


export const getFooter = async (req, res) => {
  try {
    const rows = await prisma.footer.findMany({
      orderBy: {
        id: "desc",
      },
    });

    res.json(rows);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Gagal mengambil data.",
    });
  }
};


export const createFooter = async (req, res) => {
  try {
    const {
      nama,
      isi,
      isi_en,
      footer_column,
    } = req.body;

    let gambar = null;

    if (req.file) {
      gambar = req.file.filename;
    }

    await prisma.footer.create({
      data: {
        nama,
        isi,
        isi_en,
        footer_column,
        gambar,
      },
    });

    res.json({
      message: "Footer berhasil ditambahkan",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


export const updateFooter = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      nama,
      isi,
      isi_en,
      footer_column,
    } = req.body;

    if (req.file) {
      await prisma.footer.update({
        where: {
          id: Number(id),
        },
        data: {
          nama,
          isi,
          isi_en,
          footer_column,
          gambar: req.file.filename,
        },
      });
    } else {
      await prisma.footer.update({
        where: {
          id: Number(id),
        },
        data: {
          nama,
          isi,
          isi_en,
          footer_column,
          
        },
      });
    }

    res.json({
      message: "Footer berhasil diupdate",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


export const deleteFooter = async (req, res) => {
  try {
    await prisma.footer.delete({
      where: {
        id: Number(req.params.id),
      },
    });

    res.json({
      message: "Footer berhasil dihapus",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
};