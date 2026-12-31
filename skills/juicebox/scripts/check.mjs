#!/usr/bin/env node
// Check the installed skill without starting the worker, reading secrets or making requests.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 15)) throw Error('Use Node 22.15 or newer.');
const root = fileURLToPath(new URL('./juicebox/', import.meta.url));
const { version, files } = JSON.parse(readFileSync(join(root, 'build.json')));
for (const [file, hash] of Object.entries(files)) {
  if (file.startsWith('/') || file.split(/[\\/]/).includes('..')) throw Error('Invalid package path');
  if (
    createHash('sha256')
      .update(readFileSync(join(root, file)))
      .digest('hex') !== hash
  )
    throw Error('Missing or changed Juicebox file ' + file);
}
console.log('Juicebox ' + version + ' · verified ' + Object.keys(files).length + ' files');
const { chromium } = await import('./juicebox/vendor/browser/index.mjs');
let browser;
try {
  browser = await chromium.launch({
    headless: true,
    chromiumSandbox: true,
    executablePath: process.env.JUICEBOX_CHROME || undefined,
    env: Object.fromEntries(
      ['HOME', 'PATH', 'TMPDIR', 'LANG', 'SystemRoot']
        .filter((k) => process.env[k])
        .map((k) => [k, process.env[k]]),
    ),
    timeout: 15000,
  });
  const page = await browser.newPage();
  await page.setContent('<h1>Juicebox</h1>');
  await page.screenshot({ type: 'jpeg' });
  console.log('Local Chromium capture passed. No model request was made.');
} catch (error) {
  console.error(error.message.split('\n')[0]);
  console.error(
    'Configure JUICEBOX_CHROME or run npx --yes playwright-core@1.66.1 install chromium --only-shell',
  );
  process.exitCode = 1;
} finally {
  await browser?.close();
}
