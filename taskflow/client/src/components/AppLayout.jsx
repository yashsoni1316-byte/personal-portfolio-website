import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  LayoutDashboard,
  ListTodo,
  UserCog,
  LogOut,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { getInitials } from '../services/dateUtils';

export default function AppLayout({ title, onNewTask, children }) {
  const { user, logout } = useAuth();
  const { isConnected } = useSocket();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <NavLink to="/dashboard" className="brand-mark" onClick={() => setSidebarOpen(false)}>
            <span className="brand-icon">
              <CheckSquare size={18} />
            </span>
            <span>TASKFLOW</span>
          </NavLink>
          <button
            type="button"
            className="icon-btn sidebar-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Workspace</span>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <ListTodo size={18} />
            <span>Tasks &amp; Board</span>
          </NavLink>

          <span className="sidebar-section-label">Account</span>
          <NavLink
            to="/profile"
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <UserCog size={18} />
            <span>Profile &amp; Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-chip">
            <div className="user-avatar">{getInitials(user?.fullName)}</div>
            <div className="sidebar-user-meta">
              <div className="sidebar-user-name">{user?.fullName || 'User'}</div>
              <div className="sidebar-user-email">{user?.email}</div>
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <h1 className="topbar-title">{title}</h1>
          </div>

          <div className="topbar-right">
            <div
              className={`sync-pill ${isConnected ? 'live' : ''}`}
              title={isConnected ? 'Real-time Socket.IO sync active' : 'API sync mode'}
            >
              <span className="sync-dot" />
              <span className="sync-pill-text">
                {isConnected ? 'Live Sync' : 'Synced'}
              </span>
            </div>

            {onNewTask && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onNewTask}>
                <Plus size={16} />
                <span>New Task</span>
              </button>
            )}
          </div>
        </header>

        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
