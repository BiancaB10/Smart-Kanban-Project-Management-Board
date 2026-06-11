/**
 * Provides the interactive controls used to search and narrow the visible task list.
 */
const FilterBar = ({ filters, categories, onFilterChange, onReset }) => (
  <section className="filter-bar">
    <div className="filter-heading">
      <p className="section-kicker">Task Controls</p>
      <h2>Refine the workspace</h2>
      <p>Search by title and narrow the board by priority, category, or current workflow stage.</p>
    </div>

    <div className="filter-grid">
      <label>
        Search by title
        <input
          type="search"
          name="search"
          value={filters.search}
          placeholder="Search tasks"
          onChange={onFilterChange}
        />
      </label>

      <label>
        Priority
        <select name="priority" value={filters.priority} onChange={onFilterChange}>
          <option value="All">All priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>

      <label>
        Category
        <select name="category" value={filters.category} onChange={onFilterChange}>
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        Status
        <select name="status" value={filters.status} onChange={onFilterChange}>
          <option value="All">All statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Testing">Testing</option>
          <option value="Completed">Completed</option>
        </select>
      </label>
    </div>

    <button type="button" className="secondary-button" onClick={onReset}>
      Reset Filters
    </button>
  </section>
);

export default FilterBar;
