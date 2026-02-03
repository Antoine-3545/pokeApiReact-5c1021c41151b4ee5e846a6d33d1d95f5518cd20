import { Outlet, Link } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './components/Sidebar/Sidebar.jsx'
import Footer from './components/Footer/Footer.jsx'
import './css/normalize.css'
import './css/style.css'

export default function App() {
  const [pokedex, setPokedex] = useState([]);

  return (
    <>
      <h1><Link to="/"><img src="/pokemon.png" alt="logo" /></Link></h1>
      <div className="lmj-layout-inner">
        <Sidebar pokedex={pokedex} />
        <main><Outlet context={{pokedex, setPokedex}} /></main>
      </div>
      <Footer />
    </>
  );
}
