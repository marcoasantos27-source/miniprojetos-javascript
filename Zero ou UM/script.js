function jogar() {
    const escolhajogador = Number(document.getElementById("escolha").value);

    if (escolhajogador !== 0 && escolhajogador !== 1) {
        document.getElementById("resultado").textContent =
            "Digite apenas 0 ou 1!";
        return;
    }

    const escolhamaquina = Math.floor(Math.random() * 2);

    if (escolhajogador === escolhamaquina) {
        document.getElementById("resultado").textContent =
            "Máquina = " + escolhamaquina + " | Empate!";
    } else {
        document.getElementById("resultado").textContent =
            "Máquina = " + escolhamaquina + " | Você venceu!";
    }
}
