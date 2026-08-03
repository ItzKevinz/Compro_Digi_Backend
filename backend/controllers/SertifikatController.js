import db from "../config/db.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "uploads/sertifikat";

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    },
});

const fileFilter = (req, file, cb) => {

    const allowed = /jpeg|jpg|png|webp/;

    const ext = allowed.test(
        path.extname(file.originalname).toLowerCase()
    );

    const mime = allowed.test(file.mimetype);

    if (ext && mime) {

        cb(null, true);

    } else {

        cb(new Error("File harus berupa gambar"));

    }

};

export const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024,

    },

});

export const getSertifikat = async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM sertifikat ORDER BY id DESC"
        );

        res.json(rows);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const getSertifikatById = async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM sertifikat WHERE id=?",
            [req.params.id]
        );

        res.json(rows[0]);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const createSertifikat = async (req, res) => {

    try {

        const gambar = req.file
            ? `/uploads/sertifikat/${req.file.filename}`
            : "";

        await db.query(
            `INSERT INTO sertifikat
            (nama,gambar,created_by)
            VALUES(?,?,?)`,
            [
                req.body.nama,
                gambar,
                "Admin",
            ]
        );

        res.json({
            message: "Berhasil ditambahkan",
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const updateSertifikat = async (req, res) => {

    try {

        const [old] = await db.query(
            "SELECT * FROM sertifikat WHERE id=?",
            [req.params.id]
        );

        let gambar = old[0].gambar;

        if (req.file) {

            gambar =
                "/uploads/sertifikat/" +
                req.file.filename;

        }

        await db.query(
            `UPDATE sertifikat
            SET nama=?,
                gambar=?
            WHERE id=?`,
            [
                req.body.nama,
                gambar,
                req.params.id,
            ]
        );

        res.json({
            message: "Berhasil diupdate",
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};

export const deleteSertifikat = async (req, res) => {

    try {

        await db.query(
            "DELETE FROM sertifikat WHERE id=?",
            [req.params.id]
        );

        res.json({
            message: "Berhasil dihapus",
        });

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

};