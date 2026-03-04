# Practical Assessment - QA Engineer

This repository contains three independent Playwright + TypeScript projects:

- `PART A UI Automation` (SauceDemo UI tests)
- `PART B Authentication and Session Testing` (auth/session scenarios with `storageState`)
- `PART C  API Testing` (ReqRes API tests with schema validation)

## Prerequisites

- Node.js 18+
- npm 9+

## Setup and Run

Each part has its own `package.json`, dependencies, and Playwright config. Run setup and tests inside each part folder.

### PART A UI Automation

```bash
cd "PART A UI Automation"
npm install
npx playwright install
npm test
```

### PART B Authentication and Session Testing

```bash
cd "PART B Authentication and Session Testing"
npm install
npx playwright install
npm test
```

### PART C API Testing

```bash
cd "PART C  API Testing"
npm install
npx playwright install
npm test
```

For part-specific commands (headed mode, report, typecheck), use the README inside each folder.
