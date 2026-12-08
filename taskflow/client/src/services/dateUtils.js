export const getLocalTodayKey = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const toDateInputValue = (value) => {
  if (!value) return '';
  return new Date(value).toISOString().slice(0, 10);
};

export const formatDate = (value) => {
  if (!value) return 'No due date';
  const isoDate = new Date(value).toISOString().slice(0, 10);
  const [year, month, day] = isoDate.split('-').map(Number);
  const localDate = new Date(year, month - 1, day);
  return localDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatDateTime = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const getDueMeta = (task) => {
  if (!task?.dueDate) {
    return { label: 'No due date', state: 'none' };
  }

  const dueKey = new Date(task.dueDate).toISOString().slice(0, 10);
  const todayKey = getLocalTodayKey();
  const formatted = formatDate(task.dueDate);

  if (task.status === 'Completed') {
    return { label: formatted, state: 'none' };
  }

  if (dueKey < todayKey) {
    return { label: `Overdue · ${formatted}`, state: 'overdue' };
  }

  if (dueKey === todayKey) {
    return { label: 'Due Today', state: 'today' };
  }

  return { label: formatted, state: 'upcoming' };
};

export const getPriorityBadgeClass = (priority) => {
  if (priority === 'High') return 'badge badge-priority-high';
  if (priority === 'Low') return 'badge badge-priority-low';
  return 'badge badge-priority-medium';
};

export const getStatusBadgeClass = (status) => {
  if (status === 'Completed') return 'badge badge-status-completed';
  if (status === 'In Progress') return 'badge badge-status-progress';
  return 'badge badge-status-pending';
};

export const getInitials = (fullName = '') => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};
