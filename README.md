# Ans Rizwan — Portfolio

A terminal-themed personal portfolio built with React + Vite + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it with `npm run preview`.

## Deploy

### Netlify
1. Push this folder to a GitHub repo.
2. In Netlify: **Add new site → Import an existing project** → pick the repo.
3. Build command: `npm run build` · Publish directory: `dist` — Netlify will auto-detect these from `netlify.toml`, already included.
4. Deploy.

### Render
1. Push this folder to a GitHub repo.
2. In Render: **New → Static Site** → pick the repo.
3. Build command: `npm install && npm run build` · Publish directory: `dist` — these are already set in `render.yaml`.
4. Deploy.

## Editing content

- **Projects**: edit `src/data/projects.js` — add/remove objects, each needs `name`, `displayName`, `tech`, `description`, `url`.
- **About facts**: edit the `FACTS` array in `src/components/About.jsx`.
- **Skills**: edit `SKILL_GROUPS` in `src/components/Skills.jsx`.
- **Experience**: edit `LOG_ENTRIES` in `src/components/Experience.jsx`.
- **Contact links**: edit `LINKS` in `src/components/Contact.jsx`.

## Tech

- React 18 + Vite 5
- Framer Motion (scroll reveals, hero typing animation)
- No CSS framework — hand-written CSS using design tokens in `src/index.css`
