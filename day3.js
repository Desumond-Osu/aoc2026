const fs = require('node:fs');
const points = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split('\n').flatMap((r, x) => r.split('').flatMap((c, y) => c == '#' ? [[x, y]] : []));
const nodeSet = new Set(points.map(([x, y]) => `${x},${y}`));

let p1 = 0, p2 = 0;

for (const [x1, y1] of points) for (const [x2, y2] of points) {
    const [dx, dy] = [x2 - x1, y2 - y1]; //vector
    if (dx <= 0 || dy < 0) continue; //direction check
    if (nodeSet.has(`${x1 - dy},${y1 + dx}`) && nodeSet.has(`${x2 - dy},${y2 + dx}`)) {
        if (dy == 0) p1++; //if flat
        p2++;
    }
}

console.log(p1);
console.log(p2);