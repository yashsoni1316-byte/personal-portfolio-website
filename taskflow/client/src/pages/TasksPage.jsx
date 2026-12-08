import { useCallback, useEffect, useState } from 'react';
import { Kanban, List, Plus, Search } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import ConfirmModal from '../components/ConfirmModal';
import KanbanBoard from '../components/KanbanBoard';
import TaskListView from '../components/TaskListView';
import TaskModal from '../components/TaskModal';
import { useSocket } from '../context/SocketContext';
import { useToast } from '../context/ToastContext';
import { extractErrorMessage, tasksAPI } from '../services/api';

const SORT_OPTIONS = [
  { value: 'dueDate:asc', label: 'Due Date (Earliest)' },
  { value: 'dueDate:desc', label: 'Due Date (Latest)' },
  { value: 'createdAt:desc', label: 'Newest First' },
  { value: 'priority:desc', label: 'Priority (High → Low)' },
];

export default function TasksPage() {
  const { socket } = useSocket();
  const { showToast } = useToast();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortOption, setSortOption] = useState('dueDate:asc');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchTasks = useCallback(async () => {
    const [sortBy, order] = sortOption.split(':');
    try {
      const res = await tasksAPI.getAll({
        search: search.trim(),
        status: statusFilter,
        priority: priorityFilter,
        sortBy,
        order,
      });
      setTasks(res.tasks || []);
    } catch (err) {
      showToast(extractErrorMessage(err, 'Failed to fetch tasks'), 'error');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, priorityFilter, sortOption, showToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks();
    }, 180);
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  useEffect(() => {
    if (!socket) return undefined;

    const refreshOnSocketEvent = () => {
      fetchTasks();
    };

    socket.on('task:created', refreshOnSocketEvent);
    socket.on('task:updated', refreshOnSocketEvent);
    socket.on('task:deleted', refreshOnSocketEvent);

    return () => {
      socket.off('task:created', refreshOnSocketEvent);
      socket.off('task:updated', refreshOnSocketEvent);
      socket.off('task:deleted', refreshOnSocketEvent);
    };
  }, [socket, fetchTasks]);

  const handleSaveTask = async (payload) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        await tasksAPI.update(editingTask._id, payload);
        showToast('Task updated successfully');
      } else {
        await tasksAPI.create(payload);
        showToast('Task created successfully');
      }
      setModalOpen(false);
      setEditingTask(null);
      await fetchTasks();
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await tasksAPI.updateStatus(taskId, newStatus);
      showToast(`Task moved to ${newStatus}`);
      await fetchTasks();
    } catch (err) {
      showToast(extractErrorMessage(err, 'Failed to update task status'), 'error');
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    await handleStatusChange(task._id, nextStatus);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setDeleting(true);
    try {
      await tasksAPI.remove(taskToDelete._id);
      showToast('Task deleted');
      setTaskToDelete(null);
      await fetchTasks();
    } catch (err) {
      showToast(extractErrorMessage(err, 'Failed to delete task'), 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AppLayout
      title="Tasks & Board"
      onNewTask={() => {
        setEditingTask(null);
        setModalOpen(true);
      }}
    >
      <section className="tasks-toolbar" aria-label="Task filters and controls">
        <div className="toolbar-filters">
          <div className="search-box">
            <Search size={16} />
            <input
              type="search"
              className="form-input"
              placeholder="Search tasks by title or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search tasks"
            />
          </div>

          <select
            className="form-select filter-select"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            className="form-select filter-select"
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

          <select
            className="form-select filter-select"
            aria-label="Sort tasks"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div className="view-switcher" role="group" aria-label="Task view mode">
            <button
              type="button"
              className={`view-switch-btn ${viewMode === 'kanban' ? 'active' : ''}`}
              onClick={() => setViewMode('kanban')}
            >
              <Kanban size={15} />
              <span>Board</span>
            </button>
            <button
              type="button"
              className={`view-switch-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List size={15} />
              <span>List</span>
            </button>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
          <div className="spinner" style={{ margin: '0 auto 12px' }} />
          <p style={{ color: 'var(--text-muted)' }}>Loading your tasks...</p>
        </div>
      ) : tasks.length === 0 && !search && statusFilter === 'All' && priorityFilter === 'All' ? (
        <div className="card empty-state" style={{ padding: '54px 20px' }}>
          <h3>Your workspace is clear</h3>
          <p>Create your first task to start organizing work across Pending, In Progress, and Completed.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setEditingTask(null);
              setModalOpen(true);
            }}
          >
            <Plus size={16} />
            <span>Create First Task</span>
          </button>
        </div>
      ) : viewMode === 'kanban' ? (
        <KanbanBoard
          tasks={tasks}
          onEdit={(task) => {
            setEditingTask(task);
            setModalOpen(true);
          }}
          onDelete={(task) => setTaskToDelete(task)}
          onStatusChange={handleStatusChange}
          onToggleComplete={handleToggleComplete}
        />
      ) : (
        <TaskListView
          tasks={tasks}
          onEdit={(task) => {
            setEditingTask(task);
            setModalOpen(true);
          }}
          onDelete={(task) => setTaskToDelete(task)}
          onStatusChange={handleStatusChange}
          onToggleComplete={handleToggleComplete}
        />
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

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={
          taskToDelete
            ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`
            : ''
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
        loading={deleting}
      />
    </AppLayout>
  );
}
