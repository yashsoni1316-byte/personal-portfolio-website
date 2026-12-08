import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Eye,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Full Stack Development Intern @ Thiranex EduTech LLP</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
            </h1>

            <p className="hero-headline">{PROFILE.headline}</p>

            <p className="hero-description">{PROFILE.intro}</p>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                View Projects
                <ArrowRight size={18} />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="btn btn-secondary"
              >
                <Download size={18} />
                Download Resume
              </a>

              <a href="#contact" className="btn btn-ghost">
                <Mail size={18} />
                Contact Me
              </a>
            </div>

            <div className="hero-resume-preview">
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="resume-preview-link"
                aria-label="Preview Yash Soni resume PDF in a new browser tab"
              >
                <Eye size={15} />
                <span>Preview Resume in New Tab</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="hero-meta-strip">
              <div className="hero-meta-item">
                <GraduationCap size={17} />
                <span>BTech AIML • TCET Mumbai</span>
              </div>
              <div className="hero-meta-item">
                <Briefcase size={17} />
                <span>MERN &amp; AI Systems</span>
              </div>
              <div className="hero-meta-item">
                <MapPin size={17} />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="profile-frame">
              <div className="profile-avatar-box" role="img" aria-label="Yash Soni profile image placeholder">
                {/* Replace this SVG placeholder with an <img> tag once you add your headshot in client/public/ */}
                <svg
                  className="profile-avatar-svg"
                  viewBox="0 0 240 240"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="120" cy="120" r="108" stroke="url(#ringGrad)" strokeWidth="2" strokeDasharray="6 6" />
                  <circle cx="120" cy="92" r="40" fill="url(#avatarGrad)" fillOpacity="0.25" stroke="#00D4FF" strokeWidth="2" />
                  <path
                    d="M52 194C58 156 85 138 120 138C155 138 182 156 188 194"
                    fill="url(#avatarGrad)"
                    fillOpacity="0.22"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="ringGrad" x1="20" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00D4FF" />
                      <stop offset="1" stopColor="#2563EB" />
                    </linearGradient>
                    <linearGradient id="avatarGrad" x1="60" y1="50" x2="180" y2="200" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#00D4FF" />
                      <stop offset="1" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="profile-placeholder-tag">Profile Photo Placeholder</span>
              </div>

              <div className="profile-card-footer">
                <div>
                  <div className="profile-card-name">{PROFILE.name}</div>
                  <div className="profile-card-sub">Full Stack &amp; AIML Engineer</div>
                </div>
                <span className="profile-chip">MERN + AI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
