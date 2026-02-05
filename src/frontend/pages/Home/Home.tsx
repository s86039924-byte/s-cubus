import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';
import Hero from '../../components/Hero/Hero';

const stats = [
  { value: '50000+', label: 'Students Mentored' },
  { value: '150+', label: 'GMC+GEC' },
  { value: '40+', label: 'Combined Years of Experience' },
  { value: '100%', label: 'Dedication' },
];

const courses = [
  {
    label: 'Foundation',
    tag: 'Class 8-10',
    description: 'Building strong bases for future success in competitive exams.',
    path: '/courses/foundation-olympiad',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCmJxgz6Y4CxWxT8hYYMh254KZKTyqGlojNRbvs_wFyzeoAtWAnlak_NMsBtr7vVTx-HEovSjGmhvC5hK-4DTddsHpHXvWo8cMaivblEnpMPK7Kpzs1JsXrTn9f_5sKufUbJzxXhTeI8uee9rMrd95xk64oRP8A8ryGT1TTKOASxfuCd-fWh5JhU8QOH6148bRDjNrEXyvvfBC6mhxPYMtfVkMJQQdNtwgKUmphrXhgCtJc0dlAl5IagLfjw8Qf0OMZdsSJZZ1NkyA',
  },
  {
    label: 'Olympiad',
    tag: 'Class 8-12',
    description: 'Competitive excellence and advanced problem solving skills.',
    path: '/courses/olympiad',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZpsm5qNkiEA3PP_prQpa3Pe25XAqhPb6U2TZJse036mIB1duMcOrIfgE905d9JzzMrNY3vXNVGflOicBWvmLciBQTxI6cUJVOdxIDdj0UGstRA2PuW2_0XWq6zZd5suqQ3C9w0qIp6eIfeENaUF2UPcsxQ85BmmnPEVbyBZyRIJpvpkFg5HA9keF932vKYJpeNiNKFbcMHNHnyz_vDQrpnl_TIAarMG7gBgZPtQpWBz2ee4gBSZuy4FLy1cXpX7yLP6-LBlGfRRw',
  },
  {
    label: 'NEET',
    tag: 'Medical',
    description: 'Rigorous preparation for aspiring doctors. Biology, Chemistry, Physics focus.',
    path: '/courses/neet-preparation',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAzrcrlUuJv9YIszFTfI72FAYQPBbwC5DKBwO_e1w8RAlmM0oPF0XD4Qhw-70GeoCWe6ZuSOg6NZ5XDGm1uPI57xt_lPPHE1NMSVAsrVF0mVb1hHgtdzmUgf2gkO-FygAviRYAP8tUPZWbX9Q7sxeKhh63rqB747U77wf_O13ThV_pXhqdaZuoA6lNDyC6sDUVT38HQwCN3-cldoUpCZBr3038Tz-6ca9hYqfXQMW94vBQtvJ6sNKSRVw4bmronNUlqY0CbC5snPj0',
  },
  {
    label: 'JEE (Main + Adv)',
    tag: 'Engineering',
    description: 'Targeting IITs and NITs with in-depth concept clarity and practice.',
    path: '/courses/jee-main-advanced',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCncOHQyUKSEmZy0kNEcDK17lc2vbX9JcRbClJdFPzOUKW0RHwMo8NhvwmrWjSFYmgvWhlnEYVXmnXCcwdzf2iMITbvsREA0rX7XFl5XigoZPRaPwt6Ah-rhrEvVXTBwb4w8fjRtQx8wnmW44G32gaoNGc2NiO8TppkRy38kPTbDfYuaj9rVb-iTHyAmsDHdJsKGTGlrx8ZIIKGuLBcDD7EmWc1mF0ZPD6A1DwUSADWLnvOUHE2Wcg7EQmWPVvoM_snXy1EcxupLSc',
  },
];

// ✅ Inline SVG icons (no FontAwesome needed)
const WifiIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M2.5 8.5C7.8 3.6 16.2 3.6 21.5 8.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M5.5 11.5c4-3.6 9-3.6 13 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M8.7 14.7c2.2-2 4.4-2 6.6 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="18" r="1.6" fill="currentColor" />
  </svg>
);

const CapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 3 2 8l10 5 10-5-10-5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M6 10v6c0 2 3 4 6 4s6-2 6-4v-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const HybridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="7" cy="7" r="2" fill="currentColor" />
    <circle cx="17" cy="7" r="2" fill="currentColor" opacity="0.7" />
    <circle cx="12" cy="17" r="2" fill="currentColor" opacity="0.85" />
    <path
      d="M8.6 8.4 11 15M15.4 8.4 13 15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const Home: React.FC = () => (
  <main className="home-page">
    <Hero />

    <section className="metrics-section">
      {stats.map((stat) => (
        <div key={stat.label} className="metric">
          <p className="metric-value">{stat.value}</p>
          <p className="metric-label">{stat.label}</p>
        </div>
      ))}
    </section>

    <section className="courses-section">
      <div className="section-heading">
        <h2>Our Courses</h2>
        <p>Comprehensive programs designed for every stage of your academic journey.</p>
        
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <article key={course.label} className="course-card">
            <div className="course-image">
              <img src={course.image} alt={course.label} />
            </div>

            <div className="course-body">
              <span className="course-tag">{course.tag}</span>
              <h3>{course.label}</h3>
              <p>{course.description}</p>

              <Link to={course.path} className="course-cta">
                Learn More
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    {/* ✅ UPDATED: Flexible Learning Modes section to match your image */}
    <section className="modes-section">
      <div className="modes-wrap">
        {/* Left content */}
        <div className="modes-left">
          <div className="mode-illustration">
            <img
              src="/mode/mode.png"
              alt="Flexible learning modes illustration"
              loading="lazy"
            />
          </div>
          <div className="modes-text">
            <h2>Flexible Learning Modes</h2>
            <p>
              We understand that every student learns differently. Choose the mode that fits your lifestyle and learning
              preference.
            </p>
          </div>
        </div>

        {/* Right cards */}
        <div className="modes-right">
          <article className="mode-card">
            <div className="mode-icon" aria-hidden="true">
              <WifiIcon />
            </div>
            <div className="mode-content">
              <h3>Online Live Sessions</h3>
              <p>
                Interactive live classes from the comfort of your home. Access recorded lectures and digital study
                material anytime.
              </p>
            </div>
          </article>

          <article className="mode-card">
            <div className="mode-icon" aria-hidden="true">
              <CapIcon />
            </div>
            <div className="mode-content">
              <h3>Offline Classroom</h3>
              <p>
                Traditional face-to-face learning with direct mentor interaction, doubt solving, and a competitive peer
                environment.
              </p>
            </div>
          </article>

          <article className="mode-card">
            <div className="mode-icon" aria-hidden="true">
              <HybridIcon />
            </div>
            <div className="mode-content">
              <h3>Hybrid Learning System</h3>
              <p>
                Intractive brocasting of offline classroom
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="cta-journey" className="cta-section">
      <div>
        <h2>Ready to start your journey?</h2>
        <p>
          Join S-CUBUS today and give your dreams the wings they deserve. Scholarships available for meritorious
          students.
        </p>
      </div>
      <div className="cta-actions">
        <button type="button" className="btn primary">
          Apply for Scholarship
        </button>
        <button type="button" className="btn secondary">
          Contact Us
        </button>
      </div>
    </section>

  </main>
);

export default Home;
