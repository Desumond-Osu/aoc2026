const fs = require('node:fs');
const file = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/);

const map = new Map;
file.forEach(id => map.set(id, (map.get(id) ?? 0) + 1));

[-1, 1].forEach(id => console.log([...map].sort((a, b) => id * (a[1] - b[1])).slice(0, 3).reduce((acc, [num]) => acc * num, 1)));