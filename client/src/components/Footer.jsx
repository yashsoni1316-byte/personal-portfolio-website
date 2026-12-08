import { PROFILE } from '../data/portfolioData';

export default function Footer({ onNavigateSection }) {
  const year = new Date().getFullYear();

  const handleSectionLink = (e, id) => {
    if (onNavigateSection && window.location.pathname !== '/') {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {year} {PROFILE.name}. Built with React, Vite, Express.js &amp; MongoDB.
        </p>

        <div className="footer-links">
          <a href="#hero" onClick={(e) => handleSectionLink(e, 'hero')}>
            Top
          </a>
          <a href="#projects" onClick={(e) => handleSectionLink(e, 'projects')}>
            Projects
          </a>
          <a href="#experience" onClick={(e) => handleSectionLink(e, 'experience')}>
            Experience
          </a>
          <a href={PROFILE.social.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.social.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
