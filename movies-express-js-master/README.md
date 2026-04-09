# CET252 Portfolio Task B2 - Movies Prototype

This repository contains a complete local prototype for the CET252 portfolio task:

- Database-driven REST API (Node + Express + SQLite)
- APIDoc endpoint documentation
- High-fidelity client app consuming the API
- Automated API and client tests
- Agile artefacts (wireframes notes, kanban snapshot, retrospective, screencast script)

## Tech stack

- Node.js (target: 20.10.0 LTS or newer)
- Express 4
- SQLite (sqlite3 + sqlite)
- APIDoc
- Jest + Supertest
- Vanilla HTML/CSS/JS client

## Project structure

- `src/` API source and embedded demo client
- `src/db/movies.sqlite` SQLite database file generated locally on first run
- `CLIENT/` standalone client application for separate launch
- `APIDOC/` generated API docs website
- `tests/api/` API integration tests
- `tests/client/` client functional tests
- `docs/` wireframes notes, kanban snapshot, screencast guide, retrospective

## 1) Install dependencies

```bash
npm install
```

## 2) Run API server

```bash
npm start
```

API base URL:

- `http://localhost:3001`

## 3) Generate APIDoc site

```bash
npm run docs:generate
```

Open documentation:

- `APIDOC/index.html`

## 4) Run standalone client

```bash
npm run client:start
```

Open client:

- `http://localhost:5173`

## 5) Run tests

```bash
npm run test
```

Or separately:

```bash
npm run test:api
npm run test:client
```

## API endpoints (JSON only)

- `GET /movies`
- `GET /movies/likes`
- `GET /movies/:id`
- `POST /movies`
- `PUT /movies/:id`
- `DELETE /movies/:id`
- `PUT /movies/likes/:id`
- `DELETE /movies/likes/:id`

## Seeded database records

- Database includes 20 realistic movie records on initialization.
- Seeding occurs automatically if fewer than 20 records exist.

## Agile and design artefacts

- Lo-fidelity wireframe notes: `docs/lofi-wireframes.md`
- Figma checklist and placeholder links: `docs/figma-prototype.md`
- Kanban board snapshot: `docs/kanban-board.md`
- Screencast walkthrough script: `docs/screencast-walkthrough.md`
- Retrospective: `docs/retrospective.md`

## Notes for final submission packaging

Create a folder named `cet252` and include:

- `cet252/API`:
	- API code (`src/`), database file, tests, `package.json`, `.gitignore`, `.git` directory
- `cet252/CLIENT`:
	- Client app code (`CLIENT/`), client readme, tests
- `cet252/APIDOC`:
	- Generated APIDoc website from `APIDOC/`

Exclude all `node_modules` directories before zipping.
