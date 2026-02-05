import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navigation.css';

type NavLinkItem = { label: string; to: string };
type ThemeMode = 'light' | 'dark';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const location = useLocation();

  const LOGO_SRC = '/logo/logo.png';
  const LOGO_ALT = 'S-CUBUS';



  const navLinks: NavLinkItem[] = useMemo(
        () => [
          { label: 'Home', to: '/' },
          { label: 'Courses', to: '/courses' },
          { label: 'Scholarships', to: '/scholarship' },
          { label: 'Our Students', to: '/our-students' },
          { label: 'why SCUBUS', to: '/why-unique' },
          { label: 'Philosophy', to: '/philosophy' },
          { label: 'Contact Us', to: '/contact' },
        ],
    []
  );

  // Sticky shadow on scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // ✅ 2) Theme init + persistence (applies to whole app via <html data-theme="...">)
  useEffect(() => {
    const saved = (localStorage.getItem('sc-theme') as ThemeMode | null) ?? null;

    let initial: ThemeMode = 'light';
    if (saved === 'light' || saved === 'dark') {
      initial = saved;
    } else {
      // optional: respect system theme if nothing saved
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches;
      initial = prefersDark ? 'dark' : 'light';
    }

    setTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('sc-theme', next);
  };

  const isActive = (path: string) =>
    location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* ✅ Logo left */}
        <Link to="/" className="logo-link" aria-label="Home">
          <img className="logo-img" src={LOGO_SRC} alt={LOGO_ALT} />
  
        </Link>

        <nav className="nav-menu" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side controls */}
        <div className="nav-actions">
          {/* ✅ 2) Light/Dark Toggle */}
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle theme"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? (
              // Sun icon
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0-16v2m0 16v2m10-10h-2M4 12H2m16.95-6.95-1.41 1.41M6.46 17.54l-1.41 1.41m12.9 0-1.41-1.41M6.46 6.46 5.05 5.05"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              // Moon icon
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M21 13.2A8.5 8.5 0 0 1 10.8 3a7 7 0 1 0 10.2 10.2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <a className="contact-button" href="tel:8448337001">
            8448337001
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              role="presentation"
              focusable="false"
            >
              <path
                d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.04-.24 11.45 11.45 0 0 0 3.62.58 1 1 0 0 1 1 1V19a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h2.46a1 1 0 0 1 1 1 11.45 11.45 0 0 0 .58 3.62 1 1 0 0 1-.24 1.04l-2.2 2.17Z"
                fill="currentColor"
              />
            </svg>
          </a>

          <button
            className="mobile-toggle"
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <div className="hamburger" aria-hidden="true">
              <span />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div className="mobile-backdrop" role="presentation" onClick={() => setMobileOpen(false)} />
          <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="mobile-drawer-header">
              <Link to="/" className="logo-link" aria-label="Home">
                <img className="logo-img" src={LOGO_SRC} alt={LOGO_ALT} />
                <span className="logo-text">{LOGO_ALT}</span>
              </Link>

              <div className="mobile-header-actions">
                <button
                  className="theme-toggle"
                  type="button"
                  aria-label="Toggle theme"
                  aria-pressed={theme === 'dark'}
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0-16v2m0 16v2m10-10h-2M4 12H2m16.95-6.95-1.41 1.41M6.46 17.54l-1.41 1.41m12.9 0-1.41-1.41M6.46 6.46 5.05 5.05"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M21 13.2A8.5 8.5 0 0 1 10.8 3a7 7 0 1 0 10.2 10.2Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>

                <button
                  className="mobile-close"
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="mobile-links">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`mobile-link ${isActive(link.to) ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <Link to="/contact" className="mobile-cta">
              Contact Us
            </Link>
          </div>
        </>
      )}
    </header>
  );
};

export default Navigation;
