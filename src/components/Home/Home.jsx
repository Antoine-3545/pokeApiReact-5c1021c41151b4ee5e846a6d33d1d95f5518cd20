import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router-dom'
import { CardPokemon } from '../CardPokemon/CardPokemon.jsx'
import Spinner from '../Spinner/Spinner.jsx'

function Home() {
  const { pokedex, setPokedex } = useOutletContext();
  const [dataPokemon, setDataPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(`Le Pokédex possède ${pokedex.length} Pokémons`);
  }, [pokedex]);

  useEffect(() => {
    setLoading(true);
    fetch('https://pokebuildapi.fr/api/v1/pokemon/generation/1')
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data)) {
          setDataPokemon(data);
        } else {
          console.error('Data is not an array:', data);
          setDataPokemon([]);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Erreur lors de la récupération des données:', error);
        setLoading(false);
      });
  }, []);

  const helloList = (dataPokemon || []).map((poke, index) => (
    <CardPokemon data={poke} key={index} pokedex={pokedex} setPokedex={setPokedex} />
  ));

  return (
    <>
      {loading ? <Spinner /> : helloList}
    </>
  );
}

export default Home;