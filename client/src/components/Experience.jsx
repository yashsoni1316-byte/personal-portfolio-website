import { motion } from 'framer-motion';
import { Briefcase, Calendar, Globe, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">
            <Briefcase size={14} />
            Experience
          </span>
          <h2 className="section-title">Industry &amp; Internship Experience</h2>
          <p className="section-subtitle">
            Hands-on full-stack product engineering, API design, and database-backed application delivery.
          </p>
        </motion.div>

        <div className="timeline-grid">
          {EXPERIENCE_LIST.map((item) => (
            <motion.article
              key={item.id}
              className="glass-card timeline-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-org">{item.organization}</h3>
                  <p className="timeline-role">{item.role}</p>
                </div>

                <div className="timeline-badges">
                  <span className="info-badge">
                    <Calendar size={14} />
                    {item.startDate} – {item.endDate}
                  </span>
                  <span className="info-badge">
                    <Globe size={14} />
                    {item.workMode}
                  </span>
                </div>
              </div>

              <ul className="timeline-points">
                {item.responsibilities.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
