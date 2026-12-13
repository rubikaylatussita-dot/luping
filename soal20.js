const prompt = require('prompt-sync')({sigint:true});

const n = Number(prompt(""), 10);

let kep = "*\t";
let h = 1;
do {
  kep += h + (h < n ? "\t" : "");
  h++;
} while (h <= n);
console.log(kep);

let a = 1;
do {
  let b = a + "\t";
  let c = 1;
  do {
    b += a * c + (c < n ? "\t" : "");
    c++;
  } while (c <= n);
  console.log(b);
  a++;
} while (a <= n);