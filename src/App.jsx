import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import MissionVision from './components/MissionVision';
import CharitySection from './components/CharitySection';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <HeroSection />
        <MissionVision />
        <CharitySection />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
