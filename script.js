let soma = 0;
let contagem = ""
for (let i = 1; i <= 10; i++) {
        contagem += `${soma} +  ${i} = ${soma+i}   `;
        soma = soma + i;
    }
    alert(contagem);
    