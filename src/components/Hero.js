import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const handleGetStarted = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Protect Your Future with Confidence</h1>
        <p>Comprehensive insurance solutions tailored to your needs</p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={handleGetStarted}>
            Get Started
          </button>
          <button className="btn-secondary">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
