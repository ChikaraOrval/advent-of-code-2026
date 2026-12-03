const fs = require('fs');
const grid = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

const part1 = () => {
  let squares = 0;
  for (let row = 0; row < grid.length; row++) {
    for (let column = 0; column < grid[row].length; column++) {
      if (grid[row][column] !== '#') continue;
      for (let size = 1; grid[row + size]?.[column + size]; size++) {
        const topRight = grid[row][column + size];
        const bottomLeft = grid[row + size][column];
        const bottomRight = grid[row + size][column + size];
        if (topRight === '#' && bottomLeft === '#' && bottomRight === '#') squares++;
      }
    }
  }
  return squares;
};

console.log(part1());
