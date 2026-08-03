import db from "../config/db.js";

// ============================
// GET ALL
// ============================
export const getFooter = async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM footer ORDER BY id DESC"
        );

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

// ============================
// CREATE
// ============================
export const createFooter = async (req, res) => {

    try {

        const { nama, isi } = req.body;

        let gambar = null;

        if (req.file) {

            gambar = req.file.filename;

        }

        await db.query(

            `
            INSERT INTO footer
            (nama, isi, gambar)
            VALUES (?, ?, ?)
            `,

            [nama, isi, gambar]

        );

        res.json({

            message: "Footer berhasil ditambahkan"

        });

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

// ============================
// UPDATE
// ============================
export const updateFooter = async (req, res) => {

    try {

        const { id } = req.params;

        const { nama, isi } = req.body;

        if (req.file) {

            await db.query(

                `
                UPDATE footer
                SET
                nama=?,
                isi=?,
                gambar=?
                WHERE id=?
                `,

                [

                    nama,

                    isi,

                    req.file.filename,

                    id

                ]

            );

        } else {

            await db.query(

                `
                UPDATE footer
                SET
                nama=?,
                isi=?
                WHERE id=?
                `,

                [

                    nama,

                    isi,

                    id

                ]

            );

        }

        res.json({

            message: "Footer berhasil diupdate"

        });

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

// ============================
// DELETE
// ============================
export const deleteFooter = async (req, res) => {

    try {

        await db.query(

            "DELETE FROM footer WHERE id=?",

            [req.params.id]

        );

        res.json({

            message: "Footer berhasil dihapus"

        });

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};