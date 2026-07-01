import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero" id="home">
      <div className="container hero-content animate-on-scroll">
        <div className="hero-text-box">
          <h1 className="hero-title">Learn Bihar, Live Bihar, Lead Bihar.</h1>
          <p className="hero-subtitle">
            From the soil of Bihar rises the power of knowledge, discipline, and determination.<br/><br/>
            As a BPSC Teacher Teach Bihari's to Bihar Special
          </p>
          <div className="hero-buttons">
            <a href="#about" className="btn">Discover More</a>
          </div>
        </div>
        <div className="hero-image-box">
           <img src="/images/ChatGPT-Image-Apr-14-2026-10_23_57-PM.png" alt="Jaswant Sir" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
