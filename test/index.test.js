const { test } = require('node:test');
const assert = require('node:assert/strict');
const { compile, stripTypes } = require('../src');

test('compiles and minifies', () => {
  const source = 'const total = 1 + 2;\nconsole.log(total);';
  const out = compile(source);
  assert.ok(out.length < source.length);
  assert.ok(out.includes('console.log('));
  assert.ok(!out.includes('\n'));
});

test('lowers optional chaining for an older target', () => {
  const out = compile('export const name = (user) => user?.name;', 'es2017');
  assert.ok(!out.includes('?.'));
});

test('removes types', () => {
  assert.equal(stripTypes('const n: number = 1;\nexport default n;'), 'const n = 1;\nexport default n;');
});
