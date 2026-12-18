const test = require('node:test');
const assert = require('node:assert');
const { infer, render, typeOf } = require('../src');

test('typeOf distinguishes integer, number, null, array', () => {
  assert.strictEqual(typeOf(1), 'integer');
  assert.strictEqual(typeOf(1.5), 'number');
  assert.strictEqual(typeOf(null), 'null');
  assert.strictEqual(typeOf([]), 'array');
});

test('optional fields and unions are reported', () => {
  const data = { users: [{ id: 1, name: 'a' }, { id: 2, name: null, tag: 'x' }] };
  const out = render(infer([data])).join('\n');
  assert.match(out, /users: array/);
  assert.match(out, /id: integer/);
  assert.match(out, /name: null \| string/);
  assert.match(out, /tag\?: string/);
});

test('empty array has no item lines', () => {
  assert.deepStrictEqual(render(infer([{ a: [] }])), ['a: array']);
});
