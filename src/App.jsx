import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Clients from './pages/Clients';
import Contact from './pages/Contact';
import Services from './pages/Services';
function App() {
  return (
    <>
      <Navbar />
      <div className="mt-16">
        <section id="home" className="scroll-mt-16">
          <Home />
        </section>
        <section id="about" className="scroll-mt-16">
          <About />
        </section>
        <section id="services" className="scroll-mt-16">
          <Services />
        </section>
        <section id="clients" className="scroll-mt-16">
          <Clients />
        </section>
        <section id="contact" className="scroll-mt-16 mb-4">
          <Contact />
        </section>
      </div>
      <Footer />
    </>
  );
}

export default App;
