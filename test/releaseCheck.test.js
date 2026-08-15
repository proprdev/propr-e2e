'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { summarizeChecks } = require('../src/releaseCheck');

test('all checks passed', () => {
  const result = summarizeChecks([
    { name: 'lint', passed: true },
    { name: 'build', passed: true },
  ]);

  assert.deepEqual(result, {
    total: 2,
    passed: 2,
    failed: 0,
    failedNames: [],
    allPassed: true,
  });
});

test('mixed results preserve input order in failedNames', () => {
  const result = summarizeChecks([
    { name: 'lint', passed: true },
    { name: 'build', passed: false },
    { name: 'unit-tests', passed: false },
    { name: 'e2e-tests', passed: true },
  ]);

  assert.deepEqual(result, {
    total: 4,
    passed: 2,
    failed: 2,
    failedNames: ['build', 'unit-tests'],
    allPassed: false,
  });
});

test('empty input returns zeroed summary', () => {
  const result = summarizeChecks([]);

  assert.deepEqual(result, {
    total: 0,
    passed: 0,
    failed: 0,
    failedNames: [],
    allPassed: true,
  });
});

test('throws TypeError when input is not an array', () => {
  assert.throws(() => summarizeChecks('not-an-array'), TypeError);
  assert.throws(() => summarizeChecks(null), TypeError);
  assert.throws(() => summarizeChecks(undefined), TypeError);
  assert.throws(() => summarizeChecks({}), TypeError);
});

test('throws TypeError for invalid entry shapes', () => {
  assert.throws(() => summarizeChecks([null]), TypeError);
  assert.throws(() => summarizeChecks(['lint']), TypeError);
  assert.throws(() => summarizeChecks([{ passed: true }]), TypeError);
  assert.throws(() => summarizeChecks([{ name: '', passed: true }]), TypeError);
  assert.throws(() => summarizeChecks([{ name: '   ', passed: true }]), TypeError);
  assert.throws(() => summarizeChecks([{ name: 'lint' }]), TypeError);
  assert.throws(() => summarizeChecks([{ name: 'lint', passed: 'yes' }]), TypeError);
  assert.throws(() => summarizeChecks([{ name: 123, passed: true }]), TypeError);
});

test('throws TypeError for duplicate names', () => {
  assert.throws(
    () =>
      summarizeChecks([
        { name: 'lint', passed: true },
        { name: 'lint', passed: false },
      ]),
    TypeError
  );
});
