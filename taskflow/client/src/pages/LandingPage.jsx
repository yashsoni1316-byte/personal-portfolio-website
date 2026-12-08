import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  CheckSquare,
  Kanban,
  Lock,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: BarChart3,
    tone: 'blue',
    title: 'Executive Task Dashboard',
    description:
      'Track total, pending, in-progress, completed, and overdue tasks alongside completion velocity and upcoming deadlines.',
  },
  {
    icon: Kanban,
    tone: 'violet',
    title: 'Kanban Board & Structured Lists',
    description:
      'Switch effortlessly between drag-and-drop Kanban columns and grouped Active/Completed task lists.',
  },
  {
    icon: Radio,
    tone: 'blue',
    title: 'Real-Time Socket.IO Updates',
    description:
      'Every task creation, status transition, or edit syncs live across your active workspace sessions.',
  },
  {
    icon: ShieldCheck,
    tone: 'violet',
    title: 'JWT & Ownership Protection',
    description:
      'Bcrypt password hashing, stateless JWT authentication, and strict user-level ownership checks on every API endpoint.',
  },
  {
    icon: Sparkles,
    tone: 'blue',
    title: 'Smart Search, Filters & Sorting',
    description:
      'Find tasks instantly by keyword, filter by priority or status, and sort chronologically by due date.',
  },
  {
    icon: Smartphone,
    tone: 'violet',
    title: 'Responsive SaaS Experience',
    description:
      'Designed with crisp typography, calm light surfaces, and a responsive sidebar drawer for desktop and mobile.',
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="brand-mark">
            <span className="brand-icon">
              <CheckSquare size={18} />
            </span>
            <span>TASKFLOW</span>
          </Link>

          <nav className="landing-nav-links" aria-label="Landing navigation">
            <a href="#features">Features</a>
            <a href="#workflow">Workflow</a>
          </nav>

          <div className="landing-nav-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-sm">
                <span>Go to Dashboard</span>
                <ArrowRight size={15} />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div>
            <div className="hero-pill">
              <Sparkles size={14} />
              <span>Modern Task Workspace</span>
            </div>

            <h1 className="hero-title">
              Ship work faster with <span>TaskFlow</span>
            </h1>

            <p className="hero-tagline">Organize Your Work. Own Your Time.</p>

            <p className="hero-description">
              A full-stack productivity workspace built for clarity and momentum. Plan priorities,
              track deadlines, move tasks across Kanban stages, and monitor real-time progress from
              one focused dashboard.
            </p>

            <div className="hero-cta-group">
              {isAuthenticated ? (
                <Link to="/dashboard" className="btn btn-primary btn-lg">
                  <span>Open Workspace</span>
                  <ArrowRight size={17} />
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">
                    <span>Create Free Account</span>
                    <ArrowRight size={17} />
                  </Link>
                  <Link to="/login" className="btn btn-secondary btn-lg">
                    <span>Sign In</span>
                  </Link>
                </>
              )}
            </div>

            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={16} />
                JWT Protected APIs
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={16} />
                MongoDB Persistence
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={16} />
                Real-Time Sync
              </span>
            </div>
          </div>

          <div className="hero-preview-card" aria-label="TaskFlow dashboard preview">
            <div className="preview-window-bar">
              <div className="preview-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="preview-badge">TaskFlow Workspace</span>
            </div>

            <div className="preview-stats-row">
              <div className="preview-stat-box">
                <div className="preview-stat-label">Active Tasks</div>
                <div className="preview-stat-value">12</div>
              </div>
              <div className="preview-stat-box">
                <div className="preview-stat-label">In Progress</div>
                <div className="preview-stat-value" style={{ color: 'var(--accent-blue)' }}>
                  4
                </div>
              </div>
              <div className="preview-stat-box">
                <div className="preview-stat-label">Completion</div>
                <div className="preview-stat-value" style={{ color: 'var(--success)' }}>
                  78%
                </div>
              </div>
            </div>

            <div className="preview-task-list">
              <div className="preview-task-item">
                <div className="preview-task-left">
                  <span className="preview-check done">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="preview-task-title done">Configure JWT auth &amp; MongoDB</span>
                </div>
                <span className="badge badge-priority-low">Low</span>
              </div>

              <div className="preview-task-item">
                <div className="preview-task-left">
                  <span className="preview-check" />
                  <span className="preview-task-title">Design responsive Kanban workflow</span>
                </div>
                <span className="badge badge-priority-high">High</span>
              </div>

              <div className="preview-task-item">
                <div className="preview-task-left">
                  <span className="preview-check" />
                  <span className="preview-task-title">Review sprint release deadlines</span>
                </div>
                <span className="badge badge-priority-medium">Medium</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="landing-section">
          <div className="section-header">
            <span className="section-eyebrow">Built For Focus</span>
            <h2>Everything you need to stay ahead of every deadline</h2>
            <p>
              Clean workflows without bloat — engineered with React, Express, MongoDB, and
              real-time WebSockets.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="feature-card">
                  <div className={`feature-icon ${item.tone === 'violet' ? 'violet' : ''}`}>
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="workflow" className="landing-section" style={{ paddingTop: '12px' }}>
          <div className="cta-banner">
            <h2>Ready to take control of your daily workflow?</h2>
            <p>
              Create your personal workspace in seconds and start organizing tasks across Pending,
              In Progress, and Completed stages.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn btn-primary btn-lg">
                <span>{isAuthenticated ? 'Open Dashboard' : 'Start Using TaskFlow'}</span>
                <ArrowRight size={17} />
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="btn btn-secondary btn-lg"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.22)' }}
                >
                  <Lock size={16} />
                  <span>Member Login</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="brand-mark" style={{ fontSize: '1rem' }}>
            <span className="brand-icon" style={{ width: '28px', height: '28px', borderRadius: '8px' }}>
              <CheckSquare size={15} />
            </span>
            <span>TASKFLOW</span>
          </div>
          <span>Organize Your Work. Own Your Time.</span>
        </div>
      </footer>
    </div>
  );
}
