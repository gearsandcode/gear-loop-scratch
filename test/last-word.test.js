import test from 'node:test';
import assert from 'node:assert/strict';
import { lastWord } from '../src/last-word.js';

test('returns the last word', () => assert.equal(lastWord('one two'), 'two'));
