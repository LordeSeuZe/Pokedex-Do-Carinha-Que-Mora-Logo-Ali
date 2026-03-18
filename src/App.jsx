import { useState } from 'react';
import CartaPokemon from './carataPok';
import './App.css';

function App() {
  const [nomePokemon, setNomePokemon] = useState('');
  return (
    <div className="container">
      <div className="lado-esquerdo">
        <h1>Buscar Pokémon</h1>
        <input
          type="text"
          placeholder="Digite o nome do Pokémon"
          value={nomePokemon}
          onChange={(e) => setNomePokemon(e.target.value)}
        />
      </div>
      {nomePokemon ? (
        <CartaPokemon nome={nomePokemon} />
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Digite um Pokémon para começar
        </p>
      )}
    </div>
  );
}

export default App;