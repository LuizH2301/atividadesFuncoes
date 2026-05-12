/* Questão 3 - Sequência de Fibonacci
Crie uma função que receba um número inteiro `n` e retorne um array contendo os
primeiros `n` elementos da sequência de Fibonacci.
Nesta sequência, os dois primeiros números são 0 e 1, e a partir do terceiro termo,
cada número é a soma dos dois imediatamente anteriores.
Exemplo: fibonacci(6) → [0, 1, 1, 2, 3, 5] */


function fibonacci(n) {
    if (n < 0) {
        return "Número deve ser inteiro positivo.";
    }
    const sequencia = [];
    for (let i = 0; i < n; i++) {
        if (i === 0) {
            sequencia.push(0);
        } else if (i === 1) {
            sequencia.push(1);
        } else {
            sequencia.push(sequencia[i - 1] + sequencia[i - 2]);
        }
    }
    return sequencia;
}

// Testando a função

console.log(fibonacci(6)); // Deve retornar [0, 1, 1, 2, 3, 5]
console.log(fibonacci(0)); // Deve retornar []
console.log(fibonacci(-2)); // Deve retornar mensagem de erro

