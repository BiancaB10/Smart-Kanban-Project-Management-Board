// Ordered workflow stages used throughout the board and modal form.
export const BOARD_COLUMNS = ['To Do', 'In Progress', 'Testing', 'Completed'];

const today = new Date();

/**
 * Produces an ISO date string offset by a chosen number of days from today.
 * This keeps the demo dataset current each time the application starts fresh.
 */
const shiftDate = (days) => {
  const nextDate = new Date(today);
  nextDate.setDate(today.getDate() + days);
  return nextDate.toISOString().split('T')[0];
};

// Starter dataset used for the first run before any localStorage data exists.
const initialTasks = [
  {
    id: 'task-1',
    title: 'Design onboarding dashboard',
    description:
      'Create a polished dashboard concept showing active projects, delivery milestones, and a quick activity feed.',
    priority: 'High',
    deadline: shiftDate(4),
    category: 'Design',
    status: 'To Do',
  },
  {
    id: 'task-2',
    title: 'Build drag-and-drop board logic',
    description:
      'Implement reusable drag handlers so tasks can move smoothly across each workflow stage.',
    priority: 'High',
    deadline: shiftDate(2),
    category: 'Frontend',
    status: 'In Progress',
  },
  {
    id: 'task-3',
    title: 'Write modal validation tests',
    description:
      'Document modal edge cases and verify the form catches empty titles and past due dates.',
    priority: 'Medium',
    deadline: shiftDate(-2),
    category: 'QA',
    status: 'Testing',
  },
  {
    id: 'task-4',
    title: 'Publish sprint retrospective',
    description:
      'Summarize completed sprint work, delivery blockers, and follow-up improvements for the next iteration.',
    priority: 'Low',
    deadline: shiftDate(-6),
    category: 'Management',
    status: 'Completed',
  },
];

export default initialTasks;
