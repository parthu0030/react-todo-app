# React Todo App

A todo list built with React that keeps your tasks in the browser, so they are still there after a page refresh.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-learning%20project-lightgrey?style=flat)

**Live demo:** https://parthu0030.github.io/react-todo-app/

## Overview

Practice project for React state management with the **Context API**. Todos live in a single
`useState` array in `App.jsx` and are shared with the form and list components through a
`TodoContext` provider and a custom `useTodo()` hook instead of prop drilling.

## Features

- Add, edit, delete and complete todos
- Inline editing: the edit button turns the row into an input, then saves on the second click
- Completed todos are struck through, recoloured and locked from editing
- Todos are saved to `localStorage` and restored on load

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 (function components, hooks) |
| State | React Context API + `useState` / `useEffect` |
| Styling | Tailwind CSS 4 |
| Build | Vite 7, ESLint 9 |

## Project Structure

```text
src/
├── App.jsx                  # todo state, CRUD handlers, localStorage sync
├── contexts/TodoContext.js  # context, TodoProvider and useTodo() hook
└── components/
    ├── TodoForm.jsx         # input + Add button
    └── TodoItem.jsx         # checkbox, inline edit, delete
```

## Run locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/parthu0030/react-todo-app.git
cd react-todo-app
npm install
npm run dev        # starts Vite on http://localhost:5173
```

Other scripts: `npm run build` (production build to `dist/`), `npm run preview`, `npm run lint`.

## Deployment

Every push to `main` is built and published to GitHub Pages by
[`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). The workflow passes
`--base=/<repo-name>/` to `vite build`, so the local dev server is unaffected.

## What I learned

- Creating a context with default values and exposing it through a custom hook
- Immutable updates of an array of objects (`map` / `filter` with spread)
- Persisting state with `useEffect` and `localStorage`

---

Built by **Parth Panchal** · [GitHub](https://github.com/parthu0030) · [LinkedIn](https://www.linkedin.com/in/panchal-parth-5414b6320)
