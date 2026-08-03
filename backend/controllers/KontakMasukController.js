import db from "../config/db.js";

export const getKontakMasuk = async (req, res) => {

    try {

        const [rows] = await db.query(
            `SELECT *
             FROM contact_messages
             ORDER BY created_at DESC`
        );

        res.json(rows);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

export const getKontakMasukById = async (req, res) => {

    try {

        const [rows] = await db.query(
            `SELECT *
             FROM contact_messages
             WHERE id=?`,
            [req.params.id]
        );

        res.json(rows[0]);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

export const deleteKontakMasuk = async (req, res) => {

    try {

        await db.query(
            `DELETE FROM contact_messages
             WHERE id=?`,
            [req.params.id]
        );

        res.json({
            message: "Pesan berhasil dihapus."
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};