# musician-app

NodeJS / React sample app for AWS CI/CD pipeline tutorial

https://www.youtube.com/watch?v=NwzJCSPSPZs

## Development Setup

This project includes comprehensive linting and type checking:

- **ESLint**: Code style and quality checks (React + Node.js)
- **TypeScript**: Static type checking for JavaScript files
- **Jest**: Unit and integration testing
- **CI/CD**: Automated testing via GitHub Actions

### Quick Start

```bash
# Install dependencies
npm install

# Run linter
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Run TypeScript type checking
npm run type-check

# Run all tests
npm test

# Run everything (lint + type-check + tests)
npm run validate
```

## Documentation

- **[CI/CD Setup](./CI_CD_SETUP.md)** - GitHub Actions pipeline configuration
- **[Linting & Type Checking](./LINTING_TYPES_SETUP.md)** - ESLint and TypeScript setup guide

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: React 16
- **Testing**: Jest + Supertest
- **Validation**: Yup
- **Logging**: Winston
- **Code Quality**: ESLint + TypeScript

## Contributing

Before submitting PRs, ensure all checks pass:

```bash
npm run validate
```

This runs:
1. ESLint (auto-fixable style issues)
2. TypeScript type checking
3. All test suites

The CI pipeline will automatically verify these on every pull request.
