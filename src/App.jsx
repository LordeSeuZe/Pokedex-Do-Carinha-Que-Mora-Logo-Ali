import { useRef, useState } from 'react';
import CartaPokemon from './carataPok';
import './App.css';


function App() {
  const [nomePokemon, setNomePokemon] = useState('');


  const inputRef = useRef()

  const buscar = () =>{
   const nome = inputRef.current.value
    fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
    .then(res => res.json())
    .then(data => setDados(data));
 }
 

  return (
    <>
    <div className="container">
      <div className="lado-esquerdo">
        <h1>Buscar Pokémon</h1>
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Digite o nome do Pokémon"
          value={nomePokemon}
          onChange={(e) => { 
            if (/^[a-zA-ZÀ-ÿ\s-]*$/.test(e.target.value))setNomePokemon(e.target.value)
          }}
        />
        <button onClick={buscar}>Buscar</button>
      </div>
      {nomePokemon ? (
        <CartaPokemon nome={nomePokemon} />
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Digite um Pokémon para começar
        </p>
      )}
      <h2>Projeto Originalmente da Marcella Hernandes</h2>
    </div>
    
    </>
  );
}

export default App;