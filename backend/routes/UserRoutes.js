import express from "express";

import multer from "multer";
import path from "path";

import {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/UserController.js";

const router = express.Router();

const storage = multer.diskStorage({

    destination:function(req,file,cb){

        cb(null,"uploads/users");

    },

    filename:function(req,file,cb){

        const ext = path.extname(file.originalname);

        cb(

            null,

            Date.now()+ext

        );

    }

});

const upload = multer({

    storage

});

router.post(

    "/",

    upload.single("photo"),

    createUser

);

router.get(

    "/",

    getUsers

);

router.put(
    "/:id",
    upload.single("photo"),
    updateUser
);

router.delete(
    "/:id",
    deleteUser
);

export default router;