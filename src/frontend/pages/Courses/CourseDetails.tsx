import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './course-details.css';

type CourseTabId = 'jee' | 'neet';

interface CourseTab {
  id: CourseTabId;
  label: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  highlights: { icon: string; title: string; description: string }[];
  curriculum: {
    title: string;
    icon: string;
    description: string;
    points: string[];
  }[];
  curriculumNote: string;
  brochureLabel: string;
  ctaPrimary: string;
  ctaSecondary: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerCta: string;
}

const courseTabs: CourseTab[] = [
  {
    id: 'neet',
    label: 'NEET Preparation',
    badge: 'Medical Wing',
    heroTitle: 'NEET UG Coaching',
    heroSubtitle:
      'Rigorous mentoring for medical aspirants with a focus on detailed NCERT mastery, biology depth, and repeated full-syllabus mocks.',
    heroImage:
      'https://files.catbox.moe/xffnny.jpg',
    highlights: [
      {
        icon: 'groups',
        title: 'Exam Oriented  Specially design batches ',
        description:
          'Tailored batches for Classes 11, 12, and repeaters who are aiming for top MBBS and BDS seats.',
      },
      {
        icon: 'school',
        title: 'Batch Modes',
        description:
          'Interactive classroom, live online streaming, and hybrid choices to keep you consistent with school and NEET timelines.',
      },
      {
        icon: 'healing',
        title: 'Key Focus Areas',
        description:
          'Deep NCERT command, regular health-science mock testing, and data-driven performance analysis to close learning gaps efficiently.',
      },
    ],
    curriculum: [
      {
        title: 'Biology',
        icon: 'eco',
        description: 'In-depth coverage of Botany and Zoology aligned to NCERT & NEET exam pattern.',
        points: ['Diversity in Living World', 'Human Physiology', 'Genetics & Evolution'],
      },
      {
        title: 'Physics',
        icon: 'biotech',
        description: 'Conceptual physics modules with numericals mirroring NEET question phrasing.',
        points: ['Mechanics & Thermodynamics', 'Electrostatics & Magnetism', 'Optics & Modern Physics'],
      },
      {
        title: 'Chemistry',
        icon: 'science',
        description: 'NCERT-focused sections for physical, inorganic, and organic chemistry with frequent recall drills.',
        points: ['Physical Chemistry: Equilibrium & Kinetics', 'Inorganic Chemistry: Periodic Table', 'Organic Chemistry: Reaction Mechanisms'],
      },
    ],
    curriculumNote: 'Note: Daily doubt clearing, compulsory test reviews, and concept clinics ensure every topic is polished for NEET.',
    brochureLabel: 'Download Full NEET Syllabus',
    ctaPrimary: 'Register for Career Guidence ',
    ctaSecondary: 'View Success Stories',
    bannerTitle: 'Ready for Medical excellence?',
    bannerSubtitle: 'Secure your NEET journey with expert mentors and structured mentorship.',
    bannerCta: 'Register for Career Guidence ',
  },
  {
    id: 'jee',
    label: 'JEE Preparation',
    badge: 'Engineering Wing',
    heroTitle: 'JEE Main & Advanced Coaching',
    heroSubtitle:
      'Focused coaching for engineering aspirants with emphasis on conceptual clarity, rigorous problem-solving, and systematic preparation.',
    heroImage:
      'https://files.catbox.moe/22ktg2.jpg',
    highlights: [
      {
        icon: 'school',
        title: 'Exam Oriented  Specially design batches',
        description:
          'Specially designed batches for Class 11 (two-year), Class 12 (one-year), and repeaters aiming for top AIRs.',
      },
      {
        icon: 'autorenew',
        title: 'Batch Modes',
        description:
          'Flexible offline classroom, interactive live online, and hybrid formats built around your boards and JEE calendar.',
      },
      {
        icon: 'insights',
        title: 'Key Focus Areas',
        description:
          'Clear concepts, smart test practice, and guidance to stay calm and confident in exams.',
      },
    ],
    curriculum: [
      {
        title: 'Physics',
        icon: 'biotech',
        description: 'Mechanics, Waves, Optics, Electricity, and modern Physics with application emphasis.',
        points: ['Mechanics & Thermodynamics', 'Electrostatics & Current Electricity', 'Modern Physics & Optics'],
      },
      {
        title: 'Chemistry',
        icon: 'science',
        description: 'Inorganic, Physical, and Organic chemistry structured for quick recall and reasoning.',
        points: ['Periodic Trends & Chemical Bonding', 'Chemical Equilibrium & Thermodynamics', 'Organic Reaction Pathways'],
      },
      {
        title: 'Mathematics',
        icon: 'calculate',
        description: 'Problem sets covering algebra, calculus, geometry, and vector geometry with timed drills.',
        points: ['Algebra & Trigonometry', 'Calculus & Differential Equations', 'Coordinate Geometry & Vectors'],
      },
    ],
    curriculumNote: 'Note: All courses include application-based learning modules and daily doubt-clearing sessions tailored for JEE.',
    brochureLabel: 'Download Full Syllabus PDF',
    ctaPrimary: 'Register for Career Guidence ',
    ctaSecondary: 'View Success Stories',
    bannerTitle: 'Ready to ace your exams?',
    bannerSubtitle: 'Join the league of toppers today. Limited seats available for upcoming batches.',
    bannerCta: 'Register  for Career Guidance',
  },
];

const advantageItems = [
  {
    icon: 'emoji_events',
    title: 'Rank-oriented Material',
    description: 'Curated study plans and notes built by mentors who have trained toppers for over a decade.',
  },
  {
    icon: 'assessment',
    title: 'Regular Mock Tests',
    description: 'As  per NEET patern offline papers to simulate actual exam pressure and refine strategy.',
  },
  {
    icon: 'person',
    title: 'Personal Attention',
    description: 'Small batch sizes that let every student get one-to-one doubt-solving and mentoring.',
  },
  {
    icon: 'connect_without_contact',
    title: 'Performance Tracking',
    description: 'Detailed analytics that highlight weak zones and keep the improvement roadmap visible.',
  },
];

const JEE_MOBILE_IMAGE = 'https://files.catbox.moe/6ic0qz.jpg';

const CourseDetails: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CourseTabId>(courseTabs[0].id);
  const activeCourse = useMemo(
    () => courseTabs.find((tab) => tab.id === activeTab) ?? courseTabs[0],
    [activeTab]
  );
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({});
  const [isMobileView, setIsMobileView] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth <= 768 : false)
  );

  useEffect(() => {
    const resetState: Record<string, boolean> = {};
    activeCourse.curriculum.forEach((subject) => {
      resetState[subject.title] = false;
    });
    setOpenPanels(resetState);
  }, [activeCourse.id, activeCourse.curriculum]);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        setIsMobileView(window.innerWidth <= 768);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const heroImage = useMemo(() => {
    if (activeCourse.id === 'jee' && isMobileView) {
      return JEE_MOBILE_IMAGE;
    }
    return activeCourse.heroImage;
  }, [activeCourse.id, activeCourse.heroImage, isMobileView]);

  return (
    <div className="course-details-page">
      <div className="course-details-wrapper">
        <section className="course-tab-selector" aria-label="Course tabs">
          {courseTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`course-tab ${activeTab === tab.id ? 'course-tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
          <Link to="/courses/foundation-olympiad" className="course-tab course-tab--link">
            Foundation / Olympiad
          </Link>
        </section>

        <section
          className={`course-hero-card ${
            activeCourse.id === 'jee' ? 'course-hero-card--jee' : 'course-hero-card--neet'
          }`}
          aria-label="Course hero"
        >
          <div className="hero-content">
            <span className="hero-badge">{activeCourse.badge}</span>
            <h1>{activeCourse.heroTitle}</h1>
            <p>{activeCourse.heroSubtitle}</p>
            <div className="hero-actions">
              <button className="hero-cta hero-cta--primary">{activeCourse.ctaPrimary}</button>
              <button className="hero-cta hero-cta--secondary">{activeCourse.ctaSecondary}</button>
            </div>
          </div>
          <div
            className="hero-media"
            role="img"
            aria-label={`${activeCourse.label} background`}
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="hero-overlay" />
          </div>
        </section>

        <section className="course-highlights">
          <h2>Course Highlights</h2>
          <div className="highlight-grid">
            {activeCourse.highlights.map((highlight) => (
              <article key={highlight.title} className="highlight-card">
                <span className="material-symbols-outlined highlight-icon">{highlight.icon}</span>
                <div>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="course-curriculum">
        <div className="section-heading">
            <h2>Curriculum &amp; Syllabus</h2>
            <span className="brochure-link">{activeCourse.brochureLabel}</span>
          </div>
          <p className="subtext">Comprehensive coverage crafted around board + competitive requirements.</p>
          <div className="curriculum-panels">
            {activeCourse.curriculum.map((subject) => (
              <details
                key={subject.title}
                className="curriculum-panel"
                open={!!openPanels[subject.title]}
              >
                <summary
                  onClick={(event) => {
                    event.preventDefault();
                    setOpenPanels((prev) => ({
                      ...prev,
                      [subject.title]: !prev[subject.title],
                    }));
                  }}
                >
                  <span className="material-symbols-outlined">{subject.icon}</span>
                  <span>{subject.title}</span>
                  <span
                    className={`material-symbols-outlined expand-indicator ${
                      openPanels[subject.title] ? 'is-open' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </summary>
                <div className="panel-body">
                  <p>{subject.description}</p>
                  <ul>
                    {subject.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
          <div className="highlight-note">
            <span className="material-symbols-outlined">workspace_premium</span>
            <p>{activeCourse.curriculumNote}</p>
          </div>
        </section>

        <section className="course-advantage">
          <h2>The S-CUBUS Advantage</h2>
          <div className="advantage-grid">
            {advantageItems.map((advantage) => (
              <article key={advantage.title} className="advantage-card">
                <span className="material-symbols-outlined advantage-icon">{advantage.icon}</span>
                <div>
                  <h3>{advantage.title}</h3>
                  <p>{advantage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="course-cta">
          <div className="cta-content">
            <h2>{activeCourse.bannerTitle}</h2>
            <p>{activeCourse.bannerSubtitle}</p>
          </div>
          <div className="cta-actions">
            <button className="hero-cta hero-cta--primary">{activeCourse.bannerCta}</button>
            <button className="hero-cta hero-cta--secondary">Program Brochure</button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CourseDetails;
