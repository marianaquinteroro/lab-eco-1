import { useState } from "react";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");

  const getCharacter = async () => {
    const res = await fetch(
      `https://rickandmortyapi.com/api/character/?name=${search}`,
    );
    const data = await res.json();
    setCharacters(data.results);
    console.log(data.results);
  };

  const resetSearch = async () => {
    setSearch("");

  };
  return (
    <>
      <h1>Lab Eco 1</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          getCharacter();
        }}
      >
        <div>
          <label htmlFor="character">Search for characters</label>
          <input
            type="text"
            id="character"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button type="submit">Get Characters</button>
        <button onClick={resetSearch}>Reset Search</button>

        {characters ? (
          characters.map((character) => (
            <div key={character.id}>
              <img src={character.image} alt={character.name} />
              <h2>{character.name}</h2>
              <p>{character.status}</p>
            </div>
          ))
        ) : (
          <p>No characters Yet</p>
        )}
      </form>
    </>
  );
}

export default App;