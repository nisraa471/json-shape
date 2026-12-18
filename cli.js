#!/usr/bin/env node
'use strict';
// Usage: node cli.js <file.json | -> [--json]
const fs = require('fs');
const { infer, render, typeLabel } = require('./src');

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const file = args.find((a) => a !== '--json');
if (!file) {
  console.error('usage: node cli.js <file.json | -> [--json]');
  process.exit(2);
}
let data;
try {
  const text = fs.readFileSync(file === '-' ? 0 : file, 'utf8');
  data = JSON.parse(text);
} catch (e) {
  console.error('error: ' + e.message);
  process.exit(1);
}
const shape = infer([data]);
if (asJson) console.log(JSON.stringify(shape, null, 2));
else console.log([`root: ${typeLabel(shape)}`, ...render(shape, '  ')].join('\n'));
