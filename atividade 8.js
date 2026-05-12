/* Questão 8 - Sistema Integrado de Exercícios
Agora que você já construiu diversas funções lógicas, vamos uni-las em um único
programa.
Crie uma função chamada `menuPrincipal`. Dentro dela, utilize um laço `do...while` e
uma estrutura condicional (`switch/case` ou `if/else`) para exibir um menu interativo
e processar a escolha do usuário.
O programa deverá apresentar as opções de todos os exercícios realizados.
1 - Verificar Número Primo
2 - Calcular Fatorial
3 - Exibir N-ésimo termo de Fibonacci
4 - Somar Dígitos de um Número
...
0 - Sair do Sistema */


function menuPrincipal() {
    let opcao;
    do {
        opcao = prompt(`Escolha uma opção:
1 - Verificar Número Primo
2 - Calcular Fatorial
3 - Exibir N-ésimo termo de Fibonacci
4 - Somar Dígitos de um Número
0 - Sair do Sistema`);
        switch (opcao) {
            case '1':
                // Chamar função para verificar número primo
                break;
            case '2':
                // Chamar função para calcular fatorial
                break;
            case '3':
                // Chamar função para exibir n-ésimo termo de Fibonacci
                break;
            case '4':
                // Chamar função para somar dígitos de um número
                break;
            case '0':
                console.log("Saindo do sistema...");
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
    while (opcao !== '0');
}

// Iniciar o menu principal
menuPrincipal();


