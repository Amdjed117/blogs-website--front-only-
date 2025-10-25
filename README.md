# First App — React Blog

A small demo blog built with Create React App. It demonstrates client-side routing, fetching data from a local JSON API, and simple CRUD-style UI for blog posts (create, view, list). Ideal as a starter project or a learning example.

## Features

- Bootstrapped with Create React App
- Client-side routing (list, detail, create)
- Data fetching via a custom `useFetch` hook
- Local mock API using `data/db.json` (json-server recommended)
- Minimal responsive UI

## Quick start (development)

1. Install dependencies:

```powershell
npm install
```

2. Start the local JSON API (in a separate terminal). If you don't have json-server installed, use npx:

```powershell
npx json-server --watch data/db.json --port 8000
```

This serves the mock API at http://localhost:8000 (e.g. posts at `http://localhost:8000/posts`).

3. Start the React dev server:

```powershell
npm start
```

Open http://localhost:3000 in your browser. The React app will fetch data from the mock API.

## Available scripts

- `npm start` — run the app in development mode
- `npm test` — run tests (Create React App test runner)
- `npm run build` — build for production
- `npm run eject` — eject CRA configuration (one-way)

## Project structure (key files)

- `src/` — source files
  - `index.js` — app entry
  - `App.js` — main app component and routing
  - `Navbar.js` — top navigation
  - `Home.js` — homepage / blog list
  - `Blogs.js` — list of posts
  - `BlogDetail.js` — single post view
  - `Create.js` — form to add a new post
  - `useFetch.js` — custom hook for data fetching
  - `notFound.js` — 404 page
- `data/db.json` — mock API data for json-server
- `public/` — static assets

## Data & API

The project includes a `data/db.json` file with initial posts. When running `json-server`, endpoints will be available at:

- `GET /posts` — list posts
- `GET /posts/:id` — single post
- `POST /posts` — create post
- `PUT /posts/:id` or `PATCH /posts/:id` — update post
- `DELETE /posts/:id` — delete post

Adjust the API base URL in your code if you run the API on a different port or path.

## Deployment

Build for production:

```powershell
npm run build
```

Then deploy contents of the `build/` folder to your hosting provider (GitHub Pages, Netlify, Vercel, etc.). For GitHub Pages, you can use the `gh-pages` package — let me know if you want setup steps.

## Contributing

- Create a branch for changes
- Open a pull request describing the change
- Keep changes focused and add tests where applicable

## Troubleshooting

- If the app can't fetch posts, ensure json-server is running and that the base URL and port match the value used in `useFetch` or other fetch calls.
- If ports 3000/8000 are in use, either free them or change the ports when starting the servers.

## License

This project is available under the MIT License. See `LICENSE` for details, or replace with your preferred license.

---

If you'd like, I can also add a simple `LICENSE` file, a `homepage` field for GitHub Pages deployment, or push these changes to a branch for you — tell me which you'd like next.
