import React, { useEffect } from 'react';
import Header from './components/Header';
import Benefits from './components/Benefits';
import WhatYouLearn from './components/WhatYouLearn';
import CitySize from './components/CitySize';
import Testimonials from './components/Testimonials';
import Bonuses from './components/Bonuses';
import Pricing from './components/Pricing';
import Teacher from './components/Teacher';
import Menu from './components/Menu';
import PricingRepeat from './components/PricingRepeat';
import MobileScarcitySection from './components/MobileScarcitySection';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';

function App() {
  useEffect(() => {
    const ctaButtons = document.querySelectorAll('a.bg-green-500, button.bg-green-500');

    ctaButtons.forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector('#oferta1');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // cleanup (boa prática)
    return () => {
      ctaButtons.forEach(btn => {
        btn.removeEventListener('click', () => {});
      });
    };
  }, []);

  return (
    <div className="font-['Poppins',sans-serif] overflow-x-hidden">
      <Header />
      <Benefits />
      <WhatYouLearn />
      <CitySize />
      <Testimonials />
      <Bonuses />
      <Pricing />
      <Teacher />
      <Menu />
      <PricingRepeat />
      <MobileScarcitySection />
      <Guarantee />
      <FAQ />
    </div>
  );
}

export default App;