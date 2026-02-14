# Phase 2 — Scalable prototype (React + Node + MongoDB)

This folder contains a minimal Phase 2 scaffold demonstrating how to migrate the Phase 1 app to a scalable stack.

Structure:
- `backend/` — Express API, MongoDB (Mongoose), JWT auth
- `frontend/` — React (Vite) demo app, simple API client

Quick start (requires Node.js and a running MongoDB instance):

Backend

1. cd phase2/backend
2. cp .env.example .env and set `MONGODB_URI` and `JWT_SECRET`
3. npm install
4. npm run dev

Frontend

1. cd phase2/frontend
2. npm install
3. npm run dev

The frontend expects the API at `http://localhost:5000` by default; change using `VITE_API_BASE`.

Notes
- This is a scaffold and not a production-ready deployment. It shows the following features:
  - JWT-based auth endpoints (`/api/auth`)
  - Remedies CRUD API (`/api/remedies`)
  - Simple React client to list remedies and login

**Run, Import & Integration Tests**

- **Prepare environment**: copy the example env and edit if needed: [phase2/backend/.env.example](phase2/backend/.env.example)

  ```bash
  cd phase2/backend
  cp .env.example .env
  # edit .env to set MONGODB_URI and JWT_SECRET if needed
  npm install
  ```

- **Start MongoDB** (choose one):
  - Docker (recommended if you don't have Mongo locally):
    ```bash
    docker run -d --name jyotish-mongo -p 27017:27017 -v jyotish-mongo-data:/data/db mongo:6.0
    ```
  - Homebrew (macOS, if installed):
    ```bash
    brew services start mongodb-community
    ```

- **Start backend (dev)**:
  ```bash
  cd phase2/backend
  npm run dev
  # Server listens at http://localhost:5000 by default
  ```

- **Start frontend (dev)**:
  ```bash
  cd phase2/frontend
  npm install
  npm run dev
  # Vite serves at http://localhost:5173
  ```

- **Create default admin (seed)**:
  ```bash
  cd phase2/backend
  npm run seed
  # Uses SEED_ADMIN_USERNAME/SEED_ADMIN_PASSWORD/SEED_ADMIN_EMAIL from env if set
  ```

- **Import local data (JSON export)**:
  - Place a JSON array export (see snippet below to export from the Phase1 app) at `phase2/remedies-export.json` or pass its path as an argument:
    ```bash
    # from repo root when file is at phase2/remedies-export.json
    cd phase2/backend
    npm run import-local

    # or provide a path
    npm run import-local -- ./path/to/export.json
    ```

- **Browser snippet to export Phase1 local data** (paste into DevTools console on the Phase1 site):
  ```javascript
  (() => {
    const key = 'jyotish_remedies';
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'remedies-export.json'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    console.log('Exported', (data.length||0), 'records to remedies-export.json');
  })();
  ```

- **Integration smoke-test (curl commands)** — run these to verify the API end-to-end (replace values where noted):

  ```bash
  # 1) Health check
  curl -i http://localhost:5000/

  # 2) Register (creates a user)
  curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"username":"itstest_admin","password":"itstest_pass"}'

  # 3) Login (returns JWT)
  curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"username":"itstest_admin","password":"itstest_pass"}'

  # 4) Create a remedy (replace <JWT> with token from login)
  curl -X POST http://localhost:5000/api/remedies -H "Content-Type: application/json" -H "Authorization: Bearer <JWT>" -d '{"customerId":"CUST123","name":"Test Customer","dob":"010190","remedies":["Remedy A","Remedy B"]}'

  # 5) Query remedies
  curl "http://localhost:5000/api/remedies?q=CUST123"

  # 6) Update remedy (replace <ID> and <JWT>)
  curl -X PUT http://localhost:5000/api/remedies/<ID> -H "Content-Type: application/json" -H "Authorization: Bearer <JWT>" -d '{"name":"Updated Name"}'

  # 7) Delete remedy (replace <ID> and <JWT>)
  curl -X DELETE http://localhost:5000/api/remedies/<ID> -H "Authorization: Bearer <JWT>"
  ```

Notes
- The scaffold returns a reset token from `/api/auth/forgot` for convenience (in production you should send reset tokens via email and not expose them in responses).
- If you run into port-in-use errors, stop the running Node process (or change `PORT` in `.env`).

