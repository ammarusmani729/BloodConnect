import test from 'node:test';
import assert from 'node:assert/strict';
import { getLaunchMode, SPLASH_DURATION_MS } from '../src/components/launch/launchState.js';

test('new and invalid sessions see welcome', () => {
  for (const value of [null, '', 'invalid json', '{}', 'null', 'false']) {
    assert.equal(getLaunchMode('/', value), 'welcome');
  }
});
test('returning donors see a timed splash on initial load', () => {
  assert.equal(getLaunchMode('/', JSON.stringify({ id: 'donor-1' })), 'splash');
  assert.equal(SPLASH_DURATION_MS, 3500);
});
test('internal navigation does not repeat the splash for signed-in users', () => {
  assert.equal(getLaunchMode('/', JSON.stringify({ id: 'donor-1' }), false), null);
  assert.equal(getLaunchMode('/', null, false), 'welcome');
});
test('deep links remain accessible to the router', () => {
  for (const path of ['/login', '/register', '/request', '/dashboard']) {
    assert.equal(getLaunchMode(path, null), null);
  }
});
