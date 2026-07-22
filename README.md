# Command Palette Flow

An interactive command palette prototype — a start page with an **Open Command** trigger button that transforms into a search panel via a shared-element transition.

## Features

- **Shared-element open/close** — the panel grows out of the trigger button and collapses back into it (position, size, and pill shape), built with the Web Animations API.
- **Search with fallback actions** — matching queries filter the list; unmatched queries keep the full list and update the eyebrow to `Use "[query]" with...`.
- **Sliding hover highlight** — one shared grey background glides between rows, hops cleanly across section boundaries, and never covers section labels.
- **Accidental-hover protection** — mouse hover is ignored for the first second after opening; keyboard navigation stays available.
- **Deliberate selection only** — nothing is auto-selected; typing never selects the first result; `Enter` activates only after hover or keyboard selection.
- **Keyboard support** — `⌘K` / `Ctrl+K` to toggle, `↑` / `↓` to navigate, `Enter` to select, `Esc` to close.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (e.g. `http://localhost:5173`).

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start the dev server     |
| `npm run build`   | Type-check and build     |
| `npm run preview` | Preview the production build |
