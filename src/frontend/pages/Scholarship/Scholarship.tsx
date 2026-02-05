import React from 'react';
import './scholarship.css';

const academicRows = [
  { grade: '95% & Above (Aggregate)', scholarship: '60% OFF' },
  { grade: '90% - 94.9%', scholarship: '40% OFF' },
  { grade: '85% - 89.9%', scholarship: '20% OFF' },
  { grade: '80% - 84.9%', scholarship: '10% OFF' },
  { grade: 'Below 80% (Merit Review)', scholarship: 'Support Scholarship' },
];

const achievementRows = [
  { title: 'International Achievers', scholarship: 'Up to 100% OFF' },
  { title: 'Top National Rankers (JEE/NEET)', scholarship: 'Up to 90% OFF' },
  { title: 'National Olympiad (Stage 2)', scholarship: '75% OFF' },
  { title: 'State Level Merit / NTSE Stage 1', scholarship: '25% - 50% OFF' },
  { title: 'School Topper (Class 10/12)', scholarship: '15% OFF' },
];

const terms = [
  "Scholarships are applicable on the Tuition Fee component only. Admission fees, study material costs, and taxes are payable in full.",
  "Scholarships cannot be combined. If a student qualifies for multiple categories (e.g., SCAT score + Board Marks), only the highest percentage will be applied.",
  "Original documents (Mark sheets, Rank cards, Certificates) must be presented physically for verification at the center to avail merit-based scholarships.",
  "Management reserves the right to modify scholarship brackets without prior notice.",
];

const Scholarship: React.FC = () => {
  return (
    <div className="scholarship-page">
      <section className="scholarship-hero">
        <div className="hero-inner">
          <h1>S-CUBUS Scholarships</h1>
          <p>
            Rewarding Academic Merit & Competitive Excellence. We believe financial
            constraints shouldn't hinder true potential.
          </p>
        </div>
      </section>

      <main className="scholarship-content">
        <section className="policy-card">
          <div className="policy-icon">
            <span className="material-symbols-outlined">info</span>
          </div>
          <div>
            <h3>Important Scholarship Policy</h3>
            <p>
              A student can avail any <strong>ONE</strong> scholarship category, whichever is higher.
              We ensure you receive the maximum benefit applicable to your merit.
            </p>
          </div>
        </section>

        <section className="sat-card-wrap">
          {/* Left avatar/illustration (overlapping) */}
          <div className="sat-card__image">
            <img src="/mode/scholrship.png" alt="Scholarship Illustration" />
          </div>

          {/* Main SCAT card */}
          <div className="sat-card">
            <div className="sat-copy">
              <div className="pill">MOST POPULAR</div>
              <h2>S-CUBUS Admission Test (SCAT)</h2>
              <p>
                Our premier admission test allows students from Class 8th to 12th (+ 12 Pass)
                to prove their mettle. It is the most direct way to earn a massive fee waiver
                based on raw potential.
              </p>

              <div className="stat-grid">
                <div>
                  <p className="label">Eligibility</p>
                  <p className="value">Class 8th - 12th & 12 Pass</p>
                </div>
              </div>

              <button className="btn sat-btn">
                Register for SCAT
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>

            <div className="sat-highlight">
              <div className="badge">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <p className="highlight-label">Scholarships</p>
              <h3>Up to 100%</h3>
              <p className="subtext">OFF on Tuition Fee</p>
              <div className="divider" />
              <p className="footnote">*Performance based. Terms & conditions apply.</p>
            </div>
          </div>
        </section>

        <section className="tables-grid">
          <div className="table-card">
            <div className="table-header">
              <div className="table-icon">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <h3>Academic Performance</h3>
            </div>

            <div className="table">
              <div className="table-row table-head">
                <span>Board Score / Grade</span>
                <span>Scholarship</span>
              </div>

              {academicRows.map((row) => (
                <div className="table-row" key={row.grade}>
                  <span>{row.grade}</span>
                  <span className="bold">{row.scholarship}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="table-card">
            <div className="table-header">
              <div className="table-icon orange">
                <span className="material-symbols-outlined">trophy</span>
              </div>
              <h3>Competitive Achievements</h3>
            </div>

            <div className="table">
              <div className="table-row table-head">
                <span>Achievement Category</span>
                <span>Scholarship</span>
              </div>

              {achievementRows.map((row) => (
                <div className="table-row" key={row.title}>
                  <span>{row.title}</span>
                  <span className="bold">{row.scholarship}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="terms-card">
          <div className="terms-head">
            <span className="material-symbols-outlined">gavel</span>
            <h4>Terms & Conditions</h4>
          </div>
          <ul>
            {terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </section>

        <section className="cta-section">
          <div>
            <h2>Ready to start your journey?</h2>
            <p>Don't let finances hold you back. Take the first step towards your dream college today.</p>
          </div>

          <div className="cta-actions">
            <button className="btn primary">Register for Admission Test</button>
            <button className="btn alt">
              <span className="material-symbols-outlined">call</span>
              <div>
                <p>Contact for</p>
                <strong>Verification</strong>
              </div>
            </button>
          </div>
        </section>
      </main>

      <footer className="scholarship-footer">
        <p>© 2023 S-CUBUS Education. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Scholarship;
