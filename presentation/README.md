# Presentation — AI-Assisted Development: Od nápadu k produktu

Slidev-based presentation about the PracujNezávisle.sk development process.

## Setup

```bash
cd presentation/slidev
npm install
```

## Development

```bash
npm run dev
```

Opens the presentation at http://localhost:3030 with hot reload.

## Build static site

```bash
npm run build
```

Output goes to `dist/`.

## Export to PDF

```bash
npm run export
```

Requires Playwright (`npx playwright install chromium` if not installed).
