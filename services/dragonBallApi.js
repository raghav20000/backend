// const API_URL = "https://api.jsongpt.com/json"

// const fetchCharacter = async (name) => {
//     const response = await fetch(
//         `${API_URL}?prompt=Generate information about ${name} &character_name &origin &species &abilities &affiliations`
//     )

//     if (!response.ok) {
//         throw new Error(
//             `API request failed with status ${response.status}`
//         )
//     }

//     return response.json()
// }

// const getCharacterByName = async (name) => {
//     const character = await fetchCharacter(name)

//     return {
//         character_name: character.character_name,
//         origin: character.origin,
//         species: character.species,
//         abilities: character.abilities,
//         affiliations: character.affiliations
//     }
// }

// const getCharacterList = async () => {
//     const characters = [
//         "Goku",
//         "Vegeta",
//         "Gohan",
//         "Piccolo",
//         "Frieza"
//     ]

//     return Promise.all(
//         characters.map(name =>
//             getCharacterByName(name)
//         )
//     )
// }

// module.exports = {
//     getCharacterByName,
//     getCharacterList
// }

const API_URL = "https://dragonball-api.com/api";

const fetchFromApi = async (path) => {
    const response = await fetch(`${API_URL}${path}`);

    if (!response.ok) {
        throw new Error(
            `Dragon Ball API request failed with status ${response.status}`
        );
    }

    return response.json();
};

const mapCharacter = (character) => ({
    character_name: character.name,
    origin: "Unknown",
    species: character.race,
    abilities: character.ki,
    affiliations: character.affiliation,
    image: character.image
});

const getCharacterByName = async (name) => {
    const data = await fetchFromApi("/characters?limit=58");

    const character = data.items.find(
        item => item.name.toLowerCase() === name.toLowerCase()
    );

    if (!character) {
        throw new Error("Character not found");
    }

    return mapCharacter(character);
};

const getCharacterList = async () => {
    const data = await fetchFromApi("/characters?limit=10");

    return data.items.map(mapCharacter);
};

module.exports = {
    getCharacterByName,
    getCharacterList
};