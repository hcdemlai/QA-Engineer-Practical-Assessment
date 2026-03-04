# Part B - Authentication and Session Testing

Playwright + TypeScript framework focused on login flows, protected routes, logout, and session reuse via `storageState`.

## Prerequisites

- Node.js 18+
- npm 9+

## Setup

Run in this folder:

```bash
npm install
npx playwright install
```

## Credentials and Environment Variables

Primary credential variables:

- `E2E_USERNAME` (default: `admin`)
- `E2E_PASSWORD` (default: `admin`)

Fallback credential variables:

- `E2E_FALLBACK_USERNAME` (default: `tomsmith`)
- `E2E_FALLBACK_PASSWORD` (default: `SuperSecretPassword!`)

Optional runtime variables:

- `E2E_USER_AGENT`
- `E2E_LOCALE`

Global setup writes authenticated session to `.auth/storageState.json`, and tests reuse this state by default.

## Run Tests

Run all tests:

```bash
npm test
```

Run headed:

```bash
npm run test:headed
```

Run in Playwright UI mode:

```bash
npm run test:ui
```

Open HTML report:

```bash
npm run report
```

## Type Check

```bash
npm run lint:types
```

## Project Structure

```text
project-root
|-- tests
|   |-- login.spec.ts
|   |-- session.spec.ts
|   |-- logout.spec.ts
|   `-- protected-route.spec.ts
|-- pages
|   |-- login.page.ts
|   `-- secure-area.page.ts
|-- fixtures
|   |-- auth.config.ts
|   |-- auth.helpers.ts
|   `-- auth.setup.ts
|-- playwright.config.ts
|-- package.json
`-- README.md
```
