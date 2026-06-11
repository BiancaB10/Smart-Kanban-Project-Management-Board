import { useEffect, useState } from 'react';
import { BOARD_COLUMNS } from '../data/initialTasks';

// Starting values for a brand-new task created from the modal.
const emptyFormState = {
  title: '',
  description: '',
  priority: 'Medium',
  deadline: '',
  category: '',
  status: 'To Do',
};

// Returns today's date in the format required by the HTML date input.
const getToday = () => new Date().toISOString().split('T')[0];

/**
 * Modal form used for both creating and editing tasks.
 * It validates input before passing sanitized data back to the parent component.
 */
const TaskModal = ({ isOpen, task, onClose, onSave }) => {
  const [formData, setFormData] = useState(emptyFormState);
  const [errors, setErrors] = useState({});

  // Populates the form with the selected task or resets it for create mode.
  useEffect(() => {
    if (task) {
      setFormData(task);
      setErrors({});
      return;
    }

    setFormData({
      ...emptyFormState,
      deadline: getToday(),
    });
    setErrors({});
  }, [task, isOpen]);

  if (!isOpen) {
    return null;
  }

  // Validates the required fields and stores any user-facing error messages.
  const validateForm = () => {
    const nextErrors = {};
    const trimmedTitle = formData.title.trim();
    const trimmedCategory = formData.category.trim();
    const selectedDate = new Date(formData.deadline);

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a task title.';
    }

    if (Number.isNaN(selectedDate.getTime())) {
      nextErrors.deadline = 'Please choose a valid deadline.';
    }

    if (!trimmedCategory) {
      nextErrors.category = 'Please enter a category.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Syncs each input control with the local form state.
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  // Prevents invalid submissions and returns trimmed data to the parent component.
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSave({
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category.trim(),
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal-card" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="eyebrow">{task ? 'Update Task' : 'Create Task'}</p>
            <h2>{task ? 'Edit task details' : 'Add a new task'}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close modal">
            &times;
          </button>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe the task scope and expected outcome"
            />
          </label>

          <div className="form-grid">
            <label>
              Priority
              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>

            <label>
              Deadline
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
              />
              {errors.deadline && <span className="error-text">{errors.deadline}</span>}
            </label>

            <label>
              Category
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Frontend"
              />
              {errors.category && <span className="error-text">{errors.category}</span>}
            </label>

            <label>
              Status
              <select name="status" value={formData.status} onChange={handleChange}>
                {BOARD_COLUMNS.map((column) => (
                  <option key={column} value={column}>
                    {column}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              {task ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
