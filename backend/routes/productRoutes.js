import express from "express";
import multer from "multer";
import path from "path";

import {

    getProducts,

    getProductById,

    createProduct,

    updateProduct,

    deleteProduct

} from "../controllers/ProductController.js";

const router = express.Router();

const storage = multer.diskStorage({

    destination:(req,file,cb)=>{

        cb(

            null,

            "uploads/products"

        );

    },

    filename:(req,file,cb)=>{

        cb(

            null,

            Date.now() +

            path.extname(file.originalname)

        );

    }

});

const upload = multer({

    storage,

    fileFilter:(req,file,cb)=>{

        const allow =

            /jpg|jpeg|png|webp/;

        const ext =

            allow.test(

                path.extname(

                    file.originalname

                ).toLowerCase()

            );

        const mime =

            allow.test(

                file.mimetype

            );

        if(ext && mime){

            return cb(null,true);

        }

        cb(

            new Error(

                "File harus berupa gambar"

            )

        );

    }

});

router.get(

    "/",

    getProducts

);

router.get(

    "/:id",

    getProductById

);

router.post(

    "/",

    upload.single("gambar"),

    createProduct

);

router.put(

    "/:id",

    upload.single("gambar"),

    updateProduct

);

router.delete(

    "/:id",

    deleteProduct

);

export default router;