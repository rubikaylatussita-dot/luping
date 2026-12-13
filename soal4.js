const prompt = require('prompt-sync')({sigint:true});

let a = "";
let j = 1;
while (j <= 5) {
    a += j + " ";
    j++;
}
console.log(`${a} = 15`)