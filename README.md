# bryanparonto.com

Personal website and blog built with TanStack Start, React 19, and Tailwind CSS v4.

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (SSR with TanStack Router)
- **UI:** React 19, Tailwind CSS v4
- **Blog:** MDX content with Shiki syntax highlighting
- **Testing:** Vitest + Testing Library

## Getting Started

```bash
npm install
npm run dev       # http://localhost:3000
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start dev server         |
| `npm run build`   | Production build         |
| `npm run preview` | Preview production build |
| `npm run test`    | Run tests                |

## Project Structure

```
src/
  components/     # UI components (layout, sections, ui)
  lib/            # Utilities (blog, markdown, theme)
  routes/         # File-based routing (TanStack Router)
content/
  blog/           # MDX blog posts
```
