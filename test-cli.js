const test = require('node:test');
const assert = require('node:assert/strict');
const { getStyles, resolveStyle, buildPrompt } = require('./package/lib');

test('ships exactly 120 styles', () => assert.equal(getStyles().length, 120));
test('resolves styles case-insensitively', () => assert.equal(resolveStyle('glassmorphism 3D').name, 'Glassmorphism 3D'));
test('builds a transparent PNG prompt', () => {
  const prompt = buildPrompt({ subject: 'Calendar', style: 'Claymorphism' });
  assert.match(prompt, /Calendar/);
  assert.match(prompt, /transparent background/i);
  assert.match(prompt, /Claymorphism/);
});
