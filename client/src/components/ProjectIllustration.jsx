import { useState } from 'react';
import {
  Gamepad2,
  Cpu,
  MonitorPlay,
  MapPin,
  Activity,
  HeartPulse,
  Layers,
} from 'lucide-react';

const THEME_CONFIG = {
  gamebridge: {
    variant: 'art-gamebridge',
    label: 'Apple Silicon • Wine / Metal',
    Icon: Gamepad2,
  },
  macora: {
    variant: 'art-macora',
    label: 'macOS Super-App • NOVA AI',
    Icon: Cpu,
  },
  pibox: {
    variant: 'art-pibox',
    label: 'Zero-Copy Metal • Capture',
    Icon: MonitorPlay,
  },
  smarttrip: {
    variant: 'art-smarttrip',
    label: 'Flask • Itinerary Engine',
    Icon: MapPin,
  },
  healthcare: {
    variant: 'art-healthcare',
    label: 'PCA • Decision Trees',
    Icon: Activity,
  },
  lifelink: {
    variant: 'art-lifelink',
    label: 'React • Flask • Triage',
    Icon: HeartPulse,
  },
  portfolio: {
    variant: 'art-portfolio',
    label: 'MERN • REST Architecture',
    Icon: Layers,
  },
};

export default function ProjectIllustration({ project, size = 'card' }) {
  const [imgError, setImgError] = useState(false);
  const config = THEME_CONFIG[project?.illustration] || THEME_CONFIG.portfolio;
  const { Icon } = config;

  if (project?.thumbnail && !imgError) {
    return (
      <div className={`project-visual ${size === 'detail' ? 'project-visual-detail' : ''}`}>
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          className="project-thumbnail-img"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`project-visual ${config.variant} ${
        size === 'detail' ? 'project-visual-detail' : ''
      }`}
      aria-hidden="true"
    >
      <div className="art-grid-overlay" />
      <div className="art-orb art-orb-one" />
      <div className="art-orb art-orb-two" />
      <div className="art-ring" />
      <div className="art-lines">
        <span />
        <span />
        <span />
      </div>
      <div className="art-center-badge">
        <Icon size={size === 'detail' ? 30 : 22} />
      </div>
      <span className="art-caption">{config.label}</span>
    </div>
  );
}
