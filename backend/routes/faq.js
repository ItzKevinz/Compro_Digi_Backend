import express from "express";
import db from "../config/db.js";

const router = express.Router();


// ===========================
// GET ALL FAQ
// ===========================

router.get("/", async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM faq ORDER BY id DESC"
        );

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

});


// ===========================
// GET DETAIL FAQ
// ===========================

router.get("/:id", async (req, res) => {

    try {

        const [rows] = await db.query(

            "SELECT * FROM faq WHERE id=?",

            [req.params.id]

        );

        res.json(rows[0]);

    } catch (err) {

        res.status(500).json(err);

    }

});


// ===========================
// TAMBAH FAQ
// ===========================

router.post("/", async (req, res) => {

    try {

        const {

            pertanyaan,

            jawaban

        } = req.body;

        await db.query(

            `INSERT INTO faq
            (pertanyaan,jawaban)
            VALUES (?,?)`,

            [

                pertanyaan,

                jawaban

            ]

        );

        res.json({

            message:"FAQ berhasil ditambahkan"

        });

    } catch (err) {

        res.status(500).json(err);

    }

});


// ===========================
// EDIT FAQ
// ===========================

router.put("/:id", async (req, res) => {

    try {

        const {

            pertanyaan,

            jawaban

        } = req.body;

        await db.query(

            `UPDATE faq
             SET
             pertanyaan=?,
             jawaban=?
             WHERE id=?`,

            [

                pertanyaan,

                jawaban,

                req.params.id

            ]

        );

        res.json({

            message:"FAQ berhasil diupdate"

        });

    } catch (err) {

        res.status(500).json(err);

    }

});


// ===========================
// DELETE FAQ
// ===========================

router.delete("/:id", async (req, res) => {

    try {

        await db.query(

            "DELETE FROM faq WHERE id=?",

            [

                req.params.id

            ]

        );

        res.json({

            message:"FAQ berhasil dihapus"

        });

    } catch (err) {

        res.status(500).json(err);

    }

});


export default router;