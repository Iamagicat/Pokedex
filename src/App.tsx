import "./App.css";
function App() {
  const pokemonNames = ["Bulbasaur", "Charmander", "Squirtle", "Pikachu", "Jigglypuff"];
  return (
    <div>
      <h1>Pokedex ^_^</h1>
      <p>Search and explore Pokémon by name, type, and details.</p>
      <input type="text" placeholder="Search for a Pokémon..." />
      <div>
        <ul>
          {pokemonNames.map((pokemonName) => (
            <li key={pokemonName}>{pokemonName}</li>
          ))}
        </ul>
        <button>Load More Pokémon</button>
      </div>
    </div>
  );
}

export default App;
