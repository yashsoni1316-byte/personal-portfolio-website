import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import ProjectIllustration from './ProjectIllustration';

function getStatusClass(status) {
  const normalized = (status || '').toLowerCase();
  if (normalized === 'active') return 'status-active';
  if (normalized === 'prototype') return 'status-prototype';
  if (normalized === 'in progress') return 'status-progress';
  return 'status-completed';
}

export default function ProjectCard({ project, index, onOpenDetail }) {
  const slugOrId = project.projectId || project._id;
  const techList = project.technologies || [];
  const visibleTech = techList.slice(0, 4);
  const extraCount = techList.length - visibleTech.length;
  const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

  const handleOpen = (e) => {
    e.preventDefault();
    onOpenDetail(slugOrId);
  };

  return (
    <motion.article
      className="glass-card project-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
    >
      <div>
        <a
          href={`/projects/${slugOrId}`}
          onClick={handleOpen}
          className="project-visual-link"
          aria-label={`View details for ${project.title}`}
        >
          <ProjectIllustration project={project} size="card" />
        </a>

        <div className="project-meta-row">
          <span className="project-category-tag">{project.category}</span>
          <span className={`project-status-pill ${getStatusClass(project.status)}`}>
            {project.status || 'Completed'}
          </span>
        </div>

        <h3 className="project-title">
          <a href={`/projects/${slugOrId}`} onClick={handleOpen}>
            {project.title}
          </a>
        </h3>
        <p className="project-desc">{project.shortDescription}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {visibleTech.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="tech-tag tech-tag-more">+{extraCount} more</span>
          )}
        </div>
      </div>

      <div className="project-actions">
        <a
          href={`/projects/${slugOrId}`}
          onClick={handleOpen}
          className="btn btn-primary btn-sm"
        >
          View Details
          <ArrowRight size={15} />
        </a>

        {hasGithub && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
            aria-label={`Open ${project.title} GitHub repository`}
          >
            <Github size={15} />
            GitHub
          </a>
        )}

        {hasLive && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
            aria-label={`Open ${project.title} live demo`}
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
      </div>
    </motion.article>
  );
}
