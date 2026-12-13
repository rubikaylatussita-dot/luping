const prompt = require('prompt-sync')({sigint:true});

const A = [1, 2, 3, 4, 7, 4, 3, 2, 1]
let a = 0;
while(a < A.length){
    console.log("*".repeat(A[a]))
    a++
}