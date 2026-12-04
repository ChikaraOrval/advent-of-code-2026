const fs = require('fs');
const barcodes = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

const fewestInstructions = (barcode) => {
  for (let length = 1; ; length++) {
    const instructions = [];
    const fits = [...barcode].every((color, i) => {
      if (color === '?') return true;
      instructions[i % length] ??= color;
      return instructions[i % length] === color;
    });
    if (fits) return length;
  }
};

const part1 = () => barcodes.reduce((total, barcode) => total + fewestInstructions(barcode), 0);

const part2 = () => fewestInstructions(barcodes.join(''));

console.log(`${part1()} ${part2()}`);
