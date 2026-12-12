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

    switch (opcao) {
        case 1:
            {
                const nome = prompt("Digite o seu primeiro Nome: ").trim();
                const telefone = Number(prompt("Informe seu telefone de contato: "))
                const email = prompt("Informe seu email: ")

                if (!nome || Number.isNaN(telefone) || !email != String) {
                    alert("Os dados inseridos apresentam informações inválidas.")
                    break;
                }
                nomes.push({ nome, telefone, email });
                alert(`Os dados de ${nome} com o telefone salvo de: ${telefone} pertencente ao email:${email}`)
            break;
            }
        case 2:
            {
                if (nomes.length === 0) {
                    alert("Nenhum dado obtido até o momento");
                    break;
                }
                let lista = "Lista de dos\n";

                for(let i = 0; i < nomes.length; i++) {
                    const status = nome[i] 
                }

                break;
            }
        }


    } while (opcao !== 0)
