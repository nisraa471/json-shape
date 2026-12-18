'use strict';
// Infer a compact "shape" summary from any JSON value.

function typeOf(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (Number.isInteger(v)) return 'integer';
  return typeof v; // number, string, boolean, object
}

// Merge a list of values into one shape description.
// Returns { types: {type: count}, fields?: {name: {shape, count}}, items?: shape, total }
function infer(values) {
  const shape = { total: values.length, types: {} };
  const objs = [];
  const items = [];
  for (const v of values) {
    const t = typeOf(v);
    shape.types[t] = (shape.types[t] || 0) + 1;
    if (t === 'object') objs.push(v);
    if (t === 'array') items.push(...v);
  }
  if (objs.length) {
    const byKey = {};
    for (const o of objs) {
      for (const k of Object.keys(o)) (byKey[k] = byKey[k] || []).push(o[k]);
    }
    shape.fields = {};
    for (const k of Object.keys(byKey)) {
      shape.fields[k] = { shape: infer(byKey[k]), count: byKey[k].length, of: objs.length };
    }
  }
  if (Object.keys(shape.types).includes('array')) shape.items = infer(items);
  return shape;
}

function typeLabel(shape) {
  return Object.keys(shape.types).sort().join(' | ');
}

// Render a shape as an indented tree. Fields missing in some objects are marked optional (?).
function render(shape, indent = '') {
  const lines = [];
  if (shape.fields) {
    for (const [k, f] of Object.entries(shape.fields)) {
      const opt = f.count < f.of ? '?' : '';
      lines.push(`${indent}${k}${opt}: ${typeLabel(f.shape)}`);
      lines.push(...render(f.shape, indent + '  '));
    }
  }
  if (shape.items && shape.items.total > 0) {
    lines.push(`${indent}[] items: ${typeLabel(shape.items)}`);
    lines.push(...render(shape.items, indent + '  '));
  }
  return lines;
}

module.exports = { infer, render, typeOf, typeLabel };
