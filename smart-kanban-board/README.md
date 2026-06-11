# Smart Kanban Project Management Board

## Project Overview

Smart Kanban Project Management Board is a Level 5 Computing mini-project built as a professional frontend portfolio piece. The application simulates a modern project delivery board where users can create, organise, search, filter, edit, and track tasks across a structured workflow using a responsive React interface.

## Skills Gap Addressed

This project was designed to address the following development gap:

> Limited experience building advanced interactive React applications with drag-and-drop functionality, component-based architecture, state management, filtering, and local data persistence.

The finished solution demonstrates growth in these areas by combining reusable React components, drag-and-drop task movement, dashboard statistics, form validation, and `localStorage` persistence in one cohesive application.

## Features

- Four workflow columns: `To Do`, `In Progress`, `Testing`, and `Completed`
- Create, edit, delete, and move tasks across the board
- Drag-and-drop interaction for workflow progression
- Rich task data including title, description, priority, deadline, category, and status
- Search by task title
- Filters for priority, category, and status
- Statistics panel showing total, completed, high-priority, and overdue tasks
- Persistent task storage using browser `localStorage`
- User-friendly modal form with validation and clear error messages
- Responsive dashboard layout for mobile, tablet, and desktop screens

## Technologies Used

- React
- Vite
- JavaScript (ES modules)
- CSS
- Browser `localStorage`

## Installation Instructions

1. Open a terminal in the `smart-kanban-board` folder.
2. Run `npm install`
3. Run `npm run dev`
4. Open the local Vite development URL shown in the terminal.

## Testing Summary

The project was reviewed against the required mini-project specification and includes:

- Component-based React structure
- Hook-based state management with `useState`, `useEffect`, and derived state with `useMemo`
- Drag-and-drop workflow movement across all Kanban stages
- Filtering and search behaviour across the task dataset
- `localStorage` save and load support
- Deadline and empty-title validation inside the task modal
- Responsive styling for different viewport sizes

If working in a fresh environment, run `npm install` followed by `npm run dev` to confirm the application boots correctly with Vite.

## Future Improvements

- Add task assignees and avatars for team collaboration scenarios
- Introduce due-date reminders and notification banners
- Support task sorting by deadline or priority
- Add unit and integration tests with Vitest and React Testing Library
- Create a dark theme toggle and accessibility preference settings
