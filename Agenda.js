let agenda = [{ nome: "Matheus", telefone: "8199683011", email: "claudioroberto@gmail.com" }];
let opcao = 0;

do {
    opcao = Number(prompt(
        "=== Menu de Contatos===\n" +
        "1 - Cadastro de Informação\n" +
        "2 - Lista de Contatos\n" +
        "3 - Atualizar agenda\n" +
        "4 - Remover Contato\n" +
        "5 - Pesquisar Contato" +
        "0 - Sair\n" +
        "Escolha uma opção: "
    ))

    // switch (opcao)


} while (opcao !== 0);
