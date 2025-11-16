import './App.css';
import Navbar from './Components/Navbar';
import HeroBanner from './Components/HeroBanner';
import ShoeDealsBanner from './Components/ShoeDealsBanner';
import AboutUs from './Components/AboutUs';
import CartSection from './Components/CartSection';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <HeroBanner/>
      <ShoeDealsBanner/>
      <AboutUs/>
      <CartSection/>
    </div>
  );
}

export default App;
