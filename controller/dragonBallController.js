const mongoose = require("mongoose");
const DragonBall = require("../models/dragonBall");

const {
    getCharacterByName,
    getCharacterList,
} = require("../services/dragonBallApi");

// exports.addCharacter = async (req, res) => {
//     try {
//         const characterName = req.body.character_name;

//         if (!characterName) {
//             return res.status(400).json({
//                 message: "send character_name",
//             });
//         }

//         const character = await getCharacterByName(characterName);

//         const savedCharacter = await DragonBall.findOneAndUpdate(
//             {
//                 character_name: character.character_name,
//             },
//             {
//                 ...character,
//                 image: req.file?.path || character.image,
//             },
//             {
//                 new: true,
//                 upsert: true,
//                 runValidators: true,
//                 setDefaultsOnInsert: true,
//             }
//         );

//         res.status(201).json({
//             message: "Character added successfully",
//             character: savedCharacter,
//         });
//     } catch (err) {
//         res.status(500).json({
//             message: err.message,
//         });
//     }
// };
exports.addCharacter = async (req, res) => {
    try {
        const characterName = req.body.character_name;

        const character = await getCharacterByName(characterName);

        console.log(character);

        res.status(200).json(character);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: err.message
        });
    }
};

exports.getAllCharacters = async (req, res) => {
    try {
        const savedCharacters = await DragonBall.find();

        const characters =
            savedCharacters.length > 0
                ? savedCharacters
                : await getCharacterList();

        res.status(200).json({
            message:
                savedCharacters.length > 0
                    ? "Saved Characters"
                    : "Live Characters",
            characters,
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.getCharacterById = async (req, res) => {
    try {
        let character = null;

        if (mongoose.Types.ObjectId.isValid(req.params.id)) {
            character = await DragonBall.findById(req.params.id);
        }

        if (!character) {
            character = await getCharacterByName(req.params.id);
        }

        res.status(200).json({
            message: "Character Details",
            character,
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.updateCharacter = async (req, res) => {
    try {
        const character = await DragonBall.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!character) {
            return res.status(404).json({
                message: "Character not found",
            });
        }

        res.status(200).json({
            message: "Character updated successfully",
            character,
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.deleteCharacter = async (req, res) => {
    try {
        const character = await DragonBall.findByIdAndDelete(
            req.params.id
        );

        if (!character) {
            return res.status(404).json({
                message: "Character not found",
            });
        }

        res.status(200).json({
            message: "Character deleted successfully",
        });
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};