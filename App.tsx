
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import MediaSection from './components/MediaSection';
import Services from './components/Services';
import Consultation from './components/Consultation';
import Testimonials from './components/Testimonials';
import BooksSection from './components/BooksSection';
import FAQ from './components/FAQ';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-[#F0F8FF] text-white overflow-x-hidden font-sans selection:bg-brand-teal selection:text-white">
      <Header />
      <Hero />
      <Stats />
      <MediaSection />
      <Services />
      <Consultation />
      <Testimonials />
      <BooksSection />
      <FAQ />
      <ContactUs />
      <Footer />
    </div>
  );
};

export default App;
