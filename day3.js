const fs = require('node:fs');
const map = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split('\n').map(e => e.split(''));

let p1 = 0;
map.forEach((row, i) => row.forEach((node, j) => {
    if (node == '#') {
        for (let k = j + 1; k < row.length; k++) {
            if (row[k] == '#') {
                let dist = k - j;
                if (i+dist >= map.length) continue;
                if (map[i+dist][j] == '#' && map[i+dist][j+dist] == '#') p1++;
            }
        }
    }
}))

console.log(p1);