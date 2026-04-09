import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import reactLogo from './assets/react.svg';
import './App.css';

import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import QuotesPage from './pages/QuotesPage';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
     
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noreferrer">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://reactjs.org" target="_blank" rel="noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Seuss Treasury</h1>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code>
        </p>
      </div>

      
      <nav style={{ margin: '2rem 0', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <NavLink to="/books">Books</NavLink>
        <NavLink to="/quotes">Quotes</NavLink>
      </nav>

    
      <Routes>
        <Route path="/" element={<BooksPage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/quotes" element={<QuotesPage />} />
      </Routes>
    </div>
  );
}

export default App;