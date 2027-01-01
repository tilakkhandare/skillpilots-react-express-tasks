const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let nextId = 4;
let tasks = [
  {
    id: 1,
    title: 'Bootstrap React project with create-react-app',
    completed: true,
    createdAt: new Date(Date.now() - 3600 * 1000 * 4).toISOString()
  },
  {
    id: 2,
    title: 'Connect useEffect hook to GET /api/tasks',
    completed: false,
    createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString()
  },
  {
    id: 3,
    title: 'Add delete and toggle endpoints in Express',
    completed: false,
    createdAt: new Date(Date.now() - 3600 * 1000).toISOString()
  }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// List all tasks
app.get('/api/tasks', (req, res) => {
  res.json({ tasks });
});

// Create a new task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body || {};
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.unshift(newTask);
  return res.status(201).json({ task: newTask });
});

// Toggle completed state
app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  if (typeof req.body?.completed === 'boolean') {
    task.completed = req.body.completed;
  } else {
    task.completed = !task.completed;
  }

  if (typeof req.body?.title === 'string' && req.body.title.trim()) {
    task.title = req.body.title.trim();
  }

  return res.json({ task });
});

// Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const [deleted] = tasks.splice(index, 1);
  return res.json({ deleted });
});

app.listen(PORT, () => {
  console.log(`Express Task API running on http://localhost:${PORT}`);
});
