import React from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ProductShowcase from './components/ProductShowcase';
import ProductSlider from './components/ProductSlider';
import Testimonials from './components/Testimonials';
import Model3DCarousel from './components/Model3DCarousel';
import Benefits from './components/Benefits';
import Trust from './components/Trust';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ paddingBottom: '0' }}>
      <Hero />
      <ProductSlider />
      <HowItWorks />
      <Model3DCarousel />
      <Benefits />
      <ProductShowcase />
      <Testimonials />
      <Trust />
      <Footer />
    </div>
  );
}

export default App;
