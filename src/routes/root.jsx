import { createBrowserRouter } from 'react-router-dom';
import App from '../App.jsx';
import Home from '../components/Home/Home.jsx';
import PokemonDetail from '../components/PokemonDetail/PokemonDetail.jsx';
import Legal from '../components/Legal/Legal.jsx';
import NotFound from '../components/NotFound/NotFound.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'pokemon/:id',
        element: <PokemonDetail />,
      },
      {
        path: 'legal',
        element: <Legal />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;