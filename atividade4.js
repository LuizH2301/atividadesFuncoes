/* Questão 4 - O `N`-ésimo Termo de Fibonacci
Crie uma função que receba um número inteiro positivo `n` e retorne o valor
correspondente à `n`-ésima posição na sequência de Fibonacci.
Exemplo 1: fibonacci(3) deve retornar 2. (A sequência até a posição 3 é: 1, 1, 2)
Exemplo 2: fibonacci(6) deve retornar 8. (A sequência até a posição 6 é: 1, 1, 2, 3, 5,
8) */

function fibonacci(n) {
    if (n < 0) {
        return "Número deve ser inteiro positivo.";
    }
    if (n === 0) {
        return 0;
    }
    if (n === 1) {
        return 1;
    }
    let a = 0, b = 1, temp;
    for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// Testando a função

console.log(fibonacci(3)); // Deve retornar 2
console.log(fibonacci(6)); // Deve retornar 8
console.log(fibonacci(0)); // Deve retornar 0
console.log(fibonacci(-2)); // Deve retornar mensagem de erro
