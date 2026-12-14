let pokemons;

function createPokemonCard(pokemon) {
    const article = document.createElement("article");
    const image = document.createElement("img");
    const title = document.createElement("h2");
    const types = document.createElement("ul");

    article.className = "poke-card";
    image.src = pokemon.image;
    image.alt = pokemon.name;
    title.textContent = pokemon.name;

    pokemon.types.forEach((type) => {
        const item = document.createElement("li");
        item.textContent = type;
        types.append(item);
    });

    article.append(image, title, types);
    return article;
}

function renderPokemons(list) {
    const pokemonList = document.querySelector(".poke-list");
    const pokemonCount = document.querySelector("#poke-count");

    pokemonList.innerHTML = "";
    pokemonCount.textContent = `${list.length} pokémons`;

    list.forEach(pokemon => {
        const card = createPokemonCard(pokemon);
        pokemonList.append(card);
    })
}

fetch("data/pokemons.json")
    .then(response => response.json())
    .then(payload => {
        if (Array.isArray(payload)) {
            pokemons = payload;
            renderPokemons(pokemons);
        }
    })
    .catch((error) => {
        throw new Error(error);
    });