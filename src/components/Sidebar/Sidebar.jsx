import { useState } from 'react';
import pokeball from '/pokeball.png';
import './Sidebar.scss';

function Sidebar({ pokedex }) {
  const [isOpen, setIsOpen] = useState(false);

  return isOpen ? (
    <div className="lmj-cart">
      <button className="lmj-cart-toggle-button" onClick={() => setIsOpen(false)}>
        X
      </button>
      <h2>
        <p>Pokédex</p>
      </h2>
      {pokedex.length === 0 ? (
        <div>Votre Pokédex est vide</div>
      ) : (
        <ul>
          {pokedex.map((pokemon, index) => (
            <li key={index}>{pokemon.name}</li>
          ))}
        </ul>
      )}
    </div>
  ) : (
    <div className="lmj-cart-closed">
      <button className="lmj-cart-toggle-button" onClick={() => setIsOpen(true)}>
        <img src={pokeball} alt="" />
        <p>Pokédex</p>({pokedex.length})
      </button>
    </div>
  )
  
  
}

export default Sidebar
