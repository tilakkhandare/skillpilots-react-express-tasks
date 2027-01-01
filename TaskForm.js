import React, { useState } from 'react';

function TaskForm({ onAddTask, disabled }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || submitting || disabled) return;

    try {
      setSubmitting(true);
      await onAddTask(trimmed);
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting || disabled}
        aria-label="New task title"
      />
      <button
        type="submit"
        className="btn btn-primary"
        disabled={!title.trim() || submitting || disabled}
      >
        {submitting ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
}

export default TaskForm;
