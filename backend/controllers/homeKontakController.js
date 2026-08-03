import db from "../config/db.js";

// ==========================
// GET
// ==========================

export const getHomeKontak = async (req, res) => {

    try {

        const [rows] = await db.query(

            "SELECT * FROM home_kontak ORDER BY id DESC"

        );

        res.json(rows);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Gagal mengambil data"

        });

    }

};

// ==========================
// CREATE
// ==========================

export const createHomeKontak = async (req, res) => {

    try {

        const {

            nama,

            isi

        } = req.body;

        await db.query(

            `INSERT INTO home_kontak
            (nama, isi, created_by)
            VALUES (?, ?, ?)`,

            [

                nama,

                isi,

                "Admin"

            ]

        );

        res.json({

            message: "Berhasil ditambahkan"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Gagal menambah data"

        });

    }

};

// ==========================
// UPDATE
// ==========================

export const updateHomeKontak = async (req, res) => {

    try {

        const { id } = req.params;

        const {

            nama,

            isi

        } = req.body;

        await db.query(

            `UPDATE home_kontak
            SET
            nama=?,
            isi=?
            WHERE id=?`,

            [

                nama,

                isi,

                id

            ]

        );

        res.json({

            message: "Berhasil diupdate"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Gagal update"

        });

    }

};

// ==========================
// DELETE
// ==========================

export const deleteHomeKontak = async (req, res) => {

    try {

        const { id } = req.params;

        await db.query(

            "DELETE FROM home_kontak WHERE id=?",

            [

                id

            ]

        );

        res.json({

            message: "Berhasil dihapus"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Gagal delete"

        });

    }

};