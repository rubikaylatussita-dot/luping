const prompt = require('prompt-sync')({sigint:true});

let a = 5 
while(a >= 1){
    console.log("*".repeat(a))
    a--
}