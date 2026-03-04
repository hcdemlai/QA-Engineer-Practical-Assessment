# Part C - API Testing

Playwright + TypeScript API test framework for ReqRes endpoints with typed schema validation.

## Prerequisites

- Node.js 18+
- npm 9+

## Setup

Run in this folder:

```bash
npm install
npx playwright install
```

Create local env file:

```bash
copy .env.example .env
```

Then set values in `.env` as needed:

```env
REQRES_API_KEY=your_reqres_key
API_USERNAME=your_username
API_PASSWORD=your_password
```

## Run Modes

- Default mode (no API key): runs against local mock server.
- Live mode (with API key): runs against `https://reqres.in/api/`.
- `.env` is ignored by git. Commit only `.env.example`.

Set API key for live mode (PowerShell):

```powershell
$env:REQRES_API_KEY="your_reqres_key"
```

## Run Tests

Run all tests:

```bash
npm test
```

Run headed:

```bash
npm run test:headed
```

Open HTML report:

```bash
npm run test:report
```

## Type Check

```bash
npx tsc --noEmit
```

## Project Structure

```text
project-root
|-- src
|   |-- api
|   |   `-- user.api.ts
|   |-- types
|   |   `-- user.types.ts
|   |-- data
|   |   `-- user.data.ts
|   `-- utils
|       |-- mockReqresServer.ts
|       |-- requestManager.ts
|       `-- userSchemaValidators.ts
|-- tests
|   `-- users-api.spec.ts
|-- playwright.config.ts
|-- package.json
|-- tsconfig.json
`-- README.md
```
