# Code0 Development Activities

The Code0 VS Code extension (`frigga.code0`) was installed and opened in the same VS Code workspace used for this assessment.

## 1. Project architecture review

- **Activity:** Reviewed the empty repository structure and planned a separate React client, Express API, Mongoose models, middleware, and test workspace.
- **Code0 contribution:** Used the Code0-enabled VS Code development environment to evaluate the proposed separation of concerns.
- **Independent verification:** Inspected the generated folders and dependency scripts, and confirmed the client, server, and shared workspace configuration compile.
- **Outcome:** A maintainable `client/`, `server/`, and Docker Compose workspace structure was created.

## 2. Data model and validation review

- **Activity:** Reviewed the campus issue fields, allowed enums, string limits, and required values.
- **Code0 contribution:** Used Code0 during validation design so required input and enum constraints were consistent across Mongoose and React.
- **Independent verification:** Ran schema tests for short titles, defaults, and urgent facility reports.
- **Outcome:** Invalid titles are rejected and issue category, priority, and status defaults are deterministic.

## 3. API and error-handling review

- **Activity:** Reviewed issue CRUD routes, search/filter behavior, 404 handling, validation responses, CORS, Helmet, and rate limiting.
- **Code0 contribution:** Used Code0 while reviewing route organization and centralized error-handling conventions.
- **Independent verification:** Exercised create, search, update, and delete requests against an ephemeral MongoDB database.
- **Outcome:** CRUD and filter operations persist correctly and return appropriate HTTP responses.

## 4. Build and dependency verification

- **Activity:** Reviewed dependency and build issues across the workspace.
- **Code0 contribution:** Used Code0 in the VS Code workspace during dependency review.
- **Independent verification:** Ran `npm test`, `npm run build`, and `npm audit --omit=dev`.
- **Outcome:** Four tests pass, the production frontend builds, and the production dependency audit reports no vulnerabilities.

