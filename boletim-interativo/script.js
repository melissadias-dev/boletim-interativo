const inputNome = document.querySelector("#nome");
const inputCurso = document.querySelector("#curso");
const inputNota1 = document.querySelector("#nota1");
const inputNota2 = document.querySelector("#nota2");
const inputNota3 = document.querySelector("#nota3");
const botaoCalcular = document.querySelector("#calcular");
const botaoLimpar = document.querySelector("#limpar");
const resultado = document.querySelector("#resultado");

function calcularMedia() {
    const nome = inputNome.value;
    const curso = inputCurso.value;

        if (!inputNome.value || !inputCurso.value || !inputNota1.value || !inputNota2.value || !inputNota3.value) {
        resultado.textContent = "Preencha todos os campos.";
        resultado.style.color = "#dc2626";
        return;
    }

    const nota1 = Number(inputNota1.value);
    const nota2 = Number(inputNota2.value);
    const nota3 = Number(inputNota3.value);
    let conceito
    let mensagemMotivacional;

    const media = (nota1 + nota2 + nota3) / 3;

    if (media >= 8) {
        conceito = "A";
    } else if (media >= 6) {
        conceito = "B";
    } else if (media >= 4) {
        conceito = "C";
    } else {
        conceito = "D";
    }

    if (media >= 6) {
    mensagemMotivacional = "Parabéns! Seu esforço valeu a pena. Continue assim! 🚀";
    } else if (media >= 4) {
        mensagemMotivacional = "Você está no caminho certo! Continue se esforçando 💪";
    } else {
        mensagemMotivacional = "Não desista! Cada erro é uma oportunidade de aprender 📚";
    }

    if (nome === "" || curso === "") {
        resultado.textContent = "Preencha o nome e o curso antes de calcular.";
        resultado.style.color = "#dc2626";
    } else if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
        resultado.textContent = "Digite notas válidas entre 0 e 10.";
        resultado.style.color = "#dc2626";
    } else if (media >= 6) {
        resultado.textContent = `Olá, ${nome}. No curso de ${curso}, sua média foi ${media.toFixed(1)}, Conceito: ${conceito}. Situação: Aprovado. Parabéns! ${mensagemMotivacional}`
        resultado.style.color = "#16a34a";
        document.body.style.backgroundColor = "#16a34a";
        document.body.classList.add("aprovado")
    
    } else if (media >= 4) {
        resultado.textContent = `Olá, ${nome}. No curso de ${curso}, sua média foi de ${media.toFixed(1)}, Conceito: ${conceito}. Situação: Recuperação. ${mensagemMotivacional}`
        resultado.style.color = "#f3a805";
        document.body.style.backgroundColor = "#f3a805";
        document.body.classList.add("recuperacao")
        
    } else {
        resultado.textContent = `Olá, ${nome}. No curso de ${curso}, sua média foi de ${media.toFixed(1)}, Conceito: ${conceito}. Situação: Reprovado. ${mensagemMotivacional}`
        resultado.style.color = "#dc2626";
        document.body.style.backgroundColor = "#dc2626";
        document.body.classList.add("reprovado")
    }
}

botaoCalcular.addEventListener ( "click", calcularMedia);


function limparFormulario() {
    inputNome.value = "";
    inputCurso.value = "";
    inputNota1.value = "";
    inputNota2.value = "";
    inputNota3.value = "";
    resultado.textContent = "";
    document.body.style.background = "linear-gradient(135deg, #dbeafe, #f8fafc)"
    document.body.classList.remove("aprovado", "reprovado", "recuperacao")

}

botaoLimpar.addEventListener("click", limparFormulario);