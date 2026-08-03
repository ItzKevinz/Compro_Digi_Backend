import express from "express";
import db from "../config/db.js";

const router = express.Router();

/*
    GET PROFILE
*/

router.get("/api/profile/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(

            `
            SELECT
                id,
                nama,
                username,
                email,
                phone,
                role,
                photo
            FROM users
            WHERE id=?
            `,

            [id]

        );

        res.json(rows[0]);

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            message:err.message

        });

    }

});

/*
    UPDATE PROFILE
*/

router.put("/api/profile", async (req, res) => {

    try {

        const {

            nama,
            email,
            phone,
            password

        } = req.body;

        await db.query(

            `
            UPDATE users
            SET
                nama=?,
                email=?,
                phone=?,
                password=?
            const { id } = req.params;
            `,

            [

                nama,
                email,
                phone,
                password

            ]

        );

        res.json({

            success: true,
            message: "Profil berhasil diperbarui"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            success:false,
            message:err.message

        });

    }

});

export default router;