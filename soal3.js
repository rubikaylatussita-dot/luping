const prompt = require('prompt-sync')({sigint:true});

let k = 0;
do {
    let huruf = String.fromCharCode(65 + k);
    console.log(`${huruf}. Cerdas`);
    k++;
} while (k < 4);