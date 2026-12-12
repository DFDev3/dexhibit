# Dexhibit

A portfolio site for showing off projects: a public gallery of project cards, with detail pages and an admin dashboard to manage them.

> **Status:** early work in progress. The backend serves the project list from PostgreSQL and the frontend renders it as a gallery. Login, project details and the admin dashboard are started but not finished.

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express 5, TypeScript |
| Database | PostgreSQL (`pg`) |
| Auth (planned) | JWT, bcrypt |

## Project Structure

```
backend/src/
  config/db.ts       PostgreSQL connection
  models/            queries
  controllers/       request handlers
  routes/            GET /api/projects
frontend/src/pages/
  Home.tsx           project gallery
  ProjectDetail.tsx  single project
  Login.tsx, AdminDashboard.tsx
```

## Running Locally

Requirements: Node.js 20+ and a PostgreSQL database with a `projects` table (`id`, `title`, `description`, `image_url`).

```bash
# Backend
cd backend
npm install
echo DATABASE_URL=postgres://user:password@localhost:5432/dexhibit > .env
npm run dev        # API on http://localhost:4000

# Frontend (in another terminal)
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Author

**Deniss Diaz** · [GitHub](https://github.com/DFDev3) · [LinkedIn](https://www.linkedin.com/in/deniss-diaz)
