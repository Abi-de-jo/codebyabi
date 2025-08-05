import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="fade-in">Elevating Brands to Premium Status</h1>
          <p className="fade-in" style={{ animationDelay: '0.2s' }}>
            We craft unforgettable digital experiences for luxury brands and premium services.
          </p>
          <div className="hero-buttons fade-in" style={{ animationDelay: '0.4s' }}>
            <a href="#portfolio" className="btn">View Our Work</a>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
          </div>
        </div>
      </div>
      <div className="hero-image">
        <div className="image-overlay"></div>
      </div>
      <div className="scroll-indicator">
        <span></span> 
      </div>
    </section>
  );
};

export default Hero;