import db from "../config/db.js";

/* ===========================
   GET ALL SOCIAL MEDIA
=========================== */

export const getSocialMedia = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT
                sm.*,
                u.nama AS dibuat_oleh
            FROM social_media sm
            LEFT JOIN users u
            ON sm.created_by = u.id
            ORDER BY sm.order_number ASC
        `);

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

/* ===========================
   GET SOCIAL MEDIA BY ID
=========================== */

export const getSocialMediaById = async (req, res) => {

    try {

        const [rows] = await db.query(

            `
            SELECT
                sm.*,
                u.nama AS dibuat_oleh
            FROM social_media sm
            LEFT JOIN users u
            ON sm.created_by = u.id
            WHERE sm.id = ?
            `,

            [req.params.id]

        );

        if (rows.length === 0) {

            return res.status(404).json({

                message: "Data tidak ditemukan."

            });

        }

        res.json(rows[0]);

    } catch (err) {

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

};

/* ===========================
   CREATE SOCIAL MEDIA
=========================== */

export const createSocialMedia = async (req, res) => {

    try {

        const {

            nama,
            url,
            order_number,
            created_by

        } = req.body;

        if (!req.file) {

            return res.status(400).json({

                message: "Logo wajib diupload."

            });

        }

        const icon = req.file.filename;

        await db.query(

            `
            INSERT INTO social_media
            (
                nama,
                url,
                icon,
                order_number,
                created_by
            )
            VALUES
            (
                ?, ?, ?, ?, ?
            )
            `,

            [

                nama,
                url,
                icon,
                order_number,
                created_by

            ]

        );

        res.status(201).json({

            success: true,

            message: "Sosial Media berhasil ditambahkan."

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ===========================
   UPDATE SOCIAL MEDIA
=========================== */

export const updateSocialMedia = async (req, res) => {

    try {

        const { nama, url, order_number } = req.body;

        const id = req.params.id;

        let query = `
            UPDATE social_media
            SET
                nama = ?,
                url = ?,
                order_number = ?
        `;

        let values = [
            nama,
            url,
            order_number
        ];

        if (req.file) {

            query += `, icon = ?`;

            values.push(req.file.filename);

        }

        query += ` WHERE id = ?`;

        values.push(id);

        await db.query(query, values);

        res.json({
            success: true,
            message: "Sosial Media berhasil diupdate."
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

/* ===========================
   DELETE SOCIAL MEDIA
=========================== */

export const deleteSocialMedia = async (req, res) => {

    try {

        const id = req.params.id;

        const [rows] = await db.query(

            "SELECT * FROM social_media WHERE id = ?",

            [id]

        );

        if (rows.length === 0) {

            return res.status(404).json({

                message: "Data tidak ditemukan."

            });

        }

        await db.query(

            "DELETE FROM social_media WHERE id = ?",

            [id]

        );

        res.json({

            success: true,

            message: "Sosial Media berhasil dihapus."

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};