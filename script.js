let soma = 0;
let contador = 0;
let numero;
do {
numero = Number(prompt("Digite um número (ou 0 para parar):"));
 if (numero !== 0) {
        soma = soma + numero; // Somando a cada iteração
        contador++;           // Contando a cada iteração
 }
 } while (numero !== 0);
 let media = contador > 0 ? soma / contador : 0;
 alert(
    `Resultados:\n\n 
    • Quantidade de números digitados: ${contador}\n 
    • Soma total: ${soma}\n 
    • Média: ${media}`
);