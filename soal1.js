const prompt = require('prompt-sync')({sigint:true});

let a = "";
let k = 1;
do {
    a += "Cerdas ";
    k++;
} while (k <= 5);
console.log(a)