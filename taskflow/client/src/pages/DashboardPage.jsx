import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  ListChecks,
  Loader2,
  TrendingUp,
} from 'lucide-react';
import AppLayout from '../components/AppLayout';
import StatCard from '../components/StatCard';
import TaskModal from '../components/TaskModal';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../context/ToastContext';
import { extractErrorMessage, tasksAPI } from '../services/api';
import {
  getDueMeta,
  getPriorityBadgeClass,
  getStatusBadgeClass,
} from '../services/dateUtils';

const EMPTY_STATS = {
  totalTasks: 0,
  pendingTasks: 0,
  inProgressTasks: 0,
  completedTasks: 0,
  overdueTasks: 0,
  completionPercentage: 0,
  recentTasks: [],
  upcomingDeadlines: [],
};

export default function DashboardPage() {
  const { user } = useAuth();
  const { socket } = useSocket();
  const { showToast } = useToast();

  const [stats, setStats] = useState(EMPTY_STATS);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchStats = useCallback(async () => {
    try {
      const res = await tasksAPI.getStats();
      setStats(res.stats || EMPTY_STATS);
    } catch (err) {
      showToast(extractErrorMessage(err, 'Failed to load dashboard metrics'), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    if (!socket) return undefined;

    const handleRealtimeStats = (payload) => {
      if (payload?.stats) {
        setStats(payload.stats);
      } else {
        fetchStats();
      }
    };

    socket.on('task:created', handleRealtimeStats);
    socket.on('task:updated', handleRealtimeStats);
    socket.on('task:deleted', handleRealtimeStats);

    return () => {
      socket.off('task:created', handleRealtimeStats);
      socket.off('task:updated', handleRealtimeStats);
      socket.off('task:deleted', handleRealtimeStats);
    };
  }, [socket, fetchStats]);

  const handleSaveTask = async (payload) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        const res = await tasksAPI.update(editingTask._id, payload);
        if (res.stats) setStats(res.stats);
        showToast('Task updated successfully');
      } else {
        const res = await tasksAPI.create(payload);
        if (res.stats) setStats(res.stats);
        showToast('Task created successfully');
      }
      setModalOpen(false);
      setEditingTask(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    try {
      const res = await tasksAPI.updateStatus(task._id, nextStatus);
      if (res.stats) setStats(res.stats);
      showToast(
        nextStatus === 'Completed' ? 'Task marked as completed' : 'Task moved back to pending'
      );
    } catch (err) {
      showToast(extractErrorMessage(err, 'Could not update task status'), 'error');
    }
  };

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <AppLayout
      title="Dashboard"
      onNewTask={() => {
        setEditingTask(null);
        setModalOpen(true);
      }}
    >
      <section className="welcome-banner">
        <div>
          <h1>Welcome back, {user?.fullName?.split(' ')[0] || 'there'}</h1>
          <p>
            {todayLabel} &mdash; Track your active priorities and upcoming deadlines at a glance.
          </p>
        </div>
        <Link to="/tasks" className="btn btn-secondary">
          <span>Open Task Board</span>
          <ArrowRight size={16} />
        </Link>
      </section>

      {loading ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-muted)' }}>Loading dashboard analytics...</p>
        </div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Task statistics">
            <StatCard label="Total Tasks" value={stats.totalTasks} icon={Layers} tone="blue" />
            <StatCard label="Pending" value={stats.pendingTasks} icon={Clock} tone="slate" />
            <StatCard
              label="In Progress"
              value={stats.inProgressTasks}
              icon={Loader2}
              tone="violet"
            />
            <StatCard
              label="Completed"
              value={stats.completedTasks}
              icon={CheckCircle2}
              tone="green"
            />
            <StatCard label="Overdue" value={stats.overdueTasks} icon={AlertCircle} tone="red" />
            <StatCard
              label="Completion Rate"
              value={`${stats.completionPercentage}%`}
              icon={TrendingUp}
              tone="blue"
              progress={stats.completionPercentage}
            />
          </section>

          <section className="dashboard-panels">
            <div className="panel-card">
              <div className="panel-header">
                <h2>
                  <ListChecks size={18} color="var(--accent-blue)" />
                  <span>Recent Tasks</span>
                </h2>
                <Link to="/tasks" className="btn btn-ghost btn-sm">
                  View all
                </Link>
              </div>
              <div className="panel-body">
                {stats.recentTasks.length === 0 ? (
                  <div className="empty-state">
                    <p>No tasks created yet. Click &ldquo;New Task&rdquo; to get started.</p>
                  </div>
                ) : (
                  stats.recentTasks.map((task) => {
                    const isCompleted = task.status === 'Completed';
                    return (
                      <div key={task._id} className="mini-task-row">
                        <div className="mini-task-main">
                          <button
                            type="button"
                            className={`complete-toggle-btn ${isCompleted ? 'checked' : ''}`}
                            aria-label={
                              isCompleted ? 'Mark task as pending' : 'Mark task as completed'
                            }
                            onClick={() => handleToggleComplete(task)}
                          >
                            <Check size={13} strokeWidth={3} />
                          </button>
                          <button
                            type="button"
                            className={`mini-task-title ${isCompleted ? 'completed' : ''}`}
                            style={{ textAlign: 'left' }}
                            onClick={() => {
                              setEditingTask(task);
                              setModalOpen(true);
                            }}
                          >
                            {task.title}
                          </button>
                        </div>

                        <div className="mini-task-meta">
                          <span className={getPriorityBadgeClass(task.priority)}>
                            {task.priority}
                          </span>
                          <span className={getStatusBadgeClass(task.status)}>{task.status}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <div className="panel-card">
              <div className="panel-header">
                <h2>
                  <CalendarClock size={18} color="var(--accent-violet)" />
                  <span>Upcoming Deadlines</span>
                </h2>
                <Link to="/tasks" className="btn btn-ghost btn-sm">
                  Manage
                </Link>
              </div>
              <div className="panel-body">
                {stats.upcomingDeadlines.length === 0 ? (
                  <div className="empty-state">
                    <p>No upcoming deadlines on active tasks.</p>
                  </div>
                ) : (
                  stats.upcomingDeadlines.map((task) => {
                    const dueMeta = getDueMeta(task);
                    return (
                      <div key={task._id} className="mini-task-row">
                        <div className="mini-task-main">
                          <button
                            type="button"
                            className="mini-task-title"
                            style={{ textAlign: 'left' }}
                            onClick={() => {
                              setEditingTask(task);
                              setModalOpen(true);
                            }}
                          >
                            {task.title}
                          </button>
                        </div>
                        <div className="mini-task-meta">
                          <span className={`due-chip ${dueMeta.state}`}>{dueMeta.label}</span>
                          <span className={getPriorityBadgeClass(task.priority)}>
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </section>
        </>
      )}

      <TaskModal
        isOpen={modalOpen}
        task={editingTask}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
        submitting={submitting}
      />
    </AppLayout>
  );
}
