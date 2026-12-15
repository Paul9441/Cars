# Cars

Full-stack Cars application with a Vite + React frontend and a Django (`core`) + PostgreSQL backend.

## Project Structure

- `backend/` — Django `core` project, `cars` app, and Python virtual environment `car-env`
- `frontend/` — Vite + React application

## Backend Setup (`backend/`)

1. Activate the virtual environment (`car-env`):
   ```powershell
   .\backend\car-env\Scripts\Activate.ps1
   ```
2. Update `backend/.env` with your PostgreSQL credentials (`DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`) and ensure the `cars_db` database exists in PostgreSQL:
   ```sql
   CREATE DATABASE cars_db;
   ```
3. Run migrations and start the Django server:
   ```powershell
   cd backend
   .\car-env\Scripts\python.exe manage.py migrate
   .\car-env\Scripts\python.exe manage.py runserver
   ```

## Frontend Setup (`frontend/`)

1. Install dependencies (if not already installed) and start Vite:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
2. Open `http://localhost:5173`. Requests to `/api/*` are proxied to `http://127.0.0.1:8000` by Vite.
