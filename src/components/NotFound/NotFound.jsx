import images from '/public/crepes.jpg';

function NotFound() {
  return (
    <div>
      <h1>404 - Page non trouvée</h1>
      <img src={images} alt="Crêpe" style={{ width: '600px', height: '400px' }} />
      <p>La page que vous cherchez n'existe pas.</p>
    </div>
  );
}

export default NotFound;