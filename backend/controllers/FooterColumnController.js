import db from "../config/db.js";

/*
==========================================
GET ALL
==========================================
*/

export const getFooterColumns = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT *
            FROM footer_columns
            ORDER BY id DESC
        `);

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Gagal mengambil data."
        });

    }

};

/*
==========================================
GET BY ID
==========================================
*/

export const getFooterColumnById = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await db.query(

            `
            SELECT *
            FROM footer_columns
            WHERE id=?
            `,

            [id]

        );

        if(rows.length===0){

            return res.status(404).json({

                message:"Data tidak ditemukan."

            });

        }

        res.json(rows[0]);

    } catch(err){

        console.log(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

};

/*
==========================================
CREATE
==========================================
*/

export const createFooterColumn = async (req,res)=>{

    try{

        const {

            nama,
            footer_column

        } = req.body;

        await db.query(

            `
            INSERT INTO footer_columns
            (nama, footer_column)
            VALUES (?,?)
            `,

            [

                nama,
                footer_column

            ]

        );

        res.json({

            message:"Footer Column berhasil ditambahkan."

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

};

/*
==========================================
UPDATE
==========================================
*/

export const updateFooterColumn = async(req,res)=>{

    try{

        const {id}=req.params;

        const {

            nama,
            footer_column

        }=req.body;

        await db.query(

            `
            UPDATE footer_columns

            SET

            nama=?,
            footer_column=?

            WHERE id=?

            `,

            [

                nama,
                footer_column,
                id

            ]

        );

        res.json({

            message:"Footer Column berhasil diupdate."

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

};

/*
==========================================
DELETE
==========================================
*/

export const deleteFooterColumn = async(req,res)=>{

    try{

        const {id}=req.params;

        await db.query(

            `
            DELETE FROM footer_columns
            WHERE id=?
            `,

            [id]

        );

        res.json({

            message:"Footer Column berhasil dihapus."

        });

    }catch(err){

        console.log(err);

        res.status(500).json({

            message:"Server Error"

        });

    }

};