import React from 'react';
import './hero.css';

const HERO_IMAGE = '/mode/home_page.png';
const Hero: React.FC = () => {
  return (
    <section
      className="hero-section"
      style={{ '--hero-image': `url(${HERO_IMAGE})` } as React.CSSProperties}
    >
      <div className="hero-container">
        <div className="hero-layout">
          <div className="hero-copy">
            <div>
              <img className="hero-logo" src="/logo/logo.png" alt="S-Cubus logo" />
              <h1 className="hero-headline">S-CUBUS</h1>
              <p className="hero-subtitle">समर्पण · सुनिश्चित · सफलता</p>
              <p className="hero-description">
                Empowering students with the right guidance to crack JEE, NEET, and Olympiads. Your
                journey to excellence starts here.
              </p>
            </div>
            <div className="hero-actions">
              <div className="hero-badges">
                <span className="hero-badge">
                  <span className="hero-badge-icon" aria-hidden="true">
                    ✔
                  </span>
                  <strong>Expert Faculty</strong>
                </span>
                <span className="hero-badge">
                  <span className="hero-badge-icon" aria-hidden="true">
                    ✔
                  </span>
                  <strong>Proven Results</strong>
                </span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-media" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
