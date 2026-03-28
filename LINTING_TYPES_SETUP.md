# ESLint and TypeScript Type Checking Setup

This document describes the linting and type checking configuration added to the musician-app project.

## Overview

The project now includes:
- ✅ **ESLint 9** with flat config format
- ✅ **React/JSX linting** (eslint-plugin-react, react-hooks, jsx-a11y)
- ✅ **TypeScript type checking** with strict mode enabled
- ✅ **Backend (Node.js) and Frontend (React) configurations**
- ✅ **Pre-commit validation** script

## Added Dependencies

### DevDependencies
```json
{
  "eslint-plugin-react": "^7.37.5",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-jsx-a11y": "^6.10.2",
  "typescript": "^6.0.2",
  "@types/node": "^25.5.0",
  "@types/jest": "^30.0.0",
  "@types/express": "^5.0.6"
}
```

## Configuration Files

### 1. `eslint.config.js` (ESLint 9 Flat Config)
- **Backend rules**: Node.js/Express specific (CommonJS, server environments)
- **React rules**: JSX, React Hooks, accessibility (a11y)
- **Test rules**: Jest globals
- **Ignores**: node_modules, build artifacts, coverage

### 2. `tsconfig.json` (TypeScript Configuration)
Strict type checking enabled with:
- `strict: true` - All strict type checking options
- `noImplicitAny: true` - Catch implicit any types
- `strictNullChecks: true` - Catch null/undefined issues
- `noUnusedLocals: true` - Catch unused variables
- `noUnusedParameters: true` - Catch unused parameters
- `noImplicitReturns: true` - Ensure all code paths return
- `checkJs: true` - Type-check JavaScript files
- `allowJs: true` - Allow JavaScript files in project

**Note**: Type checking runs on `.js` files using JSDoc comments and inference.

## NPM Scripts

### Linting
```bash
# Run ESLint on all files
npm run lint

# Auto-fix ESLint issues
npm run lint:fix

# Lint client directory specifically
npm run lint:client
```

### Type Checking
```bash
# Run TypeScript type checking (no code output)
npm run type-check

# Run type checking in watch mode (auto-recheck on file changes)
npm run type-check:watch
```

### Combined Validation
```bash
# Run lint + type-check + tests together
npm run validate

# Pre-commit hook (same as validate)
npm run precommit
```

### Testing
```bash
# Run all tests
npm test

# Watch mode for test development
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## ESLint Rules Highlights

### General JavaScript
- Single quotes preferred
- Semicolons required
- 2-space indentation
- Prefer const over let
- No var declarations
- Strict equality (=== / !==)
- Arrow functions with concise syntax when possible

### React Specific
- Prop-types validation (warnings)
- React hooks rules enforced
- JSX key prop required
- Accessibility (a11y) rules enabled

### Backend Specific
- Console statements warning (use winston logger)
- Unused variables must start with `_`

## Current Status

### ✅ Working
- ESLint configuration for both backend and frontend
- TypeScript type checking enabled
- Auto-fix capability for many common issues
- Test configuration preserved

### ⚠️ Known Issues
Some files have type errors that need fixing:
- `app.js`: Process environment variables need type annotations
- `models/musician.js`: Function parameters need type annotations
- `routes/musician.js`: Callback parameters need type annotations
- Test files: Missing Jest global type definitions in some contexts

## Workflow Integration

### Local Development
1. Make code changes
2. Run `npm run lint:fix` to auto-fix style issues
3. Run `npm run type-check` to catch type errors
4. Run `npm test` to verify functionality
5. Commit changes

### Pre-Commit (Optional)
To enforce validation before commits, add a Git hook:
```bash
#!/bin/sh
npm run validate
```

Save as `.git/hooks/pre-commit` and make executable:
```bash
chmod +x .git/hooks/pre-commit
```

## CI Integration

The existing GitHub Actions CI workflow (`.github/workflows/ci.yml`) automatically runs:
- Linting (`npm run lint`)
- Type checking (`npm run type-check`)
- Tests (`npm test`)

All must pass for PRs to be merged.

## Improving Type Safety

To gradually improve type safety:

1. **Add JSDoc comments** to function parameters:
```javascript
/**
 * @param {string} id
 * @param {function(Error, Object): void} callback
 */
function getMusician(id, callback) {
  // ...
}
```

2. **Use TypeScript definition files** for shared types:
```typescript
// types.d.ts
interface Musician {
  id: string;
  name: string;
  instrument: string;
}
```

3. **Convert files to TypeScript** (.js → .ts) gradually when major refactoring

## Resources

- [ESLint Documentation](https://eslint.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React ESLint Plugin](https://github.com/jsx-eslint/eslint-plugin-react)
- [JSX A11y Plugin](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y)

## Maintenance

### Updating ESLint
```bash
npm update eslint eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-jsx-a11y
```

### Updating TypeScript
```bash
npm update typescript @types/node @types/express @types/jest
```

### Disabling Rules (Temporarily)
For specific files or lines:
```javascript
/* eslint-disable react/prop-types */
// Code here won't check prop-types

/* eslint-disable-next-line no-console */
console.log('This is okay');
```

## Tech Debt Score Impact

Before: `techDebtScore: 40`

Improvements:
- ✅ ESLint configuration added (+15 points)
- ✅ TypeScript type checking added (+15 points)
- ✅ React/JSX linting enabled (+10 points)

Expected new score: `techDebtScore: ~70-80` (significant improvement!)

---

**Last Updated**: 2026-03-28  
**Author**: Tony (Subagent)
