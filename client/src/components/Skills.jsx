import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Terminal,
  Cpu,
  Binary,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Workflow,
  Route,
  Table,
  HardDrive,
  GitBranch,
  Github,
  BarChart3,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Terminal,
  Cpu,
  Binary,
  FileCode2,
  Palette,
  Braces,
  Atom,
  Workflow,
  Route,
  Table,
  HardDrive,
  GitBranch,
  Github,
  BarChart3,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">
            <Sparkles size={14} />
            Technical Skills
          </span>
          <h2 className="section-title">Core Stack &amp; Engineering Toolkit</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and developer tools I use to design and ship full-stack solutions.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = ICONS[category.icon] || Code2;
            return (
              <motion.article
                key={category.id}
                className="glass-card skill-category-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className="skill-cat-header">
                  <div className="skill-cat-icon">
                    <CategoryIcon size={21} />
                  </div>
                  <div>
                    <h3 className="skill-cat-title">{category.title}</h3>
                    <span className="skill-cat-count">{category.skills.length} technologies</span>
                  </div>
                </div>

                <div className="skill-chip-list">
                  {category.skills.map((skill) => {
                    const SkillIcon = ICONS[skill.icon] || Code2;
                    return (
                      <div key={skill.name} className="skill-chip">
                        <SkillIcon size={15} />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
