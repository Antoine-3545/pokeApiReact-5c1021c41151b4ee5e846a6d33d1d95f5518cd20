import { Link } from 'react-router-dom'
import "./Footer.scss"

function Footer() {
  return (
    <footer>
      <Link to="/">Accueil</Link> | <Link to="/legal">Mentions légales</Link>
    </footer>
  )
}

export default Footer