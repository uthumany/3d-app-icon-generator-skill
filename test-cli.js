const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { getStyles, resolveStyle, buildPrompt, validatePng } = require('./package/lib');

const cli = path.join(__dirname, 'package/bin/3d-app-icon-generator.js');
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

test('ships exactly 120 styles', () => assert.equal(getStyles().length, 120));
test('resolves styles case-insensitively', () => assert.equal(resolveStyle('glassmorphism 3D').name, 'Glassmorphism 3D'));
test('builds a transparent PNG prompt', () => {
  const prompt = buildPrompt({ subject: 'Calendar', style: 'Claymorphism' });
  assert.match(prompt, /Calendar/);
  assert.match(prompt, /transparent background/i);
  assert.match(prompt, /Claymorphism/);
});

test('rejects unknown commands with a non-zero exit code', () => {
  const result = run('bogus');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Unknown command: bogus/);
});

test('reports CLI errors as JSON when --json is passed', () => {
  const result = run('--json', 'bogus');
  assert.equal(result.status, 1);
  assert.match(JSON.parse(result.stderr).error, /Unknown command/);
});

test('prints usage for help, --help, and no arguments', () => {
  for (const args of [['help'], ['--help'], ['-h'], []]) {
    const result = run(...args);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /3D App Icon Generator CLI/);
  }
});

test('prompt emits machine-readable JSON with the resolved style', () => {
  const result = run('prompt', '--subject', 'Calendar', '--style', 'Claymorphism', '--json');
  assert.equal(result.status, 0);
  const parsed = JSON.parse(result.stdout);
  assert.equal(parsed.style.name, 'Claymorphism');
  assert.match(parsed.prompt, /Calendar/);
});

test('a flag used as a missing value falls back instead of swallowing the flag', () => {
  const result = run('prompt', '--subject', '--style', 'Claymorphism');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /subject is required/);
});

test('validate rejects a directory with a clear error', () => {
  const result = run('validate', 'package');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Not a file/);
});

const tempPng = (bytes) => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'icon-')), 'icon.png');
  fs.writeFileSync(file, bytes);
  return file;
};

const pngBytes = ({ width = 1024, height = 1024, colorType = 6, bitDepth = 8, size = 150 * 1024 } = {}) => {
  const file = Buffer.alloc(size);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(file, 0);
  file.writeUInt32BE(13, 8);
  file.write('IHDR', 12, 'ascii');
  file.writeUInt32BE(width, 16);
  file.writeUInt32BE(height, 20);
  file[24] = bitDepth;
  file[25] = colorType;
  return file;
};

test('validate accepts a square RGBA PNG in the size target', () => {
  const png = validatePng('docs/assets/file-manager.png');
  assert.equal(png.isPng, true);
  assert.equal(png.square, true);
  assert.equal(png.width, 512);
  assert.equal(png.height, 512);
  assert.equal(png.colorTypeName, 'RGBA');
  assert.equal(png.hasAlpha, true);
  assert.equal(png.withinTarget, true);
  assert.equal(png.valid, true);
  assert.deepEqual(png.problems, []);

  const result = run('validate', 'docs/assets/file-manager.png', '--json');
  assert.equal(result.status, 0);
  assert.equal(JSON.parse(result.stdout).valid, true);
});

test('validate rejects a non-square PNG', () => {
  const result = validatePng(tempPng(pngBytes({ width: 1024, height: 768 })));
  assert.equal(result.square, false);
  assert.equal(result.valid, false);
  assert.match(result.problems.join(' '), /1024x768; app icons must be square/);
});

test('validate rejects a PNG without an alpha channel', () => {
  const result = validatePng(tempPng(pngBytes({ colorType: 2 })));
  assert.equal(result.hasAlpha, false);
  assert.equal(result.valid, false);
  assert.match(result.problems.join(' '), /No alpha channel \(color type RGB\)/);
});

test('validate rejects files outside the size target and non-PNG bytes', () => {
  const tiny = validatePng(tempPng(pngBytes({ size: 64 })));
  assert.equal(tiny.withinTarget, false);
  assert.match(tiny.problems.join(' '), /below the 100 KB minimum/);

  const huge = validatePng(tempPng(pngBytes({ size: 400 * 1024 })));
  assert.equal(huge.valid, false);
  assert.match(huge.problems.join(' '), /above the 300 KB maximum/);

  const text = validatePng(tempPng(Buffer.from('not a png at all, just some text padding to pass 24 bytes')));
  assert.equal(text.isPng, false);
  assert.equal(text.valid, false);
  assert.match(text.problems.join(' '), /not a PNG/);

  const result = run('validate', tempPng(pngBytes({ colorType: 2 })));
  assert.equal(result.status, 2);
});
