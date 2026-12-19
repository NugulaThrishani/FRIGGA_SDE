# Code0 Development Activities

Code0 is installed as **`frigga.code0@2.3.5`** in the VS Code workspace used for this project. Its repository graph, files, chat, and settings views are available in the CodeZero activity bar.

> Submission evidence is kept transparent: the implementation was reviewed and verified independently with the final repository, test suite, build, browser demo, and Git history. No Code0 chat transcript is stored in the repository unless one is exported by the developer.

## 1. Repository architecture

- **Activity:** Reviewed the empty repository and planned separate React, Express, Mongoose, middleware, test, Docker, and documentation surfaces.
- **How Code0 helped:** Used the Code0-enabled VS Code workspace to keep repository structure and project context in one view.
- **Independent verification:** Inspected the completed folder tree, workspace configuration, and npm scripts.
- **Outcome:** A maintainable monorepo layout was produced with clear responsibilities between client and server.

## 2. Data model and validation

- **Activity:** Designed the issue fields, category and priority enums, status workflow, length limits, and required values.
- **How Code0 helped:** Used the repository-aware VS Code environment while comparing schema constraints with frontend form behavior.
- **Independent verification:** Ran tests for title rejection, default values, and urgent facility reports.
- **Outcome:** Invalid titles are rejected and category, priority, and status defaults remain consistent.

## 3. API and database workflow

- **Activity:** Designed issue CRUD routes, search/filter behavior, 404 responses, validation handling, CORS, Helmet, and rate limiting.
- **How Code0 helped:** Used Code0's repository context while reviewing route organization and error-handling patterns.
- **Independent verification:** Ran a live integration test with an ephemeral MongoDB database covering create, search/filter, update, and delete.
- **Outcome:** The complete API workflow passes and the database returns consistent JSON responses.

## 4. Build, testing, and dependency review

- **Activity:** Reviewed the workspace scripts and final project quality.
- **How Code0 helped:** Used the Code0-enabled VS Code session to review the implementation and remaining repository changes.
- **Independent verification:** Ran `npm test`, `npm run build`, and `npm audit --omit=dev`.
- **Outcome:** Four tests pass, the frontend build succeeds, and the production dependency audit reports no vulnerabilities.

## Verification commands

```bash
code --list-extensions --show-versions
npm test
npm run build
npm audit --omit=dev
```
