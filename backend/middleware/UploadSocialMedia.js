import multer from "multer";
import path from "path";

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads/social-media");

    },

    filename: (req, file, cb) => {

        const ext = path.extname(file.originalname);

        cb(
            null,
            Date.now() + ext
        );

    }

});

const fileFilter = (req, file, cb) => {

    const allowed = /jpg|jpeg|png|webp|svg/i;

    const ext = path.extname(file.originalname);

    if (allowed.test(ext)) {

        cb(null, true);

    } else {

        cb(new Error("Format gambar tidak didukung"));

    }

};

export default multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024

    }

});