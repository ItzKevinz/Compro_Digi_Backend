import db from "../config/db.js";

/* ===========================
   GET ALL MENU
=========================== */

export const getMenus = async (req, res) => {

    try {

        const [menus] = await db.query(`
SELECT
    m.*,
    u.nama AS dibuat_oleh
FROM menus m
LEFT JOIN users u
ON m.created_by = u.id
ORDER BY m.id ASC
        `);

        for (const menu of menus) {

            const [submenus] = await db.query(
                `
                SELECT *
                FROM submenus
                WHERE menu_id = ?
                ORDER BY id ASC
                `,
                [menu.id]
            );

            menu.submenu = submenus;

        }

        res.json(menus);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

/* ===========================
   GET MENU BY ID
=========================== */

export const getMenuById = async (req, res) => {

    try {

        const [menu] = await db.query(
            `
SELECT
    m.*,
    u.nama AS dibuat_oleh
FROM menus m
LEFT JOIN users u
ON m.created_by = u.id
WHERE m.id = ?
            `,
            [req.params.id]
        );

        if (menu.length === 0) {

            return res.status(404).json({
                message: "Menu tidak ditemukan."
            });

        }

        const [submenu] = await db.query(
            `
            SELECT *
            FROM submenus
            WHERE menu_id = ?
            `,
            [req.params.id]
        );

        menu[0].submenu = submenu;

        res.json(menu[0]);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

/* ===========================
   CREATE MENU
=========================== */

export const createMenu = async (req, res) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

const {
    nama_menu,
    url,
    status,
    submenu = [],
    created_by
} = req.body;

        // =====================
        // INSERT MENU
        // =====================

        const [menuResult] = await connection.query(

            `
INSERT INTO menus
(
    nama_menu,
    url,
    status,
    created_by
)
VALUES
(
    ?, ?, ?, ?
)
            `,

[
    nama_menu,
    url,
    status,
    created_by
]

        );

        const menuId = menuResult.insertId;

        // =====================
        // INSERT SUB MENU
        // =====================

        for (const item of submenu) {

            await connection.query(

                `
                INSERT INTO submenus
                (
                    menu_id,
                    nama_submenu,
                    url,
                    status
                )
                VALUES
                (
                    ?, ?, ?, ?
                )
                `,

                [

                    menuId,
                    item.nama_submenu,
                    item.url,
                    item.status

                ]

            );

        }

        await connection.commit();

        res.status(201).json({

            message: "Menu berhasil ditambahkan."

        });

    } catch (err) {

        await connection.rollback();

        console.log(err);

        res.status(500).json({

            message: err.message

        });

    } finally {

        connection.release();

    }

};
export const deleteMenu = async (req, res) => {
    const connection = await db.getConnection();

    try{

        await connection.beginTransaction();

        const { id } = req.params;

        await connection.query(

            "DELETE FROM submenus WHERE menu_id=?",

            [id]

        );

        await connection.query(

            "DELETE FROM menus WHERE id=?",

            [id]

        );

        await connection.commit();

        res.json({

            success:true,

            message:"Menu berhasil dihapus."

        });

    }catch(err){

        await connection.rollback();

        console.log(err);

        res.status(500).json({

            success:false,

            message:"Gagal menghapus menu."

        });

    }finally{

        connection.release();

    }

};

/* ===========================
   UPDATE MENU
=========================== */

export const updateMenu = async (req, res) => {

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const { id } = req.params;

const {

    nama_menu,
    url,
    status,
    submenu = [],
} = req.body;

        // =====================
        // UPDATE MENU
        // =====================

        await connection.query(

            `
            UPDATE menus
            SET
                nama_menu=?,
                url=?,
                status=?
            WHERE id=?
            `,

            [
                nama_menu,
                url,
                status,
                id
            ]

        );

        // =====================
        // HAPUS SUBMENU LAMA
        // =====================

        await connection.query(

            `
            DELETE FROM submenus
            WHERE menu_id=?
            `,

            [id]

        );

        // =====================
        // INSERT SUBMENU BARU
        // =====================

        for (const item of submenu) {

            await connection.query(

                `
                INSERT INTO submenus
                (
                    menu_id,
                    nama_submenu,
                    url,
                    status
                )
                VALUES
                (
                    ?, ?, ?, ?
                )
                `,

                [
                    id,
                    item.nama_submenu,
                    item.url,
                    item.status
                ]

            );

        }

        await connection.commit();

        res.json({

            success: true,
            message: "Menu berhasil diperbarui."

        });

    } catch (err) {

        await connection.rollback();

        console.log(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    } finally {

        connection.release();

    }

};