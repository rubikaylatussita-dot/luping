const prompt = require('prompt-sync')({sigint:true});

let a = 1
do {
    let v = a <= 5 ? a : 10 - a
    let w = " ".repeat(5 - v)
    console.log(w + "*".repeat(v))
    a++
} while(a <= 9)