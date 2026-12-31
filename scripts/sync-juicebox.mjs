#!/usr/bin/env node
// Copy only the reviewed, built package. Do not read a user's library or configuration.
import { createHash } from 'node:crypto';
import {
  readFileSync,
  readdirSync,
  lstatSync,
  existsSync,
  mkdirSync,
  writeFileSync,
  renameSync,
  rmSync,
  mkdtempSync,
} from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url));
const [mode, path] = process.argv.slice(2);
if (!['--write', '--check'].includes(mode) || !path)
  throw Error('Use node scripts/sync-juicebox.mjs --check|--write /path/to/juice1');
const source = resolve(path),
  pkg = join(source, 'plugins/juicebox');
const skill = join(root, 'skills/juicebox'),
  dest = join(skill, 'scripts/juicebox');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const sha = (data) => createHash('sha256').update(data).digest('hex');
const { version, buildId, files } = readJson(join(pkg, 'build.json'));
assert.equal(readJson(join(pkg, 'plugin.json')).name, 'juicebox');
assert.equal(readJson(join(source, 'package.json')).version, version);
assert.equal(
  readJson(join(skill, '.claude-plugin/plugin.json')).version,
  version,
  'Update the collection version first',
);
const portable = new Map();
for (const [name, hash] of Object.entries(files)) {
  assert(
    !name
      .split('/')
      .some(
        (part) =>
          ['.', '..', 'node_modules', 'jobs', 'reviews', '.git'].includes(part) ||
          !part ||
          part.startsWith('.env'),
      ),
  );
  const location = join(pkg, name);
  assert(lstatSync(location).isFile(), name);
  const bytes = readFileSync(location);
  assert.equal(sha(bytes), hash, 'Unverified source file ' + name);
  // Playwright's recorder, trace UI and CLI training skills are unrelated to screen capture.
  if (/^vendor\/browser\/lib\/(tools|vite)\//.test(name)) continue;
  assert(
    /^(?:plugin\.json|mcp\.json|\.mcp\.json|\.codex-plugin\/plugin\.json|panel\.html|assets\/icon\.(png|svg)|src\/(mcp|daemon|run)\.mjs|skills\/juicebox\/(SKILL\.md|run\.mjs)|(?:public|samples|vendor\/browser)\/.+)$/.test(
      name,
    ),
    name,
  );
  if (/\.(mjs|js|json|md|html|css)$/.test(name)) {
    let s = bytes.toString('utf8');
    assert(
      !/(?:\/Users\/jakerains|sk-or-[a-zA-Z0-9_-]{15,}|-----BEGIN [A-Z ]*PRIVATE KEY|127\.0\.0\.1:\d+\/#open=)/.test(
        s,
      ),
      name,
    );
    if (!name.startsWith('vendor/')) s = s.replaceAll('this Mac', 'this computer');
    if (name === 'src/mcp.mjs')
      s = s.replace('Jake asks about his Juicebox marks', 'the user asks about their Juicebox marks');
    if (name === 'skills/juicebox/SKILL.md') {
      s = s
        .replace(/Jake/g, 'the user')
        .replaceAll(' his ', ' their ')
        .replaceAll("the Mac's", 'this computer’s')
        .replaceAll('their Mac', 'their computer')
        .replace(
          'No installation or key copying is needed.',
          'Use Node 22.15 or newer. For captures, configure JUICEBOX_CHROME or install the matching Chromium with the user’s permission. Never paste keys into chat.',
        )
        .replace(
          'Use the local `juicebox` MCP.',
          'Use the local `juicebox` MCP when connected. With the standalone skill, follow its CLI instructions and use `compare_generations` for a browser review.',
        )
        .replace(
          'No separate Juice login.',
          'No separate Juice login. For generation configure OPENROUTER_API_KEY in the worker environment or the macOS login Keychain. Use the user’s own credits.',
        );
    }
    portable.set(name, Buffer.from(s));
  } else portable.set(name, bytes);
}
// Collect license texts from the dependency graph of the actual build.
const require = createRequire(join(source, 'package.json'));
const { build } = require('esbuild');
const { Resvg } = require('@resvg/resvg-js');
const icon = new Resvg(portable.get('assets/icon.svg'), { fitTo: { mode: 'width', value: 512 } })
  .render()
  .asPng();
const iconFile = join(skill, '.claude-plugin/icon.png');
if (mode === '--write') writeFileSync(iconFile, icon);
assert(icon.equals(readFileSync(iconFile)), 'Claude listing icon differs');
const deps = new Set();
for (const [platform, entryPoints] of [
  ['node', ['src/mcp.mjs', 'src/daemon.mjs', 'skills/juicebox/run.mjs']],
  ['browser', ['panel/app.js']],
]) {
  const { metafile } = await build({
    absWorkingDir: source,
    entryPoints,
    platform,
    format: 'esm',
    outdir: 'dist',
    bundle: true,
    metafile: true,
    write: false,
    external: ['playwright-core'],
  });
  for (const mod of Object.keys(metafile.inputs)) {
    const name = mod.match(/^node_modules\/(?:.*node_modules\/)?(?:@[^/]+\/)?[^/]+/);
    if (name) deps.add(name[0]);
  }
}
let notices =
  'Juicebox bundled dependency notices\n\nPlaywright, icon and font notices accompany the files in vendor/browser, public, public/icons and samples.\n';
for (const mod of [...deps].sort()) {
  const dir = join(source, mod),
    dep = readJson(join(dir, 'package.json'));
  const licenses = readdirSync(dir)
    .filter((f) => /^(license|licence|notice)(\..*)?$/i.test(f))
    .sort();
  assert(licenses.length, 'Review license for ' + dep.name);
  notices +=
    '\n' +
    dep.name +
    ' ' +
    dep.version +
    '\n' +
    licenses.map((f) => readFileSync(join(dir, f), 'utf8')).join('\n') +
    '\n';
}
portable.set('THIRD_PARTY_NOTICES.txt', Buffer.from(notices));
const record = {
  version,
  buildId,
  distribution: 'AgentSkills',
  files: Object.fromEntries([...portable].map(([f, data]) => [f, sha(data)])),
};
portable.set('build.json', Buffer.from(JSON.stringify(record, null, 2) + '\n'));
if (mode === '--write') {
  const temp = mkdtempSync(join(dirname(dest), '.juicebox-'));
  try {
    for (const [name, data] of portable) {
      mkdirSync(dirname(join(temp, name)), { recursive: true });
      writeFileSync(join(temp, name), data);
    }
    if (existsSync(dest)) {
      // Do not overwrite files edited outside the exporter.
      assert(lstatSync(dest).isDirectory());
      const before = readJson(join(dest, 'build.json'));
      assert.equal(before.distribution, 'AgentSkills');
      for (const f of readdirSync(dest, { recursive: true })) {
        const p = join(dest, f);
        if (lstatSync(p).isDirectory() || f === 'build.json') continue;
        assert(lstatSync(p).isFile() && before.files[f] === sha(readFileSync(p)), 'Local edits in ' + f);
      }
      const backup = temp + '-previous';
      renameSync(dest, backup);
      try {
        renameSync(temp, dest);
      } catch (e) {
        renameSync(backup, dest);
        throw e;
      }
      rmSync(backup, { recursive: true });
    } else renameSync(temp, dest);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
for (const [name, bytes] of portable)
  assert(bytes.equals(readFileSync(join(dest, name))), 'Drift in ' + name);
assert.equal(
  readdirSync(dest, { recursive: true }).filter((f) => !lstatSync(join(dest, f)).isDirectory()).length,
  portable.size,
);
console.log(
  'Juicebox',
  version,
  buildId,
  'verified',
  portable.size,
  'files and',
  deps.size,
  'bundled dependency notices.',
);
