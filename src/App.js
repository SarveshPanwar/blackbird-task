import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="Propeller Aero" />
        <p>
         Welcome to Propeller Aero
        </p>
        <a
          className="App-link"
          href="https://www.propelleraero.com/dirtmate/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Dirtmate
        </a>
      </header>
    </div>
  );
}

export default App;
