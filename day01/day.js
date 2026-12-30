'use strict';
const { readFileSync } = require('fs');
const { join } = require('path');

function part1(text) {
  const lines = text.split('\n');
  const occurences = lines.map(str => +str).reduce((acc, e) =>
     acc.set(e, (acc.get(e) || 0) + 1), new Map())
  const top3 = [...occurences]
    .sort((a, b) => a[1] - b[1]).reverse()
    .slice(0,3)
  console.log(top3[0][0] * top3[1][0] * top3[2][0])
}

function part2(text) {
  const lines = text.split('\n');
  const occurences = lines.map(str => +str).reduce((acc, e) =>
     acc.set(e, (acc.get(e) || 0) + 1), new Map())
  const top3 = [...occurences]
    .sort((a, b) => a[1] - b[1])
    .slice(0,3)
  console.log(top3[0][0] * top3[1][0] * top3[2][0])
}

const text = readFileSync(join(__dirname, 'input.txt'), 'utf8').trim();
const r1 = part1(text);
if (r1 !== undefined) console.log(`Teil 1: ${r1}`);
const r2 = part2(text);
if (r2 !== undefined) console.log(`Teil 2: ${r2}`);
