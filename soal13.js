const prompt = require('prompt-sync')({sigint:true});

for(let a = 1; a <= 5; a++){
    console.log("*".repeat(a))
} 
let b = 4;
while(b >= 1){
    console.log("*".repeat(b))
    b--
}