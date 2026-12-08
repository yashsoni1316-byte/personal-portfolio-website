import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">
            <GraduationCap size={14} />
            Education
          </span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Building a strong foundation in Artificial Intelligence, Machine Learning, and core computer engineering.
          </p>
        </motion.div>

        <div className="timeline-grid">
          {EDUCATION_LIST.map((edu) => (
            <motion.article
              key={edu.id}
              className="glass-card timeline-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-org">{edu.degree}</h3>
                  <p className="timeline-role">{edu.institution}</p>
                </div>

                <div className="timeline-badges">
                  <span className="info-badge">
                    <Calendar size={14} />
                    {edu.duration}
                  </span>
                  <span className="info-badge">
                    <Award size={14} />
                    {edu.grade}
                  </span>
                </div>
              </div>

              <div className="project-tech-list" aria-label="Relevant coursework">
                {edu.coursework.map((course) => (
                  <span key={course} className="tech-tag">
                    <BookOpen size={12} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                    {course}
                  </span>
                ))}
              </div>

              {edu.editableNote && <p className="editable-note">{edu.editableNote}</p>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
