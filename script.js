const searchbar = document.getElementById("search");
const BADGES_STATIC = {
    Plante: "#59f263",
    Feu: "#f7ad62",
    Poison: "#e484ff",
    Vol: "#7cffde",
    Eau: "#7a9dff",
    Insecte: "#ff6b97"
};
let pokemons;

function createPokemonCard(pokemon) {
    const pokeArticle = document.createElement("article");
    const pokeImage = document.createElement("img");
    const pokeName = document.createElement("h2");
    const pokeTypes = document.createElement("ul");

    pokeArticle.className = "poke-card";
    pokeImage.src = pokemon.image;
    pokeImage.alt = pokemon.name;
    pokeName.textContent = pokemon.name;
    pokeTypes.classList.add("poke-types");

    pokemon.types.forEach((type) => {
        const item = document.createElement("li");
        item.textContent = type;
        item.classList.add("poke-badge");
        if (BADGES_STATIC[type])
            item.style.background = BADGES_STATIC[type];
        pokeTypes.append(item);
    });

    pokeArticle.append(pokeImage, pokeName, pokeTypes);
    return pokeArticle;
}

function renderPokemons(list) {
    const pokemonList = document.querySelector(".poke-list");
    const pokemonCount = document.querySelector("#poke-count");

    pokemonList.innerHTML = "";
    pokemonCount.textContent = `${list.length} ${list.length <= 1 ? "pokémon trouvé" : "pokémons trouvés"}`;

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

searchbar.addEventListener("input", (e) => {
    e.preventDefault();
    if (searchbar.value === "") {
        renderPokemons(pokemons);
        return;
    }
    const searchedPokemons = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(searchbar.value.toLowerCase()));
    renderPokemons(searchedPokemons);
});