/* Questão 6 - Sequência de Collatz (O Problema 3x + 1)
Crie uma função que receba um número inteiro positivo.
Se for par, divida por 2.
Se for ímpar, multiplique por 3 e some 1.
Repita esse processo até que o número se torne 1 e retorne a quantidade de etapas
que foram necessárias.
Utilizar laço `while`.
Exemplo: collatz(6) retorna 8 (Os passos são: 6, 3, 10, 5, 16, 8, 4, 2, 1). */


function collatz(n) {
    if (n < 1) {
        return "Número deve ser inteiro positivo.";
    }
    let etapas = 0;
    while (n !== 1) {
        if (n % 2 === 0) {
            n = n / 2;
        } else {
            n = 3 * n + 1;
        }
        etapas++;
    }
    return etapas;
}

// Testando a função

console.log(collatz(6)); // Deve retornar 8
console.log(collatz(1)); // Deve retornar 0
console.log(collatz(-3)); // Deve retornar mensagem de erro

