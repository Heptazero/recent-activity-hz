import assert from 'node:assert/strict';
import test from 'node:test';

import { defaultActivityOpacity, normalizeActivityColors } from '../color-settings.ts';

test('keeps valid saved colors and opacity while rejecting malformed values', () => {
  assert.equal(defaultActivityOpacity, 10);
  assert.deepEqual(normalizeActivityColors({
    created: { color: '#A1B2C3', opacity: 0 },
    modified: { color: 'red', opacity: 45 },
    opened: { color: '#123456', opacity: 150 },
    unknown: { color: '#ffffff', opacity: 50 },
  }), {
    created: { color: '#a1b2c3', opacity: 0 },
    modified: { color: undefined, opacity: 45 },
    opened: { color: '#123456', opacity: undefined },
  });
  assert.deepEqual(normalizeActivityColors(null), {});
});
