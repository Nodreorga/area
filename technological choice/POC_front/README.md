# POC_front — React + Mantine

Standalone exploratory code supporting [`../front.md`](../front.md). No backend required: services and AREAs are mocked in `src/api/mock.ts`.

## What it shows

"My AREAs" page built only with Mantine components:

- cards action → reaction, enable/disable switch, deletion with a confirm modal;
- debounced search and filter chips by service;
- 3-step creation `Stepper` with per-step validation (`@mantine/form`);
- skeleton loading and empty states, notifications;
- responsive grid (1 to 3 columns) and dark mode.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | Description |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check + production build |
| `npm run lint` | oxlint |

## Stack

Vite · React 19 · TypeScript · Mantine · Tabler icons
