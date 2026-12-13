const prompt = require('prompt-sync')({sigint:true});

let a = "", b = 0, ganjil = 1, j = 1;
while (j <= 3) {
    b += ganjil;
    a += (j < 3) ? `${ganjil} + ` : `${ganjil} = ${b}`;
    ganjil += 2;
    j++;
}
console.log(a);