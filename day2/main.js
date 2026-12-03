const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8').trim();

const next = (position, color) => {
  do position++; while ('roygbv'[position % 6] !== color);
  return position;
};

const part1 = () => {
  let position = 0;
  for (const color of input) {
    do position++; while ('roygbv'[position % 6] !== color);
  }
  return position;
};

const part2 = () => {
  const remaining = [...input];
  let position = 0;
  while (remaining.length) {
    const farthest = remaining.reduce((a, b) => next(position, b) > next(position, a) ? b : a);
    position = next(position, farthest);
    remaining.splice(remaining.indexOf(farthest), 1);
  }
  return position;
};

console.log(`${part1()} ${part2()}`);
