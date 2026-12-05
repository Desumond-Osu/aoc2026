const fs = require('node:fs');
const buttons = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').replace(/[\[\]]/g, "").split(' ').map(button => {
    if (/^\d+$/.test(button)) return result => result * 10 + Number(button);
    if (button[0] == '*') return result => result * Number(button.slice(1));
    if (button[0] == '/') return result => Math.floor(result / Number(button.slice(1)));
    if (button[1] == '-') return result => Number(result.toString().replaceAll(...button.split('->')));
    if (button == 'oct') return result => Number(result.toString(8));
    if (button == 'bksp') return result => Number(result.toString().slice(0, -1));
});

const sum = set => [...set].reduce((acc, val) => acc + val, 0);

const memory = new Set([0]);
let set = new Set([0]); //results after each press

for (let press = 1; set.size; press++) {
    set = new Set([...set].flatMap(result => buttons.map(button => button(result))).filter(temp => temp < 10000)); //press all buttons and filter out less than 4 digits
    if (press == 3) console.log(sum(set));
    if (press >= 3) set = new Set([...set].filter(result => !memory.has(result)));   //remove memory (already pressed) from set
    set.forEach(result => memory.add(result));
}

console.log(sum(memory));