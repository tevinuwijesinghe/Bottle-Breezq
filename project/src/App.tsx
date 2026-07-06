import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Reservations from './components/Reservations';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Reviews />
      <Reservations />
      <Contact />
      <Footer />
    </div>
  );
}
