import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  AlertCircle,
  RefreshCw,
  Mail,
} from 'lucide-react';
import { fetchProjectById } from '../services/api';
import ProjectIllustration from './ProjectIllustration';

export default function ProjectDetail({ projectId, onBack, onNavigateContact }) {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchProjectById(projectId);
      setProject(response?.data || null);
    } catch (err) {
      setError(err.message || 'Unable to load project details.');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    loadDetail();
  }, [loadDetail]);

  const hasGithub = Boolean(project?.githubUrl && project.githubUrl.trim());
  const hasLive = Boolean(project?.liveUrl && project.liveUrl.trim());

  return (
    <section className="section project-detail-section">
      <div className="container">
        <div className="detail-top-bar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
            <ArrowLeft size={16} />
            Back to All Projects
          </button>
        </div>

        {loading && (
          <div className="glass-card detail-shell">
            <div className="skeleton-line" style={{ height: '240px', borderRadius: '14px' }} />
            <div className="skeleton-line" style={{ width: '55%', height: '28px', marginTop: '20px' }} />
            <div className="skeleton-line" style={{ width: '90%' }} />
            <div className="skeleton-line" style={{ width: '80%' }} />
          </div>
        )}

        {!loading && error && (
          <div className="glass-card state-card" role="alert">
            <AlertCircle size={34} color="#f43f5e" />
            <h2>Project Not Found</h2>
            <p className="section-subtitle" style={{ maxWidth: '54ch' }}>
              {error}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={loadDetail}>
                <RefreshCw size={15} />
                Retry
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={onBack}>
                <ArrowLeft size={15} />
                Return to Projects
              </button>
            </div>
          </div>
        )}

        {!loading && !error && project && (
          <motion.div
            className="detail-layout"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="glass-card detail-hero-card">
              <div className="detail-hero-grid">
                <div>
                  <div className="detail-badges">
                    {(project.categories?.length ? project.categories : [project.category]).map(
                      (cat) => (
                        <span key={cat} className="project-category-tag">
                          {cat}
                        </span>
                      )
                    )}
                    <span className="info-badge">{project.status || 'Completed'}</span>
                  </div>

                  <h1 className="detail-title">{project.title}</h1>
                  <p className="detail-lead">{project.shortDescription}</p>
                  <p className="detail-full-desc">{project.fullDescription}</p>

                  <div className="detail-cta-row">
                    {hasGithub && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <Github size={16} />
                        View Source on GitHub
                      </a>
                    )}
                    {hasLive && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <ExternalLink size={16} />
                        Open Live Demo
                      </a>
                    )}
                    {!hasGithub && !hasLive && (
                      <span className="repo-pending-badge">
                        <FolderGit2 size={15} />
                        Local Verified Build • Public Repository Not Published Yet
                      </span>
                    )}
                  </div>
                </div>

                <ProjectIllustration project={project} size="detail" />
              </div>
            </div>

            <div className="detail-content-grid">
              <div className="glass-card detail-block">
                <h2 className="detail-block-title">
                  <CheckCircle2 size={20} />
                  Verified Key Features
                </h2>
                <ul className="timeline-points">
                  {(project.keyFeatures || []).map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="detail-side-stack">
                <div className="glass-card detail-block">
                  <h2 className="detail-block-title">
                    <Cpu size={20} />
                    Technologies &amp; Stack
                  </h2>
                  <div className="project-tech-list">
                    {(project.technologies || []).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.architecture && (
                  <div className="glass-card detail-block">
                    <h2 className="detail-block-title">
                      <Layers size={20} />
                      Architecture Overview
                    </h2>
                    <p className="project-desc">{project.architecture}</p>
                  </div>
                )}

                <div className="glass-card detail-block">
                  <h2 className="detail-block-title">
                    <Mail size={20} />
                    Interested in this project?
                  </h2>
                  <p className="project-desc" style={{ marginBottom: '16px' }}>
                    Reach out for a live walkthrough, architecture discussion, or collaboration.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={onNavigateContact}
                  >
                    <Mail size={15} />
                    Contact Yash Soni
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
