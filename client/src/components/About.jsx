import { motion } from 'framer-motion';
import { User, Layers, BrainCircuit, ShieldCheck, Rocket, Terminal } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';

const ICON_MAP = {
  Layers,
  BrainCircuit,
  ShieldCheck,
  Rocket,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">
            <User size={14} />
            About Me
          </span>
          <h2 className="section-title">Engineering Software With Purpose &amp; Precision</h2>
          <p className="section-subtitle">
            Bridging AI/ML academic foundations at TCET Mumbai with practical full-stack web engineering.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="glass-card about-story"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              {ABOUT.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="about-highlights">
              {ABOUT.highlights.map((item) => {
                const IconComponent = ICON_MAP[item.icon] || Layers;
                return (
                  <div key={item.title} className="highlight-pill">
                    <IconComponent size={20} />
                    <div>
                      <h4>{item.title}</h4>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.aside
            className="glass-card about-profile-panel"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 className="about-panel-title">
              <Terminal size={20} />
              Developer Snapshot
            </h3>

            <div className="profile-kv-list">
              {ABOUT.quickFacts.map((fact) => (
                <div key={fact.label} className="profile-kv-item">
                  <span className="profile-kv-label">{fact.label}</span>
                  <span className="profile-kv-value">{fact.value}</span>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
