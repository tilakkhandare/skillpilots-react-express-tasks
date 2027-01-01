import React, { useCallback, useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { createTask, deleteTask, fetchTasks, toggleTask } from './api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);

  const loadTasks = useCallback(async () => {
    try {
      setError('');
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks from Express API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAddTask = async (title) => {
    try {
      setError('');
      const created = await createTask(title);
      setTasks((prev) => [created, ...prev]);
    } catch (err) {
      setError(err.message || 'Failed to add task.');
      throw err;
    }
  };

  const handleToggleTask = async (id, completed) => {
    try {
      setError('');
      setBusyId(id);
      const updated = await toggleTask(id, completed);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message || 'Failed to update task.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      setBusyId(id);
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete task.');
    } finally {
      setBusyId(null);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app-shell">
      <div className="card">
        <header className="card-header">
          <div>
            <h1>Task Manager</h1>
            <p className="subtitle">React + Express REST API Integration</p>
          </div>
          <div className="stats">
            {completedCount} / {tasks.length} done
          </div>
        </header>

        <TaskForm onAddTask={handleAddTask} disabled={loading} />

        {error && (
          <div className="alert" role="alert">
            <span>{error}</span>
            <button type="button" className="btn-link" onClick={loadTasks}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            busyId={busyId}
          />
        )}
      </div>
    </div>
  );
}

export default App;
