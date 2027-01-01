const API_BASE = process.env.REACT_APP_API_URL || '';

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function fetchTasks() {
  const res = await fetch(`${API_BASE}/api/tasks`);
  const data = await parseResponse(res);
  return data.tasks || [];
}

export async function createTask(title) {
  const res = await fetch(`${API_BASE}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  const data = await parseResponse(res);
  return data.task;
}

export async function toggleTask(id, completed) {
  const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  const data = await parseResponse(res);
  return data.task;
}

export async function deleteTask(id) {
  const res = await fetch(`${API_BASE}/api/tasks/${id}`, {
    method: 'DELETE'
  });
  const data = await parseResponse(res);
  return data.deleted;
}
