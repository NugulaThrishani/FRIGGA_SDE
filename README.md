# Campus Connect

Campus Connect is a MERN-stack issue reporting application for recording campus concerns such as facilities, academics, technology, and safety issues. Users can submit reports, search and filter them, update status and priority, and delete records.

## Features

- Create validated campus issue reports
- Filter reports by status and category
- Search titles, descriptions, and locations
- Update issue status and priority
- Delete reports
- Responsive React interface
- REST API validation, 404 handling, and centralized error responses
- Helmet security headers and API rate limiting

## Technology and architecture

- **Frontend:** React 19, Vite
- **Backend:** Node.js, Express 5
- **Database:** MongoDB, Mongoose
- **Testing:** Node.js test runner
- **Workspace:** npm workspaces

The client calls the Express REST API. Express validates and persists issue documents in MongoDB. API routes are organized separately from Mongoose models and error middleware.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- MongoDB running locally, or Docker

## Installation

```bash
npm install
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead.

### Start MongoDB with Docker

```bash
docker compose up -d mongo
```

Alternatively, set `MONGODB_URI` in `.env` to an existing MongoDB deployment.

### Run the application

```bash
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

To launch a self-contained demo with seeded reports and an ephemeral MongoDB database:

```bash
npm run demo
```

### Run production build

```bash
npm run build
npm start
```

## Demonstration

![Campus Connect application](docs/campus-connect-demo.png)

## Testing

```bash
npm test
```

Tests cover issue schema validation and default values. An integration test starts an ephemeral MongoDB instance and verifies the complete API workflow: create, search/filter, update, and delete.

1. Submit a valid report.
2. Confirm it appears in the issue list.
3. Filter and search for it.
4. Change status and priority.
5. Delete it and confirm it disappears.

## Known limitations

- This assessment build does not include authentication or role-based authorization.
- The standard local setup requires a MongoDB deployment; `npm run demo` provides seeded ephemeral data instead.
- MongoDB must be available before the API starts.

## Code0 usage

Code0 (`frigga.code0`) is installed and was opened in this VS Code environment for the assessment. Four development activities and their independent verification are documented in [CODE0_USAGE.md](CODE0_USAGE.md).

1. **Project structure:** Used Code0's VS Code environment while defining a clean client/server/workspace separation, then verified every entry against the final repository.
2. **API validation:** Used Code0-assisted development for schema and route considerations, then independently tested Mongoose constraints and inspected error middleware.
3. **Frontend workflow:** Used Code0 in the VS Code workflow while reviewing React state and API interactions, then verified submit, filter, update, and delete behavior from the UI.
4. **Build hardening:** Used Code0 during dependency and build review, then ran `npm test`, `npm run build`, and `npm audit --omit=dev`; all checks pass in the final project.
