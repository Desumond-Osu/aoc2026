const fs = require('node:fs');
let [seed, start, length] = fs.readFileSync(require('path').join(__dirname, 'inputs', `${require('path').basename(__filename, '.js')}.txt`), 'utf8').split(/\r?\n/).map(e => e.split(': ')[1]);

[+start, +start + 100000000000000].forEach(spotStart => {
    console.log(Array.from({ length: +length }, (_, offset) => {
        let spot = spotStart - 1 + offset;
        while (spot >= seed.length) {
            const spotGroup = Math.floor((Math.sqrt(8 * (spot - seed.length) + 1) - 1) / 2);
            const spotGroupStart = seed.length + spotGroup * (spotGroup + 1) / 2;
            const startToSpotLength = spot - spotGroupStart;
            spot = spotGroup + (spotGroup - startToSpotLength); //work backwards
        }
        return seed[spot];
    }).join(''));
});