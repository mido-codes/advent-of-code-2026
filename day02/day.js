'use strict';
const { readFileSync } = require('fs');
const { join } = require('path');


function calcDistance(lines) {
  var robot = "r"
  const colors = ["r", "o", "y", "g", "b", "v"]
  var traveled = 0

  for (var line of lines) {
    let indexRobot = colors.indexOf(robot)
    let indexNext = colors.indexOf(line)

    if (robot === line) traveled += 6
    else if (indexNext < indexRobot) {
      traveled += (6 - (indexRobot - indexNext))
    }
    else {
      traveled += indexNext - indexRobot
    }
    robot = line
  }
  return traveled
}
function part1(text) {
  console.log(calcDistance(text))
}

function part2(text) {
  const colors = ["r", "o", "y", "g", "b", "v"]
  const values = {
    r: 6,
    v: 5,
    b: 4,
    g: 3,
    y: 2,
    o: 1
  }

  var chars = text.split("")
  chars.sort((a, b) => values[b] - values[a])
  console.log(calcDistance(chars.join("")))
}

const text = readFileSync(join(__dirname, 'input.txt'), 'utf8').trim();
const r1 = part1(text);
if (r1 !== undefined) console.log(`Teil 1: ${r1}`);
const r2 = part2(text);
if (r2 !== undefined) console.log(`Teil 2: ${r2}`);
