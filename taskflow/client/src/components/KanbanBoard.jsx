import { useState } from 'react';
import { ClipboardList } from 'lucide-react';
import TaskCard from './TaskCard';

const COLUMNS = [
  { key: 'Pending', label: 'Pending', dotClass: 'pending' },
  { key: 'In Progress', label: 'In Progress', dotClass: 'progress' },
  { key: 'Completed', label: 'Completed', dotClass: 'completed' },
];

export default function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
}) {
  const [dragOverCol, setDragOverCol] = useState(null);

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    setDragOverCol(null);
    const taskId = e.dataTransfer.getData('text/plain');
    if (!taskId) return;

    const task = tasks.find((item) => item._id === taskId);
    if (task && task.status !== targetStatus) {
      onStatusChange(taskId, targetStatus);
    }
  };

  return (
    <div className="kanban-grid">
      {COLUMNS.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.key);

        return (
          <section
            key={column.key}
            className={`kanban-column ${dragOverCol === column.key ? 'drag-over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              if (dragOverCol !== column.key) setDragOverCol(column.key);
            }}
            onDragLeave={() => setDragOverCol(null)}
            onDrop={(e) => handleDrop(e, column.key)}
          >
            <div className="kanban-column-header">
              <div className="kanban-column-title">
                <span className={`column-dot ${column.dotClass}`} />
                <span>{column.label}</span>
              </div>
              <span className="column-count">{columnTasks.length}</span>
            </div>

            <div className="kanban-cards">
              {columnTasks.length === 0 ? (
                <div className="empty-state" style={{ padding: '24px 12px' }}>
                  <span className="empty-state-icon">
                    <ClipboardList size={20} />
                  </span>
                  <p>No {column.label.toLowerCase()} tasks</p>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    onToggleComplete={onToggleComplete}
                    onDragStart={handleDragStart}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
