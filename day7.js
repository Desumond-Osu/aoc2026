const fs = require('node:fs');
const instructions = Object.fromEntries(fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/).map(row => {
    const [id, , ...rest] = row.split(' ');

    if (rest[0] == 'at') return [id, ['at', rest[1].split(',').map(Number)]];
    if (rest[1] == 'from') return [id, ['from', rest[0].split(',').map(Number), rest[2]]];
    return [id, ['between', [rest[1], rest[3]]]];
}));

const coords = {};

console.log((function run(id) {
    if (coords[id]) return coords[id];

    const inst = instructions[id];
    const [x, y] = [inst[1][0], inst[1][1]];

    if (inst[0] == 'between') {
        coords[x] = run(x);
        coords[y] = run(y);

        return [(coords[x][0] + coords[y][0]) / 2, (coords[x][1] + coords[y][1]) / 2]
    }

    if (inst[0] == 'at') {
        coords[id] = [x, y];
        return [x, y];
    }

    if (inst[0] == 'from') {
        if (!coords[inst[2]]) {
            coords[inst[2]] = run(inst[2]);
        }
        const from = coords[inst[2]];
        coords[id] = [from[0] + x, from[1] + y];
        return coords[id];
    }
})('SHOVEL').join(','));