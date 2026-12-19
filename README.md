# Campus Connect

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-4%20passing-success)

A full-stack MERN application for reporting, organizing, and resolving campus issues. Campus Connect gives students and campus teams a shared, searchable record for facilities, academics, technology, safety, and other concerns.

**Repository:** [NugulaThrishani/FRIGGA_SDE](https://github.com/NugulaThrishani/FRIGGA_SDE)

---

## Table of Contents

- [Problem and Solution](#problem-and-solution)
- [Core Features](#core-features)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Local Setup](#local-setup)
- [One-Command Demo](#one-command-demo)
- [API Reference](#api-reference)
- [Testing and Quality](#testing-and-quality)
- [Screenshots and Demonstration](#screenshots-and-demonstration)
- [Known Limitations](#known-limitations)
- [Code0 Development Activities](#code0-development-activities)

---

## Problem and Solution

Campus concerns are often shared through disconnected messages or informal channels, making ownership unclear and progress difficult to track.

Campus Connect provides one structured workflow:

1. A reporter submits a title, detailed description, category, priority, and location.
2. The application validates and stores the report in MongoDB.
3. Users search or filter reports by category, status, or text.
4. Campus staff update status and priority as work progresses.
5. Reports can be removed when they are no longer relevant.

## Core Features

- Validated issue creation
- Search across title, description, and location
- Category and status filters
- Open, In Progress, and Resolved workflows
- Low, Medium, High, and Urgent priorities
- Create, read, update, and delete operations
- Responsive desktop and mobile interface
- Centralized API error handling
- Helmet security headers and API rate limiting

## System Architecture

```mermaid
flowchart LR
    U[Browser / User] -->|HTTP and JSON| C[React 19 SPA]
    C -->|Fetch API requests| V[Vite Development Proxy]
    V -->|/api requests| E[Express REST API]
    E -->|Validated operations| M[Mongoose Models]
    M -->|Persistence| D[(MongoDB)]

    subgraph Frontend
        C
    end

    subgraph Backend
        E
        M
    end

    subgraph Data
        D
    end
```

### Request Flow

1. React collects and validates report input.
2. `client/src/api.js` sends JSON requests to the REST API.
3. Express applies security middleware and routes requests.
4. Mongoose validates documents and communicates with MongoDB.
5. The API returns a success response or structured error message.
6. React refreshes the issue collection and updates the interface.

## Technology Stack

| Area | Technology | Purpose |
|---|---|---|
| Frontend | React 19, Vite | Responsive SPA and build tooling |
| Backend | Node.js, Express 5 | REST API and middleware |
| Database | MongoDB, Mongoose | Document persistence and schema validation |
| Testing | Node.js test runner | Unit and integration tests |
| Demo Database | mongodb-memory-server | Ephemeral MongoDB for reproducible testing |
| Containerization | Docker Compose | Optional local MongoDB deployment |
| Package Management | npm workspaces | Shared monorepo dependency management |

## Project Structure

```text
campus-connect/
├── client/
│   ├── src/
│   │   ├── App.jsx        # Main application and UI workflows
│   │   ├── api.js         # Frontend API client
│   │   ├── main.jsx       # React entry point
│   │   └── styles.css     # Responsive application styling
│   ├── index.html
│   └── package.json
├── server/
│   ├── scripts/
│   │   └── live-demo.js   # Seeded ephemeral demo server
│   ├── src/
│   │   ├── middleware/    # Centralized 404 and error handling
│   │   ├── models/        # Mongoose issue schema
│   │   ├── routes/        # REST issue endpoints
│   │   ├── app.js         # Express application configuration
│   │   └── index.js       # Production server entry point
│   └── test/
│       └── app.test.js    # Schema and integration tests
├── docs/
│   └── campus-connect-demo.png
├── docker-compose.yml
├── CODE0_USAGE.md
└── README.md
```

## Local Setup

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- MongoDB 7 or an alternative MongoDB deployment
- Docker Desktop (optional)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

| Variable | Default | Description |
|---|---|---|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/campus-connect` | MongoDB connection string |
| `PORT` | `5000` | Express server port |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed browser origin |

### 3. Start MongoDB

With Docker:

```bash
docker compose up -d mongo
```

Or use an existing MongoDB connection by updating `MONGODB_URI`.

### 4. Start development servers

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

### 5. Build for production

```bash
npm run build
npm start
```

The Express server serves the built React application when `client/dist` exists.

## One-Command Demo

```bash
npm run demo
```

This starts the React client and a seeded Express API backed by an ephemeral MongoDB process. No local MongoDB installation or `.env` file is required for the demo.

## API Reference

| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| `GET` | `/api/health` | Check API availability | `200` |
| `GET` | `/api/issues` | List and filter issues | `200` |
| `POST` | `/api/issues` | Create an issue | `201` |
| `PATCH` | `/api/issues/:id` | Update status or priority | `200` |
| `DELETE` | `/api/issues/:id` | Delete an issue | `204` |

### Supported Filters

`GET /api/issues?status=Open`

`GET /api/issues?category=Technology`

`GET /api/issues?search=library`

Filters can be combined.

### Create Issue Payload

```json
{
  "title": "Library Wi-Fi outage",
  "description": "The second-floor library network has not connected since morning.",
  "category": "Technology",
  "priority": "High",
  "location": "Central Library, floor 2"
}
```

### Validation Rules

- Title: 5–100 characters and required
- Description: 10–1000 characters and required
- Location: maximum 120 characters
- Category: Facilities, Academics, Technology, Safety, or Other
- Priority: Low, Medium, High, or Urgent
- Status: Open, In Progress, or Resolved

Invalid input returns `400`; unknown IDs and routes return `404` with a readable JSON response.

## Testing and Quality

Run all tests:

```bash
npm test
```

The test suite verifies:

- Schema rejection of short titles
- Default category, priority, and status values
- Valid urgent issue creation
- Live CRUD workflow against a real ephemeral MongoDB process
- Search and category filtering
- Status and priority updates
- Report deletion

Current verification:

- **4 tests passing**
- **Production frontend build passing**
- **Production dependency audit: 0 vulnerabilities**

Run a final build:

```bash
npm run build
```

## Screenshots and Demonstration

### Application Overview

![Campus Connect application overview](docs/campus-connect-demo.png)

The interface includes issue creation, live statistics, search and filtering, status updates, priority updates, and deletion.

### Manual Workflow

1. Submit a valid report.
2. Confirm it appears in the issue list.
3. Filter by status or category.
4. Search using a title, description, or location.
5. Change status and priority.
6. Delete the report and confirm it disappears.

## Known Limitations

- The assessment build does not include authentication or role-based authorization.
- There is no account-level ownership or audit history.
- MongoDB must be available for the standard local server.
- Docker is not required by the one-command demo because it uses `mongodb-memory-server`.
- The current UI is suitable for demonstration and does not include pagination or server-side sorting controls.

## Code0 Development Activities

Code0 (`frigga.code0`) was installed and opened in the VS Code workspace used for this assessment. Four development activities and independent verification steps are documented in [CODE0_USAGE.md](CODE0_USAGE.md).

1. **Project architecture:** Planned the React, Express, Mongoose, model, route, middleware, and test structure.
2. **Validation design:** Reviewed field constraints and API error behavior.
3. **API implementation:** Reviewed CRUD, filtering, and database workflows.
4. **Build and dependency verification:** Ran tests, production build, and security audit.

The repository includes the implementation and test evidence so every component can be reviewed and explained independently.
