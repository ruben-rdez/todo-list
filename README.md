# Todo List

A small React Todo List app built with Create React App. It demonstrates a simple todo UI where you can add, toggle complete, and remove tasks.

## Features

- Add new todos
- Mark todos complete/incomplete
- Remove todos
- Simple, single-file component structure (easy to modify)

## Tech stack

- React (JavaScript)
- Create React App (project scaffold)

## Project structure (important files)

- `package.json` — project metadata & scripts
- `src/` — source code
  - `index.js` — app entry
  - `App.js` — main app component
  - `TodoList.js` — todo list component and logic
  - `App.css`, `index.css` — styles
  - test files (e.g. `App.test.js`) — basic tests
- `public/` — static assets and `index.html`

## Run locally

Open a PowerShell terminal in the project root and run:

```powershell
npm install
npm start
```

- `npm start` runs the app in development mode and opens http://localhost:3000
- `npm test` runs the test runner
- `npm run build` creates a production build in `build/`

## Notes

- The app is intentionally small and focused so you can extend it (add persistence, routing, or a backend) as an exercise.
- If you add new dependencies, update `package.json` and run `npm install`.

## Contributing

Small changes welcome: open a PR with a short description of the change.

---

(Trimmed to only what's relevant to this todo-list project.)
