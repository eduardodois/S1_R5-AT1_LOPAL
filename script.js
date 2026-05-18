let num
let multi
do {
    num = Number(prompt("Insira um numero"))
} while (isNaN(num) || num < 1);
for (let i = 1; i <= 10; i++){
   multi = num*i
    alert(`${num} * ${i} = ${multi}`)
  }