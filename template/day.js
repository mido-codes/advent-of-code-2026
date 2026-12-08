'use strict';
const { readFileSync } = require('fs');
const { join } = require('path');

function part1(text) {
  const lines = text.split('\n');
}

function part2(text) {
  const lines = text.split('\n');
}

const text = readFileSync(join(__dirname, 'input.txt'), 'utf8').trim();
const r1 = part1(text);
if (r1 !== undefined) console.log(`Teil 1: ${r1}`);
const r2 = part2(text);
if (r2 !== undefined) console.log(`Teil 2: ${r2}`);
