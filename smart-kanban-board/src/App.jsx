import { useEffect, useMemo, useState } from 'react';
import Board from './components/Board';
import FilterBar from './components/FilterBar';
import Navbar from './components/Navbar';
import StatsPanel from './components/StatsPanel';
import TaskModal from './components/TaskModal';
import { loadTasks, saveTasks } from './utils/storage';

// Default filter state used on initial render and whenever the user resets the controls.
const defaultFilters = {
  search: '',
  priority: 'All',
  category: 'All',
  status: 'All',
};

/**
 * Main application component.
 * It owns the task list, filtering state, modal state, and drag-and-drop workflow state.
 */
const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [activeColumn, setActiveColumn] = useState('');

  // Loads persisted tasks once when the application starts.
  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  // Persists the task list whenever it changes.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Builds a sorted list of unique categories for the filter dropdown.
  const categories = useMemo(() => {
    const allCategories = tasks.map((task) => task.category).filter(Boolean);
    return [...new Set(allCategories)].sort((first, second) => first.localeCompare(second));
  }, [tasks]);

  // Produces the task list that matches the active search and select filters.
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchesPriority = filters.priority === 'All' || task.priority === filters.priority;
      const matchesCategory = filters.category === 'All' || task.category === filters.category;
      const matchesStatus = filters.status === 'All' || task.status === filters.status;

      return matchesSearch && matchesPriority && matchesCategory && matchesStatus;
    });
  }, [filters, tasks]);

  // Calculates high-level board metrics for the summary cards.
  const stats = useMemo(() => {
    const today = new Date().setHours(0, 0, 0, 0);

    return {
      total: tasks.length,
      completed: tasks.filter((task) => task.status === 'Completed').length,
      highPriority: tasks.filter((task) => task.priority === 'High').length,
      overdue: tasks.filter(
        (task) => task.status !== 'Completed' && new Date(task.deadline).setHours(0, 0, 0, 0) < today,
      ).length,
    };
  }, [tasks]);

  // Opens the modal in create mode by clearing the previously selected task.
  const openCreateModal = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  // Opens the modal in edit mode for the chosen task.
  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  // Closes the modal and resets any active selection.
  const closeModal = () => {
    setSelectedTask(null);
    setIsModalOpen(false);
  };

  // Creates a new task or updates an existing one based on the current modal mode.
  const handleSaveTask = (taskData) => {
    if (selectedTask) {
      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === selectedTask.id ? { ...task, ...taskData } : task)),
      );
    } else {
      setTasks((currentTasks) => [
        {
          ...taskData,
          id: `task-${Date.now()}`,
        },
        ...currentTasks,
      ]);
    }

    closeModal();
  };

  // Removes a task permanently from the board.
  const handleDeleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  // Updates the relevant filter field when the user edits a control.
  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  // Restores the filter controls to their default values.
  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  // Stores the dragged task id so a later drop can update that task.
  const handleDragStart = (taskId) => {
    setDraggedTaskId(taskId);
  };

  // Moves the dragged task into the target status column and briefly highlights that column.
  const handleDropTask = (nextStatus) => {
    if (!draggedTaskId) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === draggedTaskId ? { ...task, status: nextStatus } : task)),
    );
    setDraggedTaskId(null);
    setActiveColumn(nextStatus);

    window.setTimeout(() => {
      setActiveColumn('');
    }, 250);
  };

  return (
    <div className="app-shell">
      <div className="background-mesh" />
      <div className="background-orb background-orb-one" />
      <div className="background-orb background-orb-two" />
      <div className="background-orb background-orb-three" />

      <main className="app-container">
        <Navbar taskCount={tasks.length} onAddTask={openCreateModal} />
        <StatsPanel stats={stats} />
        <FilterBar
          filters={filters}
          categories={categories}
          onFilterChange={handleFilterChange}
          onReset={resetFilters}
        />
        <Board
          tasks={filteredTasks}
          onEditTask={openEditModal}
          onDeleteTask={handleDeleteTask}
          onDropTask={handleDropTask}
          onDragStart={handleDragStart}
          activeColumn={activeColumn}
        />
      </main>

      <TaskModal
        isOpen={isModalOpen}
        task={selectedTask}
        onClose={closeModal}
        onSave={handleSaveTask}
      />
    </div>
  );
};

export default App;
