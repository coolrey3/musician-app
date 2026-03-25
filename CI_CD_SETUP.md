# CI/CD Infrastructure Setup

This document describes the continuous integration and development infrastructure added to the musician-app project.

## Overview

The project now includes a comprehensive CI/CD pipeline with automated testing, linting, code formatting, security scanning, and dependency management.

## Components

### 1. GitHub Actions CI Pipeline (`.github/workflows/ci.yml`)

**Triggers:**

- Push to any branch
- Pull requests to master/main

**Jobs:**

#### Lint and Test

- Runs on Node.js versions: 18.x, 20.x, 22.x
- Steps:
  1. Checkout repository
  2. Setup Node.js with npm caching
  3. Install dependencies (`npm ci`)
  4. Run ESLint (`npm run lint`)
  5. Check code formatting (`npm run format:check`)
  6. Run tests with coverage (`npm run test:coverage`)
  7. Upload coverage to Codecov (Node 20.x only)

#### Security

- Runs npm audit to check for vulnerable dependencies
- Reports outdated dependencies
- Non-blocking (continues on error)

### 2. ESLint Configuration (`.eslintrc.json`)

**Rules enforced:**

- No `var` declarations (prefer `const`/`let`)
- Mandatory semicolons
- Single quotes for strings
- 2-space indentation
- Trailing commas in multiline structures
- Consistent function spacing
- No trailing whitespace
- Maximum 1 empty line between code blocks

**Environment:**

- Node.js globals
- ES2021 features
- Jest testing globals

### 3. Prettier Configuration (`.prettierrc`)

**Formatting rules:**

- Single quotes
- Semicolons required
- Trailing commas (always in multiline)
- 2-space tabs
- 100 character line width
- LF line endings (Unix-style)

### 4. JSConfig (Type Checking)

**`jsconfig.json` enables:**

- JavaScript type checking (`checkJs: true`)
- Better IDE autocomplete
- Module resolution hints
- Paths configuration for cleaner imports

This provides TypeScript-like type safety without converting to TypeScript.

### 5. Dependabot (`.github/dependabot.yml`)

**Automated dependency updates:**

- Weekly schedule (Mondays)
- Maximum 5 open PRs at once
- Automatic labels: `dependencies`, `automated`
- Commit message prefix: `chore(deps)`

### 6. Improved Package Scripts

```bash
npm run lint              # Check code style
npm run lint:fix          # Auto-fix style issues
npm run format            # Format all files
npm run format:check      # Check formatting without changes
npm run test              # Run tests
npm run test:watch        # Watch mode for development
npm run test:coverage     # Generate coverage report
npm run precommit         # Run all checks before commit
```

### 7. Jest Coverage Configuration

**Coverage thresholds:**

- Branches: 60%
- Functions: 70%
- Lines: 70%
- Statements: 70%

**Coverage reports generated:**

- Text (console output)
- LCOV (for Codecov)
- HTML (viewable in browser)
- JSON (machine-readable)

**Tracked files:**

- `app.js`
- `routes/**/*.js`
- `models/**/*.js`
- `store/**/*.js`

### 8. Git Ignore Improvements

**Excluded from repository:**

- Dependencies (`node_modules/`)
- Test artifacts (`.jest-cache/`, `coverage/`)
- Environment files (`.env*`)
- Build outputs (`dist/`, `build/`)
- IDE configs (`.vscode/`, `.idea/`)
- OS files (`.DS_Store`, `Thumbs.db`)
- Log files

## Setting Up Codecov (Optional)

To enable code coverage reporting:

1. Sign up at https://codecov.io
2. Connect your GitHub repository
3. Add `CODECOV_TOKEN` to GitHub Secrets:
   - Go to repository Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `CODECOV_TOKEN`
   - Value: (token from Codecov dashboard)

Coverage reports will automatically upload on every CI run.

## Development Workflow

### Before Committing

```bash
npm run precommit  # Runs lint, format check, and tests
```

### Fixing Issues

```bash
npm run lint:fix   # Auto-fix ESLint issues
npm run format     # Auto-format all files
```

### Running Tests

```bash
npm test                # Run all tests
npm run test:watch      # Watch mode for TDD
npm run test:coverage   # Generate coverage report
```

### Viewing Coverage

After running `npm run test:coverage`, open `coverage/lcov-report/index.html` in a browser.

## CI Pipeline Status

The CI pipeline will:

- ✅ **Pass** if all tests pass, linting succeeds, and formatting is correct
- ❌ **Fail** if any tests fail, linting errors exist, or formatting is incorrect

Pull requests cannot be merged until CI passes.

## Maintenance

### Updating Dependencies

Dependabot will automatically create PRs for dependency updates weekly. Review and merge these PRs to keep dependencies current.

### Manual Dependency Updates

```bash
npm outdated           # Check for outdated packages
npm update             # Update within semver ranges
npm audit              # Check for vulnerabilities
npm audit fix          # Auto-fix vulnerable dependencies
```

## Future Enhancements

Consider adding:

- [ ] End-to-end testing with Playwright/Cypress
- [ ] Performance testing
- [ ] Docker containerization + CI
- [ ] Deployment automation
- [ ] Staging environment
- [ ] Integration with Sentry or similar error tracking
- [ ] Code quality badges in README
- [ ] Automated release notes generation

## Troubleshooting

### CI Fails on Formatting

Run locally:

```bash
npm run format
git add -A
git commit --amend --no-edit
git push --force-with-lease
```

### Tests Pass Locally But Fail in CI

- Check Node.js version differences (CI tests on 18.x, 20.x, 22.x)
- Ensure all dependencies are in `package.json`
- Check for environment-specific issues

### ESLint Errors

```bash
npm run lint           # See all errors
npm run lint:fix       # Auto-fix what's possible
```

For errors that can't be auto-fixed, manually correct the code or add eslint-disable comments if necessary.

## Questions?

See the following resources:

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [ESLint Rules Reference](https://eslint.org/docs/rules/)
- [Prettier Options](https://prettier.io/docs/en/options.html)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
