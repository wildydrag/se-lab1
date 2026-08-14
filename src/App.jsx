import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UserCard from './components/UserCard';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <h1>My Awesome Static App</h1>
      
      <UserCard />
      
      <Footer />
    </div>
  );
}

export default App;
