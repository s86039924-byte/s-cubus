import React from 'react';
import './about.css';

const values = [
  {
    title: 'Student-first mentorship',
    description:
      'Each learner is paired with a mentor who tracks progress, clarifies doubts, and keeps the student accountable from class 8 through their final board or competitive exam.',
  },
  {
    title: 'Concept clarity + rigorous practice',
    description:
      'Our curriculum blends visual storyboards, real-world applications, and high-frequency problem sets so students never memorize blind recipes.',
  },
  {
    title: 'Holistic support ecosystem',
    description:
      'Mental wellness counselors, peer study pods, and parent connect meetings make sure every student feels seen while they chase ambitious goals.',
  },
];

const milestones = [
  { year: '2009', detail: 'Founded by Dr. Rajesh Sharma & Ms. Anjali Verma on the belief that disciplined coaching can be joyful.' },
  { year: '2015', detail: 'Launched the Hybrid Live Model, blending classroom rigor with online flexibility.' },
  { year: '2020', detail: 'Opened scholarship-driven access programs for underrepresented aspirants across India.' },
  { year: '2024', detail: '1,500+ students qualified for top medical and engineering entrances in the past three years.' },
];

const stats = [
  { value: '22 years', label: 'of mentoring excellence' },
  { value: '10,000+', label: 'students coached' },
  { value: '85%', label: 'repeat/referral rate' },
];

const About: React.FC = () => (
  <div className="about-page">
    <section className="about-hero">
      <div className="about-hero-content">
        <p className="eyebrow">Our Story</p>
        <h1>
          Purpose-built coaching for aspirants who want to *understand* the journey, not just reach the finish line.
        </h1>
        <p>
          S-CUBUS is where deep academic expertise, mentorship warmth, and performance analytics converge. We translate
          wildly ambitious dreams into daily habits, ensuring every student experiences growth, clarity, and momentum.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn primary">Speak to a Mentor</button>
          <button type="button" className="btn ghost">Download Curriculum</button>
        </div>
      </div>
      <div className="about-hero-panel">
        <p>Legacy of trust</p>
        <div className="hero-panel-value">Scholarship-backed impact since 2009</div>
        <p className="hero-note">Campus-based classrooms in Delhi + hybrid live for nationwide access.</p>
      </div>
    </section>

    <section className="values-section">
      <h2>Values that guide every classroom</h2>
      <div className="values-grid">
        {values.map((value) => (
          <article key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </article>
        ))}
      </div>
    </section>

    <section className="milestone-section">
      <h2>Milestones</h2>
      <div className="milestone-list">
        {milestones.map((milestone) => (
          <div className="milestone-card" key={milestone.year}>
            <span className="milestone-year">{milestone.year}</span>
            <p>{milestone.detail}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="stats-section">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card">
          <p className="stat-value">{stat.value}</p>
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </section>
  </div>
);

export default About;
