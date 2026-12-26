import test from 'node:test';
import assert from 'node:assert/strict';
import { isUpper } from '../src/is-upper.js';

test('accepts upper case', () => assert.equal(isUpper('ABC'), true));
test('rejects text with a lower-case letter', () => assert.equal(isUpper('AbC'), false));
test('rejects text without letters', () => {
  assert.equal(isUpper(''), false);
  assert.equal(isUpper('123'), false);
});
