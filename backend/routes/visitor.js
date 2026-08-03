import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.post("/api/visitor", async (req, res) => {

    try{

        const {
            page,
            browser,
            os,
            device
        } = req.body;

        const ip =
            req.headers["x-forwarded-for"] ||
            req.socket.remoteAddress;

        await db.query(

            `INSERT INTO visitors
            (ip_address,page,browser,os,device)
            VALUES (?,?,?,?,?)`,

            [
                ip,
                page,
                browser,
                os,
                device
            ]

        );

        res.json({
            success:true
        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({
            success:false
        });

    }

});

export default router;