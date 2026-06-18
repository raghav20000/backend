const mongoose = require("mongoose")

const dragonBallSchema = new mongoose.Schema({
    character_name: {
        type: String,
        required: true,
        unique: true
    },
    origin: {
        type: String
    },
    species: {
        type: String
    },
    abilities: {
        type: String
    },
    affiliations: {
        type: String
    },
    image: {
        type: String
    }
})

module.exports = mongoose.model("DragonBall", dragonBallSchema)