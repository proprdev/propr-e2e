# propr-e2e
Disposable fixture for ProPR release qualification

## Release check summary utility

`src/releaseCheck.js` exports `summarizeChecks(checks)`, a deterministic helper for
summarizing an array of release-qualification checks.

### Usage

```js
const { summarizeChecks } = require('./src/releaseCheck');

const summary = summarizeChecks([
  { name: 'lint', passed: true },
  { name: 'build', passed: true },
  { name: 'unit-tests', passed: false },
]);

// summary => { total: 3, passed: 2, failed: 1, failedNames: ['unit-tests'], allPassed: false }
```

Each entry in `checks` must be an object with a non-empty string `name` and a
boolean `passed`. `summarizeChecks` throws a `TypeError` if:

- `checks` is not an array
- any entry is not a valid `{ name, passed }` object
- any two entries share the same `name`

The returned `failedNames` array preserves the input order. The returned
`allPassed` boolean is `true` exactly when `failed` is zero, including for
empty input.

### Running tests

This project requires Node.js 22+ and has no runtime dependencies. Tests use the
built-in `node:test` runner:

```sh
npm test
```
