import initialTasks from '../data/initialTasks';

// Browser storage key used to persist the task collection between sessions.
const STORAGE_KEY = 'smart-kanban-board-tasks';

/**
 * Loads tasks from localStorage.
 * Falls back to the initial demo data when storage is empty or invalid.
 */
export const loadTasks = () => {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return initialTasks;
    }

    const parsedTasks = JSON.parse(savedTasks);
    return Array.isArray(parsedTasks) && parsedTasks.length ? parsedTasks : initialTasks;
  } catch (error) {
    console.error('Unable to load tasks from localStorage.', error);
    return initialTasks;
  }
};

/**
 * Saves the latest task array to localStorage.
 */
export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Unable to save tasks to localStorage.', error);
  }
};
