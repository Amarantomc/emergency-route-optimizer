# Emergency Route Optimizer · Frontend

Interactive React + TypeScript demo for comparing pre-defined emergency routing results. Every distance and execution time is simulated; this frontend does not implement any optimization algorithm or call a backend.

## Run locally

```bash
npm install
npm run dev
```

## Available scripts

- `npm run dev` — start the Vite development server.
- `npm run build` — type-check and create a production build.
- `npm test` — run route validation and metrics unit tests.

Scenario fixtures and the local service adapter are separated so the adapter can later be replaced by an API implementation.
