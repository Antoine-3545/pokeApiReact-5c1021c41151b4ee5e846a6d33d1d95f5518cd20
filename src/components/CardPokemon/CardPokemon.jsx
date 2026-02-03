import './CardPokemon.scss';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import iconAdd from '/public/add.png';

export function CardPokemon({ data, pokedex, setPokedex }) {
  let poke = data;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      data-reverse={isOpen}
      onClick={(e) => {
        setIsOpen(!isOpen);
      }}
    >
      <div
        className="cardInner"
        style={{
          backgroundColor: getColorHexa(poke.apiTypes[0].name),
          borderColor: getColorHexa(poke.apiTypes[0].name),
        }}
        
      >
      <span className="addToPokedex"
        onClick={(e) => {
          e.stopPropagation();
          setPokedex([...pokedex, { id: poke.id, name: poke.name }]);
        }}
      >
        <img src={iconAdd} />
      </span>
        
        
        <figure className="cardFront">
          <picture>
            <img src={poke.image} alt={poke.name} title={poke.name} />
          </picture>
          <figcaption>
            <span className="types">{poke.apiTypes[0].name}</span>
            <h2>{poke.name}</h2>
            <ol>
              <li>Points de vie : {poke.stats.HP}</li>
              <li>Attaque : {poke.stats.attack}</li>
              <li>Défense : {poke.stats.defense}</li>
              <li>Attaque spécial : {poke.stats.special_attack}</li>
              <li>Vitesse : {poke.stats.speed}</li>
            </ol>
          </figcaption>
        </figure>
        <div className="cardBack">
      
          <Link to={`/pokemon/${poke.id}`}>Voir plus</Link>
        </div>
      </div>
    </article>
  );
}

function getColorHexa(nameType) {
  let color;
  switch (nameType) {
    case 'Eau':
      color = '#5CB2DE';
      break;

    case 'Plante':
      color = '#2FA043';
      break;

    case 'Poison':
      color = '#D850C2';
      break;

    case 'Vol':
      color = '#738DDB';
      break;

    case 'Feu':
      color = '#FEA421';
      break;

    case 'Insecte':
      color = '#70B901';
      break;

    case 'Électrik':
      color = '#FFD244';
      break;

    case 'Sol':
      color = '#CD793F';
      break;

    case 'Fée':
      color = 'pink';
      break;

    case 'Combat':
      color = 'darkred';
      break;

    case 'Psy':
      color = '#FD6960';
      break;

    case 'Acier':
      color = '#246A79';
      break;

    case 'Glace':
      color = '#67D1C8';
      break;

    case 'Roche':
      color = '#CBB866';
      break;

    case 'Dragon':
      color = '#1C6ABB';
      break;

    default:
      color = 'grey';
      break;
  }

  return color;
}
