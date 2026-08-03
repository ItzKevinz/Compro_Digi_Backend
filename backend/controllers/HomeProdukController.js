import db from "../config/db.js";

export const getHomeProduk = async(req,res)=>{

    try{

        const[rows]=await db.query(

            "SELECT * FROM home_produk WHERE id=1"

        );

        res.json(rows[0]);

    }

    catch(err){

        res.status(500).json(err);

    }

};

export const updateHomeProduk = async(req,res)=>{

    try{

        const{

            slogan,

            deskripsi

        }=req.body;

        await db.query(

            `UPDATE home_produk

            SET

            slogan=?,

            deskripsi=?

            WHERE id=1`,

            [

                slogan,

                deskripsi

            ]

        );

        res.json({

            success:true

        });

    }

    catch(err){

        res.status(500).json(err);

    }

};