const formulario = document.getElementById("form-idade");
const campoNome = document.getElementById("nome-cao");
const campoIdade = document.getElementById("idade-cao");
const campoPorte = document.getElementById("porte-cao");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

function criarErro(texto, campo) {
    const erro = new Error(texto);
    erro.campo = campo;
    return erro;
}

function limparTela() {
    mensagem.textContent = "";
    resultado.textContent = "";
    campoNome.removeAttribute("aria-invalid");
    campoIdade.removeAttribute("aria-invalid");
    campoPorte.removeAttribute("aria-invalid");
}

function validarNome() {
    const nome = campoNome.value.trim(); 

    if (nome === "") {
        throw criarErro("Digite o nome do cachorro.", campoNome);
    }
    if (nome.length < 2) {
        throw criarErro("O nome precisa ter pelo menos 2 letras.", campoNome);
    }
    return nome;
}

function validarIdade() {
    if (campoIdade.validity.badInput) {
        throw criarErro("A idade precisa ser um número, por exemplo 3 ou 1.5.", campoIdade);
    }

    const texto = campoIdade.value.trim();
    if (texto === "") {
        throw criarErro("Digite a idade do cachorro em anos.", campoIdade);
    }

    const idade = Number(texto.replace(",", "."));

    if (Number.isNaN(idade)) {
        throw criarErro("A idade precisa ser um número, por exemplo 3 ou 1.5.", campoIdade);
    }
    if (idade <= 0) {
        throw criarErro("A idade precisa ser maior que zero.", campoIdade);
    }
    if (idade > 30) {
        throw criarErro("Digite uma idade de até 30 anos. Nenhum cachorro vive mais que isso!", campoIdade);
    }
    return idade;
}

function validarPorte() {
    const porte = campoPorte.value;

    if (porte === "") {
        throw criarErro("Escolha o porte do cachorro.", campoPorte);
    }
    return porte;
}

function calcularIdadeHumana(idade, porte) {
    let anosPorAno;
    if (porte === "pequeno") {
        anosPorAno = 4;
    } else if (porte === "medio") {
        anosPorAno = 5;
    } else {
        anosPorAno = 6;
    }

    if (idade <= 1) {
        return idade * 15;
    }
    if (idade <= 2) {
        return 15 + (idade - 1) * 9;
    }
    return 24 + (idade - 2) * anosPorAno;
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); 
    limparTela();

    try {
        const nome = validarNome();
        const idade = validarIdade();
        const porte = validarPorte();

        const idadeHumana = Math.round(calcularIdadeHumana(idade, porte));
        const idadeTexto = idade.toLocaleString("pt-BR"); 

        resultado.textContent = nome + " tem " + idadeTexto + " ano(s) de cachorro, o que equivale a cerca de " + idadeHumana + " anos humanos! ";
    } catch (erro) {
        mensagem.textContent = erro.message;

        if (erro.campo) {

            erro.campo.setAttribute("aria-invalid", "true");
            erro.campo.focus();
        } else {
            mensagem.textContent = "Ocorreu um erro inesperado. Tente novamente.";
            console.error(erro);
        }
    }
});
