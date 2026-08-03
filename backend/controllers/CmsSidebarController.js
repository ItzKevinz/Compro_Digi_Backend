import db from "../config/db.js";

/* ===========================
   GET ALL SIDEBAR
=========================== */

export const getSidebarMenus = async (req, res) => {
  try {

    const [rows] = await db.query(`
      SELECT *
      FROM cms_sidebar
      ORDER BY menu_group, urutan
    `);

    res.json(rows);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });

  }
};

/* ===========================
   GET SIDEBAR BY ID
=========================== */

export const getSidebarMenuById = async (req, res) => {

  try {

    const [rows] = await db.query(
      `
      SELECT *
      FROM cms_sidebar
      WHERE id=?
      `,
      [req.params.id]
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
      message:err.message
    });

  }

};

/* ===========================
   CREATE
=========================== */

export const createSidebarMenu = async(req,res)=>{

  try{

    const{
      nama,
      page_key,
      menu_group,
      urutan,
      status
    }=req.body;

    await db.query(
      `
      INSERT INTO cms_sidebar
      (
        nama,
        page_key,
        menu_group,
        urutan,
        status
      )
      VALUES(?,?,?,?,?)
      `,
      [
        nama,
        page_key,
        menu_group,
        urutan,
        status
      ]
    );

    res.status(201).json({
      message:"Menu berhasil ditambahkan."
    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:err.message
    });

  }

};

/* ===========================
   UPDATE
=========================== */

export const updateSidebarMenu=async(req,res)=>{

  try{

    const{id}=req.params;

    const{
      nama,
      page_key,
      menu_group,
      urutan,
      status
    }=req.body;

    await db.query(
      `
      UPDATE cms_sidebar
      SET
        nama=?,
        page_key=?,
        menu_group=?,
        urutan=?,
        status=?
      WHERE id=?
      `,
      [
        nama,
        page_key,
        menu_group,
        urutan,
        status,
        id
      ]
    );

    res.json({
      message:"Berhasil diperbarui."
    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:err.message
    });

  }

};

/* ===========================
   DELETE
=========================== */

export const deleteSidebarMenu=async(req,res)=>{

  try{

    await db.query(
      "DELETE FROM cms_sidebar WHERE id=?",
      [req.params.id]
    );

    res.json({
      message:"Berhasil dihapus."
    });

  }catch(err){

    console.log(err);

    res.status(500).json({
      message:err.message
    });

  }

};