import { Calendar, Check, Pencil, Trash2 } from 'lucide-react';
import { getDueMeta, getPriorityBadgeClass } from '../services/dateUtils';

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
  onDragStart,
}) {
  const isCompleted = task.status === 'Completed';
  const dueMeta = getDueMeta(task);

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task._id)}
    >
      <div className="task-card-top">
        <span className={getPriorityBadgeClass(task.priority)}>{task.priority}</span>
        <div className="task-card-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={`Edit ${task.title}`}
            onClick={() => onEdit(task)}
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            className="icon-btn danger"
            aria-label={`Delete ${task.title}`}
            onClick={() => onDelete(task)}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="task-card-title-row">
        <button
          type="button"
          className={`complete-toggle-btn ${isCompleted ? 'checked' : ''}`}
          aria-label={isCompleted ? 'Mark task as pending' : 'Mark task as completed'}
          onClick={() => onToggleComplete(task)}
        >
          <Check size={13} strokeWidth={3} />
        </button>
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className={`task-card-title ${isCompleted ? 'completed' : ''}`}>
            {task.title}
          </div>
        </div>
      </div>

      {task.description && <p className="task-card-desc">{task.description}</p>}

      <div className="task-card-footer">
        <span className={`due-chip ${dueMeta.state}`}>
          <Calendar size={13} />
          <span>{dueMeta.label}</span>
        </span>

        <select
          className="inline-status-select"
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}
