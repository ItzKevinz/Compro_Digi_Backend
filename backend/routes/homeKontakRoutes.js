import express from "express";

import {

    getHomeKontak,

    createHomeKontak,

    updateHomeKontak,

    deleteHomeKontak

} from "../controllers/homeKontakController.js";

const router = express.Router();





router.get(

    "/",

    getHomeKontak

);





router.post(

    "/",

    createHomeKontak

);





router.put(

    "/:id",

    updateHomeKontak

);





router.delete(

    "/:id",

    deleteHomeKontak

);

export default router;