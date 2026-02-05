import React from "react";
import "./whyUnique.css";

const DIFFERENT_CARDS = [
  {
    title: "Personal Attention",
    desc: "Small batch sizes ensuring every student gets the focus they need to thrive.",
    icon: "person",
  },
  {
    title: "Safe Space",
    desc: "A judgment-free zone where asking  doubts is encouraged, not mocked.",
    icon: "favorite",
  },
  {
    title: "Mentorship Beyond Marks",
    desc: "Guidance on handling pressure, time management, and emotional well-being.",
    icon: "groups",
  },
  {
    title: "Concept Clarity",
    desc: "Focusing on the “why” and “how” behind every formula, not rote memorization.",
    icon: "lightbulb",
  },
  {
    title: "Mental Wellness",
    desc: "Regular sessions dedicated to stress reduction and maintaining a healthy mindset.",
    icon: "spa",
  },
  {
    title: "Parent and Student Councelling ",
    desc: "Transparent communication keeping parents involved as supporters, not stressors.",
    icon: "handshake",
  },
  {
    title: "Custom Pace",
    desc: "Adaptive learning plans that respect individual learning speeds and styles.",
    icon: "speed",
  },
  {
    title: "Future Ready",
    desc: "Building critical thinking skills that serve students well beyond their exams.",
    icon: "rocket_launch",
  },
];

const WhyUnique: React.FC = () => {
  return (
    <div className="wu-page">
      {/* HERO QUOTE */}
      <section
        className="wu-hero"
        style={{ backgroundImage: "url(/images/what_make_unique/unique.png)" }}
      >
        <div className="wu-hero__overlay" />
        <div className="wu-hero__inner">
          
  
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="wu-section">
        <div className="wu-container wu-philosophy">
          <div className="wu-philosophy__image">
            {/* Replace this image path with your actual asset */}
            <img
              src="/images/what_make_unique/mentorship.jpeg"
              alt="Mentorship"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="wu-imageTag">MENTORSHIP</span>
          </div>

          <div className="wu-philosophy__content">
            <div className="wu-eyebrow">
              <span className="wu-eyebrow__line" />
              <span>OUR PHILOSOPHY</span>
            </div>

            <h2 className="wu-title">More Than Just Syllabus Coverage</h2>

            <p className="wu-text">
              At S-CUBUS, we believe that effective teaching isn’t merely about completing chapters or solving equations.
              It’s about deeply understanding the unique fears, aspirations, and hidden potential within every learner.
            </p>

            <div className="wu-quoteBox">
              <span className="wu-quoteBox__bar" />
              <p>“We don’t rush students. We walk with them.”</p>
            </div>

            <p className="wu-text">
              The journey to JEE, NEET, or Olympiads is marathon, not a sprint. We build the stamina of the mind and
              the resilience of the spirit, ensuring that no question goes unanswered and no doubt remains unspoken.
            </p>

            <a className="wu-link" href="#">
              Read about our Methodology <span className="wu-link__arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="wu-section wu-section--white">
        <div className="wu-container">
          <div className="wu-what-layout">
            <div className="wu-what-image">
              <picture>
                <source media="(max-width: 767px)" srcSet="/mode/card_4.png" />
                <img
                  src="/mode/card_pose.png"
                  alt="Students benefiting from our unique approach"
                  loading="lazy"
                />
              </picture>
            </div>
            <div className="wu-what-content">
              <h2 className="wu-what-title">What Makes Us Different</h2>
              <p className="wu-what-sub">
                We’ve reimagined the coaching experience to put the student at the center of everything we do.
              </p>

              <div className="wu-grid">
                {DIFFERENT_CARDS.map((c) => (
                  <article className="wu-card" key={c.title}>
                    <div className="wu-card__icon">
                      <span className="material-symbols-outlined">{c.icon}</span>
                    </div>
                    <h3 className="wu-card__title">{c.title}</h3>
                    <p className="wu-card__text">{c.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="wu-bottom">
        <div className="wu-container wu-bottom__inner">
          <h2 className="wu-bottom__title">Experience the S-CUBUS Because Every Student Learns Better With the Right Support.</h2>
          <p className="wu-bottom__text">
            We invite you and your child to visit our center, meet our mentors, and feel the supportive environment we’ve created and discover how learning Feels when it finally clicks.
          </p>

          <div className="wu-actions">
            <button className="wu-btn wu-btn--primary" type="button">
              Visit our Center
            </button>
            <button className="wu-btn wu-btn--secondary" type="button">
              Talk to a Mentor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyUnique;
