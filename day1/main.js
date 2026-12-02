const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

const part1 = () => {
  const count = (id) => input.filter(x => x === id).length;
  const [a, b, c] = [...new Set(input)].sort((x, y) => count(y) - count(x));
  return a * b * c;
};

console.log(part1());
