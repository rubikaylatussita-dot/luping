const prompt = require('prompt-sync')({sigint:true});

for(let a = 0; a < 5; a++){
    let baris = ""
    for(let b = 1; b <= 5; b++){
        baris += b + (b < 5 ? " " : "")
    }
    console.log(baris)
}    
