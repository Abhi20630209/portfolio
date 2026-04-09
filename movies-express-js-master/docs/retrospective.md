# Reflection and retrospective

## What went well

- Migrated from in-memory data to SQLite-backed API.
- Added clear API contracts and automated documentation.
- Built an interactive client that demonstrates CRUD and filtering.
- Introduced repeatable tests for API and UI logic.

## Challenges

- Legacy project structure and outdated dependencies.
- Ensuring robust validation for create/update payloads.
- Keeping API and client behavior aligned while refactoring.

## Improvements for next iteration

- Add authentication and role-based access control.
- Add pagination, search and sorting on GET /movies.
- Expand client functional tests to include full browser E2E.
- Containerize API/client for one-command startup.
