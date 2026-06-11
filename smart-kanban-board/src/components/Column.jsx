import TaskCard from './TaskCard';

/**
 * Renders a single workflow column and accepts dropped tasks for status changes.
 */
const Column = ({ title, tasks, onEditTask, onDeleteTask, onDropTask, onDragStart, isActive }) => (
  <section
    className={`board-column ${isActive ? 'board-column-active' : ''}`}
    onDragOver={(event) => event.preventDefault()}
    onDrop={() => onDropTask(title)}
  >
    <header className="column-header">
      <div>
        <p className="column-kicker">Stage</p>
        <h2>{title}</h2>
      </div>
      <span className="column-count">{tasks.length}</span>
    </header>

    <div className="column-body">
      {tasks.length ? (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onDragStart={onDragStart}
          />
        ))
      ) : (
        <div className="empty-column">
          <p>Drop a task here to move it into {title.toLowerCase()}.</p>
        </div>
      )}
    </div>
  </section>
);

export default Column;
