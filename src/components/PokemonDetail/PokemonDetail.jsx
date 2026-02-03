import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { CardPokemon } from '../CardPokemon/CardPokemon.jsx';
import Spinner from '../Spinner/Spinner.jsx';

function PokemonDetail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://pokebuildapi.fr/api/v1/pokemon/${id}`)
      .then(response => response.json())
      .then(data => {
        setPokemon(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur lors de la récupération du Pokémon:', error);
        setLoading(false);
      });
  }, [id]);

  return (
    <>
      {loading ? <Spinner /> : pokemon ? <CardPokemon data={pokemon} pokedex={[]} setPokedex={() => {}} /> : <p>Pokémon non trouvé</p>}
    </>
  );
}

export default PokemonDetail;