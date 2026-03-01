# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start Vite dev server with HMR
- `npm run build` — Production build to `dist/`
- `npm run preview` — Preview production build locally

## Architecture

React 19 SPA built with Vite 6 and `@vitejs/plugin-react`. Uses JSX (not TypeScript). No router, state management library, or test framework is currently configured.

- `src/main.jsx` — React entry point, renders `<App />` into `#root` with StrictMode
- `src/App.jsx` — Root component
- `src/pages/` — Page-level components (currently just `Home.jsx`, not yet wired into App)
- `src/index.css` — Global reset and base styles
- `src/App.css` — App-scoped styles
- `public/CNAME` — Custom domain: agentculture.ai
