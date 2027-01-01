import React from 'react';

function TaskItem({ task, onToggleTask, onDeleteTask, busyId }) {
  const isBusy = busyId === task.id;

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label className="task-label">
        <input
          type="checkbox"
          checked={Boolean(task.completed)}
          onChange={() => onToggleTask(task.id, !task.completed)}
          disabled={isBusy}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => onDeleteTask(task.id)}
        disabled={isBusy}
        aria-label={`Delete ${task.title}`}
      >
        {isBusy ? '...' : 'Delete'}
      </button>
    </li>
  );
}

export default TaskItem;
