import "./App.css";
function App() {
  const pokemons = [
    { id: 1, name: "Bulbasaur", type: "Grass/Poison" },
    { id: 4, name: "Charmander", type: "Fire" },
    { id: 7, name: "Squirtle", type: "Water" },
  ];
  return (
    <div className = "app">
      <h1>Pokedex ^_^</h1>
      <p>Search and explore Pokémon by name, type, and details.</p>
      <input className = "search-input" type="text" placeholder="Search for a Pokémon..." />
      <div>
        <ul className="pokemon-list">
          {pokemons.map((pokemon) => (
            <li className="pokemon-item" key={pokemon.id}>
              <h2>{pokemon.name}</h2>
              <p>Type: {pokemon.type}</p>
            </li>
          ))}
        </ul>
        <button className="load-more-button">Load More Pokémon</button>
      </div>
    </div>
  );
}

export default App;
