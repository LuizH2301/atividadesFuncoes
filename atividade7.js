/* Questão 7 - Simulador de Dados (A busca pelo 6)
Crie uma função que simule a rolagem de um dado de 6 faces.A função deve rolar o
dado pelo menos uma vez e continuar rolando até que o número 6 seja sorteado. Ao
final, a função deve retornar quantas tentativas foram necessárias para tirar o 6.
Utilizar laço `do while`.
Math.random() para gerar o número aleatório.
Exemplo de Retorno: Foram necessárias 4 tentativas para tirar o número 6. */


function simularDado() {
    let tentativas = 0;
    let resultado;
    do {
        resultado = Math.floor(Math.random() * 6) + 1; // Gera um número entre 1 e 6
        tentativas++;
    } while (resultado !== 6);
    return `Foram necessárias ${tentativas} tentativas para tirar o número 6.`;
}

// Testando a função

console.log(simularDado()); // Deve retornar o número de tentativas para tirar o 6
