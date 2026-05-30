import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NeuralCanvas from './components/NeuralCanvas';

// Pages imports
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Solutions from './pages/Solutions';
import Industries from './pages/Industries';
import Products from './pages/Products';
import CaseStudies from './pages/CaseStudies';
import Careers from './pages/Careers';
import Investors from './pages/Investors';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen flex flex-col justify-between bg-white text-slate-900 selection:bg-enterprise-blue selection:text-white">
        
        {/* Background Subtle Particle Canvas */}
        <NeuralCanvas />

        {/* Global Sticky Header */}
        <Navbar />

        {/* Dynamic Route Switcher Container */}
        <main className="flex-1 w-full relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/products" element={<Products />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/investors" element={<Investors />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
        
      </div>
    </Router>
  );
}
