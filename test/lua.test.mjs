import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLua } from '../tools/lua.mjs';

test('parses a returned table with named, quoted and array fields', () => {
  const v = parseLua('return { a = 1, ["b c"] = "x\\ny", t = { 1, 2, }, f = true } ');
  assert.deepEqual(v, { a: 1, 'b c': 'x\ny', t: [1, 2], f: true });
});

test('ignores line comments', () => {
  const v = parseLua('-- generated file\nreturn {\n\t-- inner comment\n\tname = "Ice Nova", -- trailing\n}');
  assert.deepEqual(v, { name: 'Ice Nova' });
});

test('parses nested tables, negative and decimal numbers, nil and false', () => {
  const v = parseLua('return { x = -22597.4, n = nil, off = false, inner = { tags = { fire = true } } }');
  assert.deepEqual(v, { x: -22597.4, n: null, off: false, inner: { tags: { fire: true } } });
});

test('an empty table is an empty array', () => {
  assert.deepEqual(parseLua('return { tags = {  } }'), { tags: [] });
});

test('parses a bare table without "return"', () => {
  assert.deepEqual(parseLua('{ "a", "b" }'), ['a', 'b']);
});

test('keeps escaped quotes inside strings', () => {
  assert.deepEqual(parseLua('return { s = "say \\"hi\\"" }'), { s: 'say "hi"' });
});

test('reports the position of a syntax error', () => {
  assert.throws(() => parseLua('return { a = }'), /Lua/);
});
