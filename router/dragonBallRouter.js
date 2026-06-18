const express = require("express");
const multer = require("multer");

const {
    addCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter,
} = require("../controller/dragonBallController");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(
            null,
            Date.now() + "-" + file.originalname
        );
    },
});

const upload = multer({
    storage,
});

router.post(
    "/add/character",
    upload.single("image"),
    addCharacter
);

router.get("/test", (req, res) => {
    res.send("Dragon Ball Router Working");
});

router.get(
    "/get/characters",
    getAllCharacters
);

router.get(
    "/get/characters/:id",
    getCharacterById
);

router.put(
    "/update/characters/:id",
    updateCharacter
);

router.delete(
    "/delete/characters/:id",
    deleteCharacter
);

module.exports = router;