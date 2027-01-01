import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onDeleteTask, busyId }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        No tasks yet. Add your first task above to test the Express API.
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
          busyId={busyId}
        />
      ))}
    </ul>
  );
}

export default TaskList;
