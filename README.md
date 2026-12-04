# Portfolio application

A React + Vite portfolio frontend backed by the Express/MongoDB API in `backend/`.

## Run locally

1. Install frontend dependencies with `npm install`.
2. Copy `backend/.env.example` to `backend/.env` and set a valid `MONGODB_URI` (never commit credentials).
3. Install and start the API: `cd backend && npm install && npm run dev` (defaults to `http://localhost:3000`).
4. In a separate terminal, start the frontend from the repository root: `npm run dev` (defaults to `http://localhost:5173`).
5. The frontend defaults to `http://localhost:3000/api`. For another API URL, set `VITE_API_URL` in a root `.env` file, for example `VITE_API_URL=https://your-api.example.com/api`.

## Admin CRUD

Open `/admin` or use **Admin Dashboard** in the navigation. The dashboard links to CRUD screens for users, projects, services, and references. All list, create, update, and delete requests use the Express API and MongoDB; public projects/services/references are also loaded from that API. The user password is required only when creating an account and is never displayed or re-sent on edit.

The existing API is currently unauthenticated, as requested for this assignment stage. Do not expose the admin UI/API with private data until authentication and authorization are added. Configure the deployed frontend's `VITE_API_URL` to point to a deployed backend and configure the backend's database and CORS settings for the deployment.

## Quality checks

Run `npm run build` and `npm run lint` from the repository root. Start the backend with a valid MongoDB connection to exercise end-to-end CRUD.
