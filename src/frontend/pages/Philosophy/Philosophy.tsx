import React from 'react';
import './philosophy.css';

const founders = [
  {
    name: 'Dr. Rajesh Sharma',
    badge: 'Founder',
    credential: 'B.Tech, IIT Delhi',
    role: 'Chief Academic Strategist',
    title: 'Managing Director',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCw3YMm9LpRQGSsCMGYlk7JnbyWGe-oYqNZD-2RDNfLShCN1TWXbUT6qvMWg8TnYJlS43nZ74PZeOeLoejT7fimgaGbE3VNfl1WY3klIewGp5gKK8wLRcmxcByXpaEvVpyGiLRZuIBa3iACsu9MhihpfU_o7nVIGuz8Rnj7vpa260QRBag6hY8QgiW0kGrbkjQaODtCYKC9y7R6dXyiFn4W4iPqBphgKnw38fRIuT82sZO5W8ullNbsApjtQYNIv1mT6hmV_XYF3vs',
    quote:
      'Education is not just about clearing exams; it is about building character and fostering a lifelong love for learning. At S-CUBUS, we don\'t just teach subjects; we sculpt minds to think, analyze, and innovate.',
    description:
      'With over 22 years of experience in competitive coaching, Dr. Sharma has mentored over 10,000 students securing top ranks in JEE Advanced and NEET. His pedagogical style blends traditional rigor with analytical techniques.',
  },
  {
    name: 'Ms. Anjali Verma',
    badge: 'Co-Founder',
    credential: 'M.Sc Mathematics, Gold Medalist',
    role: 'Head of Curriculum & Student Welfare',
    title: 'Director of Academics',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBa1hQyYIpgoszgUU_xGJNkZyrutK20c-fh2DI0D1YEhPNNGSQY7y_ZEMdYpP9VnwIiVNPFzAme-4ovOAkZrAsxwtq5yqUG5_H6Vw85v9W6UbJZfwVlq5qIyZIPEZQN9nYKypGMilM5fT43LWLkKj2xFVvd80VUEYLccYS-XSt3044qFvyHNLnFb6zT0DsZll_sxzUUWvYHB7ykSokkNTW1lmuqxE4JtqLDiqdFWn5vIfOScAi83AlocK6KG3i9XfnZNDxnNYIHLy0',
    quote:
      'Consistency beats intensity. My goal is to ensure that no student feels left behind. We build systems that support the slow learners just as robustly as we challenge the toppers.',
    description:
      'Ms. Verma brings a compassionate yet disciplined vision to S-CUBUS. A Gold Medalist in Mathematics, she balances rigorous coaching with initiatives like the Student Welfare Cell for psychological support.',
  },
];

const Philosophy: React.FC = () => {
  return (
    <div className="philosophy-page">
      <section className="philosophy-hero">
        <div className="hero-badge">
          <span className="material-icons">groups</span>
          Our Leadership
        </div>
        <h1>
          The Visionaries Behind <span>S-CUBUS</span>
        </h1>
        <p>
          Leadership committed to transforming student lives through dedicated mentorship, rigorous academic excellence, and a passion for building future leaders.
        </p>
        <div className="hero-glow" />
      </section>

      <section className="founder-section">
        {founders.map((founder, index) => (
          <div
            className="founder-card"
            key={founder.name}
            data-reverse={index % 2 === 1}
          >
            <div className="founder-image">
              <img src={founder.image} alt={founder.name} />
              <span className="image-label">{founder.title}</span>
            </div>
            <div className="founder-content">
              <div className="founder-meta">
                <span className="founder-badge">{founder.badge}</span>
                <span className="founder-credential">{founder.credential}</span>
              </div>
              <h2>{founder.name}</h2>
              <p className="founder-role">{founder.role}</p>
              <div className="quote-card">
                <span className="quote-icon">”</span>
                <p>{founder.quote}</p>
                <footer>Message from the Director</footer>
              </div>
              <p className="founder-description">{founder.description}</p>
              <a className="read-more" href="#">
                Read Full Biography <span className="material-icons">arrow_forward</span>
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="cta-section">
        <div>
          <h2>Meet our mentors in person</h2>
          <p>
            Schedule a counseling session with our senior academic advisors to understand how S-CUBUS can shape your future.
          </p>
        </div>
        <div className="cta-actions">
          <button className="btn btn-primary">Book Appointment</button>
          <button className="btn btn-ghost">View Results</button>
        </div>
      </section>

      {/* Footer removed per request */}
    </div>
  );
};

export default Philosophy;
