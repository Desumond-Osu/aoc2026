const fs = require('node:fs');
const file = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split('');

const walk = arr => arr.reduce((acc, v) => acc + ('roygbv'.indexOf(v) - acc % 6 + 5) % 6 + 1, 0);

console.log(walk(file));
console.log(walk(file.toSorted((a, b) => 'rvbgyo'.indexOf(a) - 'rvbgyo'.indexOf(b)))); //054321