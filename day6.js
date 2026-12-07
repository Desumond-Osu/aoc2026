const fs = require('node:fs');

//p1
const graph = {};

fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/).forEach(row => {
    const [start, endArr] = row.split('-');
    endArr.split(',').forEach(end => {
        if (!graph[start]) graph[start] = [];
        if (!graph[end]) graph[end] = [];

        graph[start].push(end);
        graph[end].push(start);
    });
});

const points = Math.sqrt(Object.keys(graph).length);

const squareGrid = []; //i,j > id
const squarePos = {}; //id > i,j
const used = new Set();

const free = link => graph[link].filter(next => !used.has(next));

for (let i = 0; i < points; i++) {
    squareGrid[i] = [];
    for (let j = 0; j < points; j++) {
        let link;
        if (i == 0 && j == 0) {
            link = Object.keys(graph).find(start => graph[start].length === 2);
        } else if (i == 0) {
            link = free(squareGrid[0][j - 1]).find(next => graph[next].length < 4);
        } else {
            link = free(squareGrid[i - 1][j])[0];
        }

        squareGrid[i][j] = link;
        squarePos[link] = [i, j];
        used.add(link);
    }
}

const mid = points - 1;
console.log(squareGrid[mid][mid]);

//p2
const [[x1,y1], [x2,y2], [x3,y3], [x4,y4]] = ['1', '2', '3', '2026'].map(id => squarePos[id]);

const [[xt1,yt1], [xt2,yt2], [xt3,yt3]] = [[47,30], [29,59], [56,35]]; //transformed points

const [[bax,bay], [cax,cay], [dax,day]] = [[x2-x1, y2-y1], [x3-x1, y3-y1], [x4-x1, y4-y1]]; //find vectors from A to (B, C, D)
const [[batx,baty], [catx,caty]] = [[xt2 - xt1, yt2 - yt1], [xt3 - xt1, yt3 - yt1]]; //find matching vectors on the transformed map (A' > B', A' > C')

const det = (bax * cay) - (cax * bay);
const [s,t] = [(dax * cay - day * cax) / det, (bax * day - bay * dax) / det]; //find multiplier of (A > B) and (A > C) it takes to reach D

const [x,y] = [xt1 + (s * batx) + (t * catx), yt1 + (s * baty) + (t * caty)]; //start at A' and apply same multiplier

console.log(`${x},${y}`);