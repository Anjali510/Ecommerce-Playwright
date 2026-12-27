# E-commerce Web Automation Framework

A sample e-commerce UI automation framework built with Playwright, TypeScript and Page Object Model (POM), using SauceDemo as the practice application.

## Technology stack
- Playwright Test
- TypeScript
- Node.js
- Page Object Model
- Custom fixtures
- JSON test data
- Git and GitHub
- GitHub Actions

## Scenarios
- Valid, invalid and locked-user login
- Product listing and sorting
- Add/remove cart items
- Checkout and order confirmation

## Setup
Install Node.js (LTS), then run:

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test
npm run test:headed
npm run test:chrome
npm run test:report
npm run test:debug
```

## Reports and debugging
HTML reports are generated in `playwright-report/`. Screenshots are captured on failure, and traces are recorded on the first retry.

## CI
GitHub Actions runs the tests on pushes and pull requests targeting `main`.
