import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <header>
      <nav class="crumbs">
        <ol>
          <li>
            <Link to={`/`}>Home</Link>
          </li>
          <li>
            <Link to={`about`}>About</Link>
          </li>
          <li>
            <Link to={`article`}>Articles</Link>
          </li>
        </ol>
      </nav>
    </header>
  );
}