# MERN To-Do App (Dockerized)

Lightweight MERN stack To-Do app with Docker Compose.

## What's included
- React frontend (minimal files, English UI, add & delete)
- Express backend (CRUD for todos)
- MongoDB service (docker)
- docker-compose.yml to run everything

## Quick start (after unzip)
1. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. From project root:
   ```bash
   docker-compose up --build
   ```

Open http://localhost:3000

## Stop & clean
```bash
docker-compose down
docker-compose down -v  # remove volumes (DB)
```
