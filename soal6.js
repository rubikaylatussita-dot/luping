const prompt = require('prompt-sync')({sigint:true});

let a = 0;
for (let i = 1; i <= 5; i++) {
    console.log(i);
    a += i;
}
console.log("-- +");
console.log(a);


