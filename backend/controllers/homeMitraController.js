import db from "../config/db.js";
import fs from "fs";
import path from "path";

// =========================
// GET
// =========================

export const getMitra = async (req, res) => {

    try {

        const [rows] = await db.query(
            "SELECT * FROM home_mitra ORDER BY id DESC"
        );

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

// =========================
// CREATE
// =========================

export const createMitra = async (req, res) => {

    try {

        const { nama_mitra } = req.body;

        const logo = req.file
            ? req.file.filename
            : null;

        await db.query(

            `INSERT INTO home_mitra
            (nama_mitra,logo,created_by)

            VALUES (?,?,?)`,

            [

                nama_mitra,

                logo,

                "Admin"

            ]

        );

        res.json({

            message:"Berhasil tambah mitra"

        });

    } catch(err){

        console.log(err);

        res.status(500).json({

            message:err.message

        });

    }

};

// =========================
// UPDATE
// =========================

export const updateMitra = async(req,res)=>{

    try{

        const{id}=req.params;

        const{nama_mitra}=req.body;

        const[[old]]=await db.query(

            "SELECT * FROM home_mitra WHERE id=?",

            [id]

        );

        let logo=old.logo;

        if(req.file){

            if(old.logo){

                const filePath=path.join(

                    "uploads",

                    "mitra",

                    old.logo

                );

                if(fs.existsSync(filePath)){

                    fs.unlinkSync(filePath);

                }

            }

            logo=req.file.filename;

        }

        await db.query(

            `UPDATE home_mitra

            SET

            nama_mitra=?,

            logo=?

            WHERE id=?`,

            [

                nama_mitra,

                logo,

                id

            ]

        );

        res.json({

            message:"Berhasil update"

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:err.message

        });

    }

};

// =========================
// DELETE
// =========================

export const deleteMitra=async(req,res)=>{

    try{

        const{id}=req.params;

        const[[old]]=await db.query(

            "SELECT * FROM home_mitra WHERE id=?",

            [id]

        );

        if(old.logo){

            const filePath=path.join(

                "uploads",

                "mitra",

                old.logo

            );

            if(fs.existsSync(filePath)){

                fs.unlinkSync(filePath);

            }

        }

        await db.query(

            "DELETE FROM home_mitra WHERE id=?",

            [id]

        );

        res.json({

            message:"Berhasil hapus"

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:err.message

        });

    }

};