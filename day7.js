const fs = require('node:fs');

const toCoord = text => text.split(',').map(Number);

const equations = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').trim().split(/\r?\n/).map(line => {
    const [location, , ...rest] = line.split(' ');

    if (rest[0] == 'at') return { terms: { [location]: 1 }, coord: toCoord(rest[1]) }; //1A = x,y
    if (rest[1] == 'from') return { terms: { [location]: 1, [rest[2]]: -1 }, coord: toCoord(rest[0]) }; //1B - 1A = x,y
    return { terms: { [location]: 2, [rest[1]]: -1, [rest[3]]: -1 }, coord: [0, 0] }; //2M - A - B = 0,0
});

//convert equations to table form (a bunch of 0s) to form kinda like a giant matrix
const locations = [...new Set(equations.flatMap(eq => Object.keys(eq.terms)))];
const table = equations.map(eq => [...locations.map(location => eq.terms[location] ?? 0), ...eq.coord]);

//gauss jordan elimination thingy (i kinda copied this)
const isZero = val => Math.abs(val) < 1e-9;
const divideRow = (row, by) => row.forEach((val, k) => row[k] = val / by);
const subtractRow = (row, other, times) => row.forEach((val, k) => row[k] = val - times * other[k]);

let used = 0; //acts as a divider between used and free pile, anything above table[used] is used

locations.forEach((_, c) => {
    let pick = -1;
    for (let i = used; i < table.length; i++) {
        if (isZero(table[i][c])) continue;
        if (pick == -1 || Math.abs(table[i][c]) > Math.abs(table[pick][c])) pick = i;
    }
    if (pick == -1) return;

    [table[used], table[pick]] = [table[pick], table[used]]; //move the used up so the used doesnt sit in middle of free pile
    const mine = table[used];
    divideRow(mine, mine[c]);

    // remove this location from every other row
    for (const row of table) {
        if (row != mine && !isZero(row[c])) subtractRow(row, mine, row[c]);
    }

    used++;
});

//extract coords from matrix
const round = val => Math.round(val * 100) / 100;
const coords = {};
const [X, Y] = [locations.length, locations.length + 1];

for (const row of table) {
    const remaining = locations.filter((_, c) => !isZero(row[c]));
    if (remaining.length == 1) coords[remaining[0]] = [round(row[X]), round(row[Y])];
}

console.log(coords['SHOVEL'].join(','));
console.log(coords['X'].join(','));