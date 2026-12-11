import assert from 'node:assert/strict';
import test from 'node:test';
import { createMemoryN0ctInstallPromptIntegration } from '../src/pwa-install-prompt.mjs';

test('injects the install suggestion only into production builds', () => {
  const calls = [];
  const integration = createMemoryN0ctInstallPromptIntegration();
  integration.hooks['astro:config:setup']({
    command: 'build',
    injectScript: (...args) => calls.push(args),
  });

  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'page');
  const script = calls[0][1];
  assert.match(script, /beforeinstallprompt/);
  assert.match(script, /promptEvent\.prompt\(\)/);
  assert.match(script, /promptEvent\.userChoice/);
  assert.match(script, /appinstalled/);
  assert.match(script, /display-mode: standalone/);
  assert.match(script, /Add to Home Screen/);
  assert.match(script, /dismissedUntil/);
});

test('does not inject production install UI during development', () => {
  const calls = [];
  const integration = createMemoryN0ctInstallPromptIntegration();
  integration.hooks['astro:config:setup']({
    command: 'dev',
    injectScript: (...args) => calls.push(args),
  });
  assert.equal(calls.length, 0);
});
