const fs = require('node:fs');
const instructions = Object.fromEntries(fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/).map(row => {
    const [id, , ...rest] = row.split(' ');

    if (rest[0] == 'at') return [id, ['at', rest[1].split(',').map(Number)]];
    if (rest[1] == 'from') return [id, ['from', rest[0].split(',').map(Number), rest[2]]];
    return [id, ['between', [rest[1], rest[3]]]];
}));

console.log(instructions);

const coords = {};

