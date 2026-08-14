import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UserCard from './components/UserCard';
import { useState } from 'react';

// در بالای فایل App.jsx
const products = [
  { id: 1, name: 'Laptop', price: '$999' },
  { id: 2, name: 'Phone', price: '$699' },
  { id: 3, name: 'Headphones', price: '$199' }
];

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <Navbar />
      
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>
      
      <h1>My Awesome Static App</h1>
        <div className="product-list">
          {products.map(p => (
            <div key={p.id} className="product-item">
              <h4>{p.name}</h4>
              <p>{p.price}</p>
            </div>
          ))}
        </div>
      
      <UserCard />
      
      <Footer />
    </div>
  );
}

export default App;
