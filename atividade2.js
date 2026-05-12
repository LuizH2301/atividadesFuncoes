/* Questão 2 - Identificar Número Primo
Crie uma função que receba um número inteiro e verifique se ele é um número
primo.
Um número primo é aquele que é divisível apenas por 1 e por ele mesmo (e deve ser
maior que 1).
Exemplo:
- ePrimo(7) → true
- ePrimo(10) → false */


function ePrimo(n) {
    if (n <= 1) {
        return false; // Números menores ou iguais a 1 não são primos
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false; // Se n for divisível por algum número entre 2 e sqrt(n), não é primo
        }
    }
    return true; // Se não for divisível por nenhum número, é primo
}

// Testando a função

console.log(ePrimo(7)); // Deve retornar true
console.log(ePrimo(10)); // Deve retornar false