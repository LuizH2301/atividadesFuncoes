/* Questão 5 - Tabuada
Crie uma função que receba um número inteiro e imprima no console a tabuada
desse número de 1 a 10.
Utilizar laço `for`.
Exemplo: tabuada(5) deve imprimir 5 x 1 = 5, 5 x 2 = 10, etc. */


function tabuada(n) {
    if (n < 0) {
        console.log("Número deve ser inteiro positivo.");
        return;
    }
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
}

// Testando a função

tabuada(5); // Deve imprimir a tabuada do 5
tabuada(-3); // Deve imprimir mensagem de erro
