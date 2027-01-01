# SkillPilots Task Manager (React + Express API)

Implements the SkillPilots task:
- Build a React app that fetches tasks from the Express API and allows adding new tasks.
- Components for listing tasks, adding a task, and deleting a task (plus toggling completion), calling the corresponding REST endpoints.
- State managed with `useState` and API updates fetched with `useEffect`.

## Project Structure

- `backend/server.js` — Express API (`GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`)
- `frontend/src/App.js` — Main app with `useState` and `useEffect`
- `frontend/src/api.js` — Fetch wrappers for Express endpoints
- `frontend/src/components/TaskForm.js` — Add task form
- `frontend/src/components/TaskList.js` — Task list container
- `frontend/src/components/TaskItem.js` — Individual task row with toggle & delete

## Run Locally

### 1. Start the Express API
```bash
cd backend
npm install
npm start
```
Runs on `http://localhost:5000`.

### 2. Start the React app
```bash
cd frontend
npm install
npm start
```
Runs on `http://localhost:3000` (proxying `/api` to `http://localhost:5000`).
