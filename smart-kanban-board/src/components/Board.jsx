import { BOARD_COLUMNS } from '../data/initialTasks';
import Column from './Column';

/**
 * Splits the filtered task list into workflow columns using the predefined board stages.
 */
const Board = ({ tasks, onEditTask, onDeleteTask, onDropTask, onDragStart, activeColumn }) => (
  <section className="board-section">
    <div className="board-section-header">
      <p className="section-kicker">Workflow Board</p>
      <h2>Track delivery across each project stage</h2>
    </div>

    <div className="board-grid">
      {BOARD_COLUMNS.map((column) => (
        <Column
          key={column}
          title={column}
          tasks={tasks.filter((task) => task.status === column)}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onDropTask={onDropTask}
          onDragStart={onDragStart}
          isActive={activeColumn === column}
        />
      ))}
    </div>
  </section>
);

export default Board;
