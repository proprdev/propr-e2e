'use strict';

/**
 * Summarizes an array of release-qualification checks.
 *
 * @param {Array<{name: string, passed: boolean}>} checks
 * @returns {{total: number, passed: number, failed: number, failedNames: string[], allPassed: boolean}}
 */
function summarizeChecks(checks) {
  if (!Array.isArray(checks)) {
    throw new TypeError('checks must be an array');
  }

  const seenNames = new Set();
  let passed = 0;
  const failedNames = [];

  for (const check of checks) {
    if (typeof check !== 'object' || check === null || Array.isArray(check)) {
      throw new TypeError('each check must be an object');
    }

    const { name, passed: didPass } = check;

    if (typeof name !== 'string' || name.trim().length === 0) {
      throw new TypeError('each check must have a non-empty string name');
    }

    if (typeof didPass !== 'boolean') {
      throw new TypeError('each check must have a boolean passed property');
    }

    if (seenNames.has(name)) {
      throw new TypeError(`duplicate check name: ${name}`);
    }
    seenNames.add(name);

    if (didPass) {
      passed += 1;
    } else {
      failedNames.push(name);
    }
  }

  return {
    total: checks.length,
    passed,
    failed: failedNames.length,
    failedNames,
    allPassed: failedNames.length === 0,
  };
}

module.exports = { summarizeChecks };
