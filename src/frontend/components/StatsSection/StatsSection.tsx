import React from 'react';
import './stats-section.css';

const StatsSection: React.FC = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">5000+</div>
            <div className="stat-label">Students Mentored</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">150+</div>
            <div className="stat-label">IIT/AIIMS Selections</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Dedication</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;