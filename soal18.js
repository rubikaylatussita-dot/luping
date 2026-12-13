const prompt = require('prompt-sync')({sigint:true});

const A = Number(prompt(""), 10);

for (let a = 1; a <= 5; a++) {
  let b = "";
  for (let c = 1; c <= A; c++) {
    b += `${c} x ${a} = ${c * a}\t`;
  }
  console.log(b.trimEnd());
}
