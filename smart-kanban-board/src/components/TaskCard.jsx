/**
 * Individual task card with summary data and task-level actions.
 */
const TaskCard = ({ task, onEdit, onDelete, onDragStart }) => {
  // Marks unfinished tasks as overdue when the deadline is earlier than today.
  const isOverdue =
    task.status !== 'Completed' && new Date(task.deadline).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);

  return (
    <article
      className={`task-card priority-${task.priority.toLowerCase()}`}
      draggable
      onDragStart={() => onDragStart(task.id)}
    >
      <div className="task-card-top">
        <span className="priority-pill">{task.priority} Priority</span>
        {isOverdue && <span className="overdue-pill">Overdue</span>}
      </div>

      <div className="task-card-body">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>

      <dl className="task-meta">
        <div>
          <dt>Deadline</dt>
          <dd>{task.deadline}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{task.category}</dd>
        </div>
      </dl>

      <div className="task-card-actions">
        <button type="button" className="ghost-button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="ghost-button danger-button" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
