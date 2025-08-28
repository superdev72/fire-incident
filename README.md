## Fire Incident - Mini App

### Quick start

- Local (Docker):
  - `docker compose up --build`
  - Frontend: `http://localhost:3000`, Backend API: `http://localhost:8000`
- Local (without Docker):
  - Backend: `cd fire-incident-backend && pip install -r requirements.txt && uvicorn main:app --host 0.0.0.0 --port 8000 --reload`
  - Frontend: `cd fire-incident-frontend && npm ci && npm start`

### Tech stack + architecture

- **Frontend**: React + TypeScript, Formik + Yup for forms/validation, Tailwind CSS for styling.
- **Backend**: FastAPI + SQLAlchemy + SQLite, serves uploaded images under `/uploads`.
- **Flow**: React calls `POST /api/incidents` with `FormData`; backend persists to SQLite and saves optional `image` to `uploads/`. `GET /api/incidents` lists incidents for the table view.

### Tradeoffs / assumptions

- Simple SQLite DB for portability; good for demos, not for concurrent heavy writes.
- Image files are stored on disk inside the backend container and volume-mounted in Docker; no CDN or object storage.
- Minimal auth, error handling, and validation for brevity.
- CORS allows `http://localhost:3000` only (adjust if you deploy under a different origin).

### What’s done vs. what I’d add with more time

- **Done**:
  - Create/list incidents, optional image upload, form validation.
  - Tailwind styling and basic responsive layout.
  - Docker Compose for one-command startup.
- **Next**:
  - Edit/delete incidents; pagination/filtering by type/date.
  - Drag-and-drop image upload with preview and size/type validation.
  - Persistent storage config (cloud bucket) and signed URLs for images.
  - End-to-end tests and accessibility audit (labels, focus, keyboard UX).

### Screenshots (optional)

- Create form and list table views are available at `/create` and `/list`.

### If AI was used
- making docker enviroment
- using flake8 and black for python files
- Drafting this README.
