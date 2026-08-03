import express from "express";
import db from "../config/db.js";
import { logActivity } from "../utils/activityHelper.js";

const router = express.Router();

router.get("/", async (req, res) => {

    try{

        const [rows]=await db.query(`

            SELECT

                h.*,

                pt.code,

                pt.name AS template_name

            FROM halaman h

            JOIN page_templates pt

            ON pt.id=h.template_id

            ORDER BY h.urutan ASC,h.id ASC

        `);

        res.json(rows);

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            message:"Gagal mengambil halaman"

        });

    }

});

router.get("/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(

            `
            SELECT

                h.*,

                pt.code,

                pt.name AS template_name

            FROM halaman h

            JOIN page_templates pt
            ON pt.id = h.template_id

            WHERE h.id = ?

            `,

            [id]

        );

        if (rows.length === 0) {

            return res.status(404).json({

                message: "Halaman tidak ditemukan"

            });

        }

        res.json(rows[0]);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Gagal mengambil detail halaman"

        });

    }

});

router.post("/", async (req, res) => {
  try {
const {
  template_id,
  nama,
  slug,
  menu,
  icon,
  urutan,
  status,
  userId,
  namaUser,
} = req.body;

    console.log(req.body);

    await db.query(
      `
      INSERT INTO halaman
      (
        template_id,
        nama,
        slug,
        menu,
        icon,
        urutan,
        status
      )
      VALUES (?,?,?,?,?,?,?)
      `,
      [
        template_id,
        nama,
        slug,
        menu,
        icon,
        urutan,
        status,
      ]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Create",
  module: "Halaman",
  description: `${namaUser} menambahkan halaman "${nama}"`,
});

    res.json({
      success: true,
      message: "Halaman berhasil dibuat",
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Gagal membuat halaman",
    });

  }
});

router.put("/:id", async (req, res) => {

    try {

        const { id } = req.params;

const {

    template_id,
    nama,
    slug,
    menu,
    icon,
    urutan,
    status,
    userId,
    namaUser,

} = req.body;

        await db.query(

            `
            UPDATE halaman
            SET

                template_id = ?,
                nama = ?,
                slug = ?,
                menu = ?,
                icon = ?,
                urutan = ?,
                status = ?

            WHERE id = ?
            `,

            [

                template_id,
                nama,
                slug,
                menu,
                icon,
                urutan,
                status,
                id

            ]

        );

        await logActivity({
  userId,
  namaUser,
  action: "Edit",
  module: "Halaman",
  description: `${namaUser} mengubah halaman "${nama}"`,
});

        res.json({

            success: true,
            message: "Halaman berhasil diupdate"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            success:false,
            message:"Gagal update halaman"

        });

    }

});

router.put("/status/:id", async (req, res) => {

    try{

        const {id}=req.params;

        const {status}=req.body;

        await db.query(

            `
            UPDATE halaman
            SET status=?
            WHERE id=?
            `,

            [status,id]

        );

        res.json({

            success:true,
            message:"Status berhasil diubah"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            success:false,
            message:"Gagal mengubah status"

        });

    }

});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, namaUser } = req.body;

    const [halaman] = await db.query(
  `
  SELECT nama
  FROM halaman
  WHERE id = ?
  `,
  [id]
);

    await db.query(
      "DELETE FROM halaman WHERE id = ?",
      [id]
    );

    await logActivity({
  userId,
  namaUser,
  action: "Delete",
  module: "Halaman",
  description: `${namaUser} menghapus halaman "${halaman[0].nama}"`,
});

    res.json({
      success: true,
      message: "Halaman berhasil dihapus",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Gagal menghapus halaman",
    });
  }
});

export default router;