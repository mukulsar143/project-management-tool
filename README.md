# Project Management Tool

A full-stack project management app with JWT authentication, user-owned projects, task tracking, search, filtering, pagination, form validation, seed data, and Docker support.

## Tech Stack

- Backend: Django, Django REST Framework
- Auth: JWT with `djangorestframework-simplejwt`
- Password hashing: Django `BCryptSHA256PasswordHasher`
- Database: SQLite locally, PostgreSQL through Docker/production settings
- Frontend: React, TypeScript, Vite
- Styling: Tailwind CSS
- Forms: React Hook Form + Yup

## Features

- Register and login with email/password
- JWT-protected API routes
- Create, update, delete, search, filter, and paginate projects
- Create, update, delete, and filter tasks by project/status
- Ownership protection for projects and tasks
- Demo seed command
- Docker Compose setup

## Folder Structure

```txt
backend/
  apps/
    users/
    projects/
    tasks/
    core/
  common/
  config/
frontend/
  src/
    api/
    app/
    components/
    context/
    features/
    hooks/
    lib/
```

## Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed
python manage.py runserver
```

Backend runs at:

```txt
http://localhost:8000
```

Demo login:

```txt
email: demo@example.com
password: DemoPass123!
```

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs at:

```txt
http://localhost:5173
```

## Docker Setup

```bash
docker compose up --build
```

Then run migrations and seed data:

```bash
docker compose exec backend python manage.py migrate
docker compose exec backend python manage.py seed
```

## API Endpoints

### Auth

```txt
POST /api/auth/register/
POST /api/auth/login/
POST /api/auth/token/refresh/
GET  /api/auth/me/
```

### Projects

```txt
GET    /api/projects/
POST   /api/projects/
GET    /api/projects/{id}/
PATCH  /api/projects/{id}/
PUT    /api/projects/{id}/
DELETE /api/projects/{id}/
```

Supported query params:

```txt
search
status
page
page_size
ordering
```

### Tasks

```txt
GET    /api/tasks/
POST   /api/tasks/
GET    /api/tasks/{id}/
PATCH  /api/tasks/{id}/
PUT    /api/tasks/{id}/
DELETE /api/tasks/{id}/
```

Supported query params:

```txt
project
status
page
page_size
ordering
```

## Testing

```bash
cd backend
pytest
```

Main test coverage:

- Auth registration/login/current user
- Project CRUD and ownership isolation
- Task creation and project ownership validation

## Known Limitations

- Tokens are stored in `localStorage` for simplicity. For higher-security production deployments, prefer httpOnly cookies with CSRF protection.
- The frontend uses simple local hook state instead of a server-state library.
- Docker backend uses development server; production should use Gunicorn/Uvicorn behind a reverse proxy.

## Future Improvements

- Refresh-token retry flow in Axios
- Role-based team collaboration
- Task comments and attachments
- OpenAPI schema generation
- CI pipeline with backend and frontend checks
