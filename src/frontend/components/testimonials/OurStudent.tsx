import React, { useMemo, useState } from "react";
import "./our_student.css";

type TabKey = "jee" | "neet" | "olympiads";

type PerformerCard = {
  air: string;
  badgeColor: "accent" | "primary";
  name: string;
  meta: string;
  tag: string;
  // img?: string; // ❌ commented - you will add later
  goldBorder?: boolean;
};

type VideoItem = {
  title: string;
  youtubeId: string;
};

type MentoredStudentCard = {
  name: string;
  subtitle?: string;
  driveImageId: string;
  driveTextImageId: string;
};

const OurStudent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>("jee");

  // NOTE: background image removed for now as per your request
  // const heroBg = 'url("...")';

  const performers = useMemo<PerformerCard[]>(
    () => [
      {
        air: "AIR 45",
        badgeColor: "accent",
        name: "Student Name 1",
        meta: "JEE Advanced 2023",
        tag: "Classroom Program",
        // img: "....", // ✅ add later
        goldBorder: true,
      },
      {
        air: "AIR 112",
        badgeColor: "primary",
        name: "Student Name 2",
        meta: "JEE Advanced 2023",
        tag: "Classroom Program",
        // img: "....", // ✅ add later
      },
      {
        air: "AIR 205",
        badgeColor: "primary",
        name: "Student Name 3",
        meta: "JEE Advanced 2023",
        tag: "Test Series",
        // img: "....", // ✅ add later
      },
      {
        air: "AIR 330",
        badgeColor: "primary",
        name: "Student Name 4",
        meta: "JEE Advanced 2023",
        tag: "Classroom Program",
        // img: "....", // ✅ add later
      },
    ],
    []
  );

  const studentVideos = useMemo<VideoItem[]>(
    () => [
      {
        title: "Student Journey – JEE Topper",
        youtubeId: "abc123XYZ",
      },
      {
        title: "From Average to AIR Holder",
        youtubeId: "pqr789LMN",
      },
      {
        title: "Real-time Learning - S-CUBUS Student Short",
        youtubeId: "jI_MoBKjAy0",
      },
      {
        title: "Quick Review: S-CUBUS Classroom Vibes",
        youtubeId: "7V_JlOfKquc",
      },
      {
        title: "Study Routine Snapshot",
        youtubeId: "2RRIMGdNJ-Y",
      },
    ],
    []
  );

  const mentoredStudents = useMemo<MentoredStudentCard[]>(
    () => [
      {
        name: "Student A",
        subtitle: "JEE Advanced",
        driveImageId: "1AbCDefGhIJkLmNoPqRsTuV",
        driveTextImageId: "9XyZLmNoPqRsTuVAbCdEfG",
      },
      {
        name: "Student B",
        subtitle: "NEET UG",
        driveImageId: "2BcDDefGhIJkLmNoPqRsTuV",
        driveTextImageId: "8WaYmNoPqRsTuVAbCdEfH",
      },
      {
        name: "Student C",
        subtitle: "Olympiad (Physics)",
        driveImageId: "3CdEFinGhIJkLmNoPqRsTu",
        driveTextImageId: "7XeZmNoPqRsTuVAbCdEfI",
      },
      {
        name: "Student D",
        subtitle: "JEE / NEET Hybrid",
        driveImageId: "4DeFGinGhIJkLmNoPqRsTu",
        driveTextImageId: "6VeYmNoPqRsTuVAbCdEfJ",
      },
      {
        name: "Student E",
        subtitle: "JEE Advanced",
        driveImageId: "5EfGHjnGhIJkLmNoPqRsTu",
        driveTextImageId: "5WeZmNoPqRsTuVAbCdEfK",
      },
      {
        name: "Student F",
        subtitle: "NEET Repeaters",
        driveImageId: "6FgHKnGhIJkLmNoPqRsTu",
        driveTextImageId: "4XeYmNoPqRsTuVAbCdEfL",
      },
    ],
    []
  );

  return (
    <div className="our-student-page">
      {/* HERO */}
      <section className="os-hero" aria-label="S-CUBUS Wall of Fame">
        <div className="os-hero__overlay" />

        {/* ❌ background image removed for now */}
        {/* <div className="os-hero__bg" style={{ backgroundImage: heroBg }} /> */}

        <div className="os-container os-hero__content">
          <div className="os-pill">
            <span className="material-symbols-outlined os-pill__icon">military_tech</span>
            <span className="os-pill__text">Excellence in Education since 2010</span>
          </div>

          <h1 className="os-hero__title">S-CUBUS Wall of Fame</h1>
          <p className="os-hero__subtitle">
            Celebrating the relentless hard work, dedication, and phenomenal success of our students in JEE, NEET, and
            Olympiads.
          </p>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="os-stats-wrap" aria-label="Statistics">
        <div className="os-container">
          <div className="os-stats">
            <div className="os-stat">
              <div className="os-stat__iconWrap">
                <span className="material-symbols-outlined os-stat__icon">groups</span>
              </div>
              <div className="os-stat__value">1000+</div>
              <div className="os-stat__label">SUCCESS STORIES</div>
            </div>

            <div className="os-stat os-stat--mid">
              <div className="os-stat__iconWrap">
                <span className="material-symbols-outlined os-stat__icon">engineering</span>
              </div>
              <div className="os-stat__value">99.9+</div>
              <div className="os-stat__label">JEE PERCENTILERS</div>
            </div>

            <div className="os-stat os-stat--last">
              <div className="os-stat__iconWrap">
                <span className="material-symbols-outlined os-stat__icon">medical_services</span>
              </div>
              <div className="os-stat__value">Top AIR</div>
              <div className="os-stat__label">RANKS IN NEET</div>
            </div>
          </div>
        </div>
      </section>

      {/* TOP PERFORMERS */}
      <section className="os-performers" aria-label="Top performers">
        <div className="os-container">
          <div className="os-performers__head">
            <div>
              <h2 className="os-h2">Our Top Performers</h2>
              <p className="os-muted">The shining stars who made us proud this year.</p>
            </div>

            <div className="os-tabs" role="tablist" aria-label="Category tabs">
              <button
                className={`os-tab ${activeTab === "jee" ? "is-active" : ""}`}
                role="tab"
                aria-selected={activeTab === "jee"}
                onClick={() => setActiveTab("jee")}
                type="button"
              >
                JEE Advanced
              </button>
              <button
                className={`os-tab ${activeTab === "neet" ? "is-active" : ""}`}
                role="tab"
                aria-selected={activeTab === "neet"}
                onClick={() => setActiveTab("neet")}
                type="button"
              >
                NEET UG
              </button>
              <button
                className={`os-tab ${activeTab === "olympiads" ? "is-active" : ""}`}
                role="tab"
                aria-selected={activeTab === "olympiads"}
                onClick={() => setActiveTab("olympiads")}
                type="button"
              >
                Olympiads
              </button>
            </div>
          </div>

          <div className="os-cards">
            {performers.map((s) => (
              <div key={s.air + s.name} className={`os-card ${s.goldBorder ? "os-card--gold" : ""}`}>
                <div className={`os-card__badge ${s.badgeColor === "accent" ? "is-accent" : "is-primary"}`}>
                  {s.air}
                </div>

                {/* ❌ performer image commented out */}
                {/* <div className="os-card__imgWrap">
                  <img className="os-card__img" src={s.img} alt={`${s.name} portrait`} loading="lazy" />
                </div> */}

                {/* ✅ placeholder instead */}
                <div className="os-card__imgWrap os-placeholder">
                  <div className="os-placeholder__center">
                    <span className="material-symbols-outlined">image</span>
                    <span>Student Image</span>
                  </div>
                </div>

                <div className="os-card__body">
                  <h3 className="os-card__name">{s.name}</h3>
                  <div className="os-card__meta">{s.meta}</div>

                  <div className="os-divider" />

                  <div className="os-card__tag">
                    <span className="material-symbols-outlined os-star">star</span>
                    <span className="os-card__tagText">{s.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="os-center">
            <button className="os-linkBtn" type="button">
              View Full Leaderboard
              <span className="material-symbols-outlined os-linkBtn__icon">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* ✅ NEW: STUDENT VIDEOS ROW SECTION */}
      <section className="os-videoRow" aria-label="Student videos">
        <div className="os-container">
          <div className="os-videoRow__head">
            <div>
              <div className="os-kicker">STUDENT VIDEOS</div>
              <h2 className="os-h2">Watch Our Students</h2>
              <p className="os-muted">Add your real videos here later (YouTube / Vimeo / MP4).</p>
            </div>
          </div>

          <div className="os-videoRow__grid">
            {studentVideos.map((v, idx) => (
              <div key={v.title + idx} className="os-videoTile">
                <div className="os-videoTile__iframeWrap">
                  <iframe
                    className="os-ytFrame"
                    src={`https://www.youtube.com/embed/${v.youtubeId}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="os-videoTile__caption">{v.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ UPDATED SECTION: Previously Mentored Students */}
      <section className="os-mentored" aria-label="Previously mentored students">
        <div className="os-container">
          <div className="os-mentored__title">
            <div className="os-kicker">SUCCESS STORIES</div>
            <h2 className="os-h2 os-h2--big">Previously Mentored Students</h2>
            <p className="os-muted">Add student photo + written text image under it.</p>
          </div>

          <div className="os-mentored__grid">
            {mentoredStudents.map((s, idx) => (
              <div key={s.name + idx} className="os-mentoredCard">
                {/* Student photo (commented) */}
                {/* <img className="os-mentoredCard__studentImg" src={s.studentImg} alt={s.name} /> */}

                <img
                  className="os-mentoredCard__img"
                  src={`https://drive.google.com/uc?export=view&id=${s.driveImageId}`}
                  alt={s.name}
                />

                {/* Written text image (commented) */}
                {/* <img className="os-mentoredCard__textImg" src={s.textImg} alt={`${s.name} note`} /> */}

                <img
                  className="os-mentoredCard__text"
                  src={`https://drive.google.com/uc?export=view&id=${s.driveTextImageId}`}
                  alt={`${s.name} note`}
                />

                <div className="os-mentoredCard__meta">
                  <div className="os-mentoredCard__name">{s.name}</div>
                  {s.subtitle ? <div className="os-mentoredCard__sub">{s.subtitle}</div> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALUMNI */}
      <section className="os-alumni" aria-label="Alumni institutes">
        <div className="os-container os-alumni__inner">
          <h3 className="os-alumni__title">OUR ALUMNI STUDY AT TOP INSTITUTES</h3>

          <div className="os-alumni__grid">
            <div className="os-alumni__pill">IIT Bombay</div>
            <div className="os-alumni__pill">AIIMS Delhi</div>
            <div className="os-alumni__pill">IIT Delhi</div>
            <div className="os-alumni__pill">NIT Trichy</div>
            <div className="os-alumni__pill">BITS Pilani</div>
            <div className="os-alumni__pill">CMC Vellore</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="os-cta" aria-label="Call to action">
        <div className="os-cta__shape os-cta__shape--tr" />
        <div className="os-cta__shape os-cta__shape--bl" />

        <div className="os-container os-cta__inner">
          <h2 className="os-cta__title">Be the Next Success Story.</h2>
          <p className="os-cta__sub">
            Join the league of toppers. Experience our result-oriented methodology with a free demo class today.
          </p>

          <div className="os-cta__btns">
            <button className="os-btn os-btn--white" type="button">
              Book a Free Demo
            </button>
            <button className="os-btn os-btn--outline" type="button">
              Download Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStudent;
