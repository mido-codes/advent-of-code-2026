// AoC 2026 – Tag NN
// Puzzle: https://adventofcode.com/2026/day/NN
'use strict';
const { readFileSync } = require('fs');
const { join } = require('path');

// ---------- Lösung ----------

function part1(text) {
  const lines = text.split('\n');
  // TODO: Teil 1 lösen
  return undefined;
}

function part2(text) {
  const lines = text.split('\n');
  // TODO: Teil 2 lösen
  return undefined;
}

// ---------- Start (dieser Teil bleibt meist unverändert) ----------

const onlyExample = process.argv.includes('--example');
const files = onlyExample
  ? [['Beispiel', 'example.txt']]
  : [['Beispiel', 'example.txt'], ['Eingabe', 'input.txt']];

for (const [label, file] of files) {
  const text = readFileSync(join(__dirname, file), 'utf8').trim();
  const r1 = part1(text);
  if (r1 !== undefined) console.log(`${label} Teil 1: ${r1}`);
  const r2 = part2(text);
  if (r2 !== undefined) console.log(`${label} Teil 2: ${r2}`);
}
