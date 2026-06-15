function temaClaro() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "royalblue";
}

function temaEscuro() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
}

function resposta(opcao) {

    let resultado = document.getElementById("resultado");

    if (opcao === "certo") {
        resultado.innerHTML = "✅ Parabéns! Você acertou.";
    } else {
        resultado.innerHTML = "❌ Resposta errada. Tente novamente.";
    }

}