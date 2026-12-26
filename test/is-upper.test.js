import test from 'node:test';
import assert from 'node:assert/strict';
import { isUpper } from '../src/is-upper.js';

test('accepts upper case', () => assert.equal(isUpper('ABC'), true));
