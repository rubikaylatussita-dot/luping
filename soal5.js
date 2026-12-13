const prompt = require('prompt-sync')({sigint:true});

let a = ""
let b = 0
for (let i = 1; i <= 5; i++) {
    b += i
    a += (i < 5) ? `${i} + ` : `${i} = ${b}`
}
console.log(a)