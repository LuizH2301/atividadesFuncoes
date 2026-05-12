/* Questão 1 - Cálculo de Fatorial
Crie uma função que recebe um número inteiro positivo e retorne o seu fatorial.
O fatorial de um número `n` (representado por `n!`) é a multiplicação de todos os
inteiros positivos menores ou iguais a ele.
Lembrando que fatorial de 0 é igual a 1.
Exemplo: fatorial(5) deve retornar 120 (5*4*3*2*1). */

function fatorial(n) {
    if (n < 0) {
        return "Número deve ser inteiro positivo.";
    }
    if (n === 0) {
        return 1;
    }
    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// Testando a função
console.log(fatorial(5)); // Deve retornar 120
console.log(fatorial(0)); // Deve retornar 1
console.log(fatorial(-3)); // Deve retornar mensagem de erro
