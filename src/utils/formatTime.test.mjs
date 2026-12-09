import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTime } from './formatTime.ts';

test('formats elapsed time as mm:ss.cs', () => {
  assert.equal(formatTime(0), '00:00.00');
  assert.equal(formatTime(12_450), '00:12.45');
  assert.equal(formatTime(65_230), '01:05.23');
});
