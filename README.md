# Tracewell — embedded engineering company site

React + Vite + Tailwind v4 + shadcn/ui. A static company site — no backend, database or admin panel.

## Setup

```bash
npm install
npx shadcn@latest add button card badge input textarea label tabs switch skeleton table separator sonner sheet select alert-dialog accordion
npm run dev    # site on http://localhost:5173
```

## Production

```bash
npm run start  # builds to dist/ and serves it on http://localhost:4000
# or
npm run build && npm run server
```

## Where things live

- `src/config/site.js` – company name, contact details, nav, project categories
- `src/data/seedProjects.js` – all project content shown on the site (edit to change it)
- `src/data/services.js` – all service content from the company document
- `src/index.css` – theme colours (light and dark)
- `public/images/` – photos from the document
