const prompt = require('prompt-sync')({sigint:true});

const A = ["a", "b", "c", "d", "e"]
let a = 0
do {
    console.log(Array(5).fill(A[a]).join(" "))
    a++
} while(a < A.length)