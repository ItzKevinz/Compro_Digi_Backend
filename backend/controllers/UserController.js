import db from "../config/db.js";
import fs from "fs";
import path from "path";


export const getUsers = async (req, res) => {

    try {

        const [rows] = await db.query(`
            SELECT
                id,
                username,
                nama,
                email,
                phone,
                photo,
                role
            FROM users
            ORDER BY id ASC
        `);

        res.json(rows);

    } catch (err) {

        console.log(err);

        res.status(500).json(err);

    }

};

export const createUser = async (req, res) => {

    try {

        const {

            username,
            password,
            nama,
            email,
            phone,
            role

        } = req.body;

        const photo = req.file
            ? req.file.filename
            : null;

        await db.query(

            `INSERT INTO users
            (
                username,
                password,
                nama,
                email,
                phone,
                photo,
                role
            )
            VALUES (?,?,?,?,?,?,?)`,

            [

                username,
                password,
                nama,
                email,
                phone,
                photo,
                role

            ]

        );

        res.status(201).json({

            message:"User berhasil ditambahkan"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json(err);

    }

};

export const updateUser = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            username,
            nama,
            email,
            phone,
            password,
            role
        } = req.body;

        const [rows] = await db.query(
            "SELECT * FROM users WHERE id=?",
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                message: "User tidak ditemukan"
            });

        }

        const oldUser = rows[0];

        let photo = oldUser.photo;

        if (req.file) {

            if (oldUser.photo) {

                const oldPath = path.join(
                    "uploads/users",
                    oldUser.photo
                );

                if (fs.existsSync(oldPath)) {

                    fs.unlinkSync(oldPath);

                }

            }

            photo = req.file.filename;

        }

        const newPassword =
            password && password.trim() !== ""
                ? password
                : oldUser.password;

        await db.query(

            `
            UPDATE users
            SET
                username=?,
                nama=?,
                email=?,
                phone=?,
                password=?,
                role=?,
                photo=?
            WHERE id=?
            `,

            [
                username,
                nama,
                email,
                phone,
                newPassword,
                role,
                photo,
                id
            ]

        );

        res.json({

            success: true,
            message: "User berhasil diperbarui"

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    }

};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT photo FROM users WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "User tidak ditemukan"
      });
    }

    if (rows[0].photo) {
      const photoPath = `uploads/users/${rows[0].photo}`;

      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await db.query(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    res.json({
      message: "User berhasil dihapus"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};