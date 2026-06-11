/**
 * Header component that introduces the project and exposes the primary create action.
 */
const Navbar = ({ taskCount, onAddTask }) => (
  <header className="navbar">
    <div className="navbar-copy-block">
      <p className="eyebrow">Professional Development Coursework</p>
      <h1>Smart Kanban Project Management Board</h1>
      <p className="navbar-copy">
        A refined task management interface for planning work, tracking delivery stages, and demonstrating
        React state management, filtering, persistence, and drag-and-drop interaction.
      </p>
    </div>

    <div className="navbar-actions">
      <div className="task-chip">
        <span>Tracked Tasks</span>
        <strong>{taskCount}</strong>
      </div>
      <button type="button" className="primary-button" onClick={onAddTask}>
        Add New Task
      </button>
    </div>
  </header>
);

export default Navbar;
