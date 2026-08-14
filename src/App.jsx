import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UserCard from './components/UserCard';
import { useState } from 'react';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`app-container ${darkMode ? 'dark' : ''}`}>
      <Navbar />
      
      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>
      
      <h1>My Awesome Static App</h1>
      
      <UserCard />
      
      <Footer />
    </div>
  );
}

export default App;
