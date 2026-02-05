import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import './course-card.css';

export interface CourseCardProps {
  /** Small tag shown above the title (e.g., "Class 8-10") */
  type: string;
  /** Card heading (e.g., "Foundation") */
  title: string;
  /** Backward compatible: if you previously passed an emoji/icon, it still works */
  icon?: string;
  /** Main description */
  description: string;
  /** Bullet points */
  features: string[];
  /** Navigate to details page */
  link: string;
  /** Optional course banner image (preferred). If omitted, we pick a sensible default. */
  imageUrl?: string;
  /** Button label (defaults to "Learn More") */
  actionLabel?: string;
}

const DEFAULT_IMAGES: Record<string, string> = {
  foundation:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7PVx0H17tGOb90Lvw_K1Kn_lDMktopN_r_2CYl0znK6Zd5ji5nBneUsGzADT2KRfTd0mlMN72QhQ83txjVDYJePOQf_-gmudUO67eeyfBhJVDdZ_MOH98_BMQTNZrfVPcPayrLjHzElfgCq6d9SckDrwqqKIINOPXsTG2jE5LQzuH--Pbb04RFJTbtlluKzUZKLlQ-cNI2QMc26PqqLGkEsCWOtSgAlEYLwDmTeG2Q-XitX7kkJw-S4U_Vg8OeUmDVDCTxcCHwVpo',
  // Keep safe defaults (you can pass imageUrl per course to override).
  olympiad:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7PVx0H17tGOb90Lvw_K1Kn_lDMktopN_r_2CYl0znK6Zd5ji5nBneUsGzADT2KRfTd0mlMN72QhQ83txjVDYJePOQf_-gmudUO67eeyfBhJVDdZ_MOH98_BMQTNZrfVPcPayrLjHzElfgCq6d9SckDrwqqKIINOPXsTG2jE5LQzuH--Pbb04RFJTbtlluKzUZKLlQ-cNI2QMc26PqqLGkEsCWOtSgAlEYLwDmTeG2Q-XitX7kkJw-S4U_Vg8OeUmDVDCTxcCHwVpo',
  jee:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7PVx0H17tGOb90Lvw_K1Kn_lDMktopN_r_2CYl0znK6Zd5ji5nBneUsGzADT2KRfTd0mlMN72QhQ83txjVDYJePOQf_-gmudUO67eeyfBhJVDdZ_MOH98_BMQTNZrfVPcPayrLjHzElfgCq6d9SckDrwqqKIINOPXsTG2jE5LQzuH--Pbb04RFJTbtlluKzUZKLlQ-cNI2QMc26PqqLGkEsCWOtSgAlEYLwDmTeG2Q-XitX7kkJw-S4U_Vg8OeUmDVDCTxcCHwVpo',
  neet:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB7PVx0H17tGOb90Lvw_K1Kn_lDMktopN_r_2CYl0znK6Zd5ji5nBneUsGzADT2KRfTd0mlMN72QhQ83txjVDYJePOQf_-gmudUO67eeyfBhJVDdZ_MOH98_BMQTNZrfVPcPayrLjHzElfgCq6d9SckDrwqqKIINOPXsTG2jE5LQzuH--Pbb04RFJTbtlluKzUZKLlQ-cNI2QMc26PqqLGkEsCWOtSgAlEYLwDmTeG2Q-XitX7kkJw-S4U_Vg8OeUmDVDCTxcCHwVpo',
};

function pickDefaultImage(type: string): string {
  const key = type.trim().toLowerCase();
  // if the user passed a cohort label like "Class 8-10", use foundation
  if (key.includes('8') || key.includes('9') || key.includes('10')) return DEFAULT_IMAGES.foundation;
  if (key.includes('olymp')) return DEFAULT_IMAGES.olympiad;
  if (key.includes('neet')) return DEFAULT_IMAGES.neet;
  if (key.includes('jee')) return DEFAULT_IMAGES.jee;
  return DEFAULT_IMAGES.foundation;
}

const CourseCard: React.FC<CourseCardProps> = ({
  type,
  title,
  icon,
  description,
  features,
  link,
  imageUrl,
  actionLabel = 'Learn More',
}) => {
  const [expanded, setExpanded] = useState(false);

  const finalImage = useMemo(() => imageUrl || pickDefaultImage(type), [imageUrl, type]);

  return (
    <article className="course-card" aria-label={`${title} course`}>
      <div className="course-media" style={{ ['--course-image' as any]: `url("${finalImage}")` }} />

      <div className="course-body">
        <span className="course-pill">{type}</span>
        <h3 className="course-title">
          {title} {icon ? <span aria-hidden="true">{icon}</span> : null}
        </h3>
        <p className="course-desc">{description}</p>

        {features?.length > 0 && (
          <ul className={`course-features ${expanded ? '' : 'collapsed'}`}>
            {features.map((f, idx) => (
              <li key={`${title}-feature-${idx}`}>{f}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="course-footer">
        <Link to={link} className="course-link">
          <button className="course-action" type="button">
            {actionLabel}
          </button>
        </Link>

        {/* Optional toggle: shows more bullet points without changing route */}
        {features?.length > 2 && (
          <button
            type="button"
            className="course-action"
            style={{ marginTop: '0.6rem', background: 'transparent', border: `1px solid var(--sc-border)` }}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Show Less' : 'View Details'}
          </button>
        )}
      </div>
    </article>
  );
};

export default CourseCard;
