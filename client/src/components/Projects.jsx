import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderKanban,
  Database,
  RefreshCw,
  AlertCircle,
  Search,
  X,
} from 'lucide-react';
import { fetchProjects } from '../services/api';
import ProjectCard from './ProjectCard';

const CATEGORIES = [
  'All',
  'Web Development',
  'AI & ML',
  'macOS Applications',
  'Healthcare',
];

export default function Projects({ onOpenProject }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetchProjects();
      setProjects(Array.isArray(response?.data) ? response.data : []);
    } catch (err) {
      setError(err.message || 'Failed to load projects from the database.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = projects.filter(
        (p) => p.category === cat || (Array.isArray(p.categories) && p.categories.includes(cat))
      ).length;
    });
    return counts;
  }, [projects]);

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' ||
        project.category === activeCategory ||
        (Array.isArray(project.categories) && project.categories.includes(activeCategory));

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.shortDescription,
        project.category,
        ...(project.technologies || []),
        ...(project.keyFeatures || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [projects, activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">
            <FolderKanban size={14} />
            Project Catalog
          </span>
          <h2 className="section-title">Verified Engineering Projects</h2>
          <p className="section-subtitle">
            All seven projects dynamically fetched from MongoDB—spanning native macOS applications, full-stack web platforms, AI/ML analytics, and healthcare systems.
          </p>
        </motion.div>

        <div className="projects-controls">
          <div className="projects-toolbar">
            <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  {!loading && !error && (
                    <span className="filter-count">{categoryCounts[cat] ?? 0}</span>
                  )}
                </button>
              ))}
            </div>

            <div className={`db-badge ${!loading && !error ? 'online' : ''}`}>
              <Database size={14} />
              <span>
                {loading
                  ? 'Querying MongoDB...'
                  : error
                    ? 'API Offline'
                    : `MongoDB Live • ${projects.length} Projects`}
              </span>
            </div>
          </div>

          <div className="projects-search-bar">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, stack (Swift, Flask, React, Metal, ML)..."
              aria-label="Search projects"
              className="projects-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {loading && (
          <div className="projects-grid" aria-busy="true" aria-label="Loading projects">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-card skeleton-card">
                <div className="skeleton-line" style={{ height: '140px', borderRadius: '12px' }} />
                <div className="skeleton-line" style={{ width: '45%' }} />
                <div className="skeleton-line" style={{ width: '80%', height: '20px' }} />
                <div className="skeleton-line" style={{ width: '100%' }} />
                <div className="skeleton-line" style={{ width: '65%', marginTop: 'auto' }} />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="glass-card state-card" role="alert">
            <AlertCircle size={32} color="#f43f5e" />
            <h3>Could Not Load Projects</h3>
            <p className="section-subtitle" style={{ maxWidth: '52ch' }}>
              {error}
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadProjects}>
              <RefreshCw size={16} />
              Retry Connection
            </button>
          </div>
        )}

        {!loading && !error && visibleProjects.length === 0 && (
          <div className="glass-card state-card">
            <FolderKanban size={30} color="#00d4ff" />
            <h3>No Matching Projects</h3>
            <p className="section-subtitle">
              No projects match the selected category or search query.
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
              Reset Filters
            </button>
          </div>
        )}

        {!loading && !error && visibleProjects.length > 0 && (
          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project._id || project.projectId}
                project={project}
                index={index}
                onOpenDetail={onOpenProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
