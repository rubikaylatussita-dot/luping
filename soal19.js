const prompt = require('prompt-sync')({sigint:true});

const A = Number(prompt(""), 10);

let i = 1;
let a = 0;

while (i <= A) {
  const N = parseFloat(prompt(`nilai ke-${i}: `));
  a += N;
  i++;
}

const R = A > 0 ? a / A : 0;
console.log("Jumlah nilai:", a);
console.log("Rata-rata:", R);