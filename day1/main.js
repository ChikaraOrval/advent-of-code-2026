const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

const count = (id) => input.filter(x => x === id).length;
const ids = [...new Set(input)];

const part1 = () => {
  const [a, b, c] = ids.sort((x, y) => count(y) - count(x));
  return a * b * c;
};

const part2 = () => {
  const [a, b, c] = ids.sort((x, y) => count(x) - count(y));
  return a * b * c;
};

console.log(`${part1()} ${part2()}`);
