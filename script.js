let escolha;

do {
    escolha = prompt(
        "Escolha uma opção:\n" +
        "1 - Inserir produto\n" +
        "2 - Listar produtos\n" +
        "3 - Sair"
    );

    switch (escolha) {
        case "1":
            alert("Você selecionou: Inserir produto");
            break;
        case "2":
            alert("Você selecionou: Listar produtos");
            break;
        case "3":
            alert("Sistema encerrado");
            break;
        default:
            alert("Opção inválida! Tente novamente.");
            break;
    }
} while (escolha !== "3");
alert("Sistema finalizado")