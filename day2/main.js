const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8').trim();

const part1 = () => {
  let position = 0;
  for (const color of input) {
    do position++; while ('roygbv'[position % 6] !== color);
  }
  return position;
};

console.log(part1());
