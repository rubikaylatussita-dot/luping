const prompt = require('prompt-sync')({sigint:true});

let a = "", b = 0, genap = 2;
for (let i = 1; i <= 5; i++) {
    b += genap;
    a += (i < 5) ? `${genap} + ` : `${genap} = ${b}`;
    genap += 2;
}
console.log(a);
