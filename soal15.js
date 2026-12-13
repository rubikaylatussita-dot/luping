const prompt = require('prompt-sync')({sigint:true});

let a = 1
do{
    let b = " ".repeat(5 - a)
    let c = "*".repeat(a)
    console.log(b+c)
    a++
} while(a <= 5)