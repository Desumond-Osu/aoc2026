const fs = require('node:fs');
const file = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/).map(e => e.split(''));

const solve = (row, i) => {
    const start = row.slice(0, i);
    return row.every((mid, j) => {
        if (start[j % i] == '?') start[j % i] = mid;
        return (mid == '?' || mid == start[j % i]);
    });
};

const found = row => {
    for (let i = 1; i <= row.length; i++) {
        if (solve(row, i)) return i;
    }
};

console.log(file.reduce((acc, row) => acc + found(row), 0));
console.log(found(file.flat()));