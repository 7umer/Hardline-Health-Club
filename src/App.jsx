import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Home from './sections/Home';
import About from './sections/About';
import Services from './sections/Services';
import Pricing from './sections/Pricing';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Home />
      <About />
      <Services />
      <Pricing />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;