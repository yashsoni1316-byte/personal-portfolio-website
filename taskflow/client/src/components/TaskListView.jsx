import { Calendar, Check, CheckCircle2, Clock3, Pencil, Trash2 } from 'lucide-react';
import {
  getDueMeta,
  getPriorityBadgeClass,
} from '../services/dateUtils';

function TaskSection({
  title,
  icon: Icon,
  tasks,
  emptyMessage,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
}) {
  return (
    <section className="list-section-card">
      <div className="list-section-header">
        <h3>
          <Icon size={17} color="var(--accent-blue)" />
          <span>{title}</span>
        </h3>
        <span className="column-count">{tasks.length}</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state" style={{ padding: '28px 16px' }}>
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className="task-list-rows">
          {tasks.map((task) => {
            const isCompleted = task.status === 'Completed';
            const dueMeta = getDueMeta(task);

            return (
              <div key={task._id} className="task-row">
                <div className="task-row-main">
                  <button
                    type="button"
                    className={`complete-toggle-btn ${isCompleted ? 'checked' : ''}`}
                    aria-label={isCompleted ? 'Mark task as pending' : 'Mark task as completed'}
                    onClick={() => onToggleComplete(task)}
                  >
                    <Check size={13} strokeWidth={3} />
                  </button>
                  <div className="task-row-text">
                    <div className={`task-row-title ${isCompleted ? 'completed' : ''}`}>
                      {task.title}
                    </div>
                    {task.description && (
                      <div className="task-row-desc">{task.description}</div>
                    )}
                  </div>
                </div>

                <div>
                  <span className={getPriorityBadgeClass(task.priority)}>{task.priority}</span>
                </div>

                <div>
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

                <div>
                  <span className={`due-chip ${dueMeta.state}`}>
                    <Calendar size={13} />
                    <span>{dueMeta.label}</span>
                  </span>
                </div>

                <div className="task-row-actions">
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
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function TaskListView({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
}) {
  const pendingAndActive = tasks.filter((t) => t.status !== 'Completed');
  const completed = tasks.filter((t) => t.status === 'Completed');

  return (
    <div className="list-sections">
      <TaskSection
        title="Pending & In-Progress Tasks"
        icon={Clock3}
        tasks={pendingAndActive}
        emptyMessage="No pending or in-progress tasks match your current filters."
        onEdit={onEdit}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
        onToggleComplete={onToggleComplete}
      />

      <TaskSection
        title="Completed Tasks"
        icon={CheckCircle2}
        tasks={completed}
        emptyMessage="No completed tasks yet. Finish a task to see it here."
        onEdit={onEdit}
        onDelete={onDelete}
        onStatusChange={onStatusChange}
        onToggleComplete={onToggleComplete}
      />
    </div>
  );
}
