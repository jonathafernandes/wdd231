import { lugares } from "../dados/lugares.mjs";

const listaLugares = document.querySelector("#lista-lugares");
const statusLugares = document.querySelector("#status-lugares");
const mensagemVisita = document.querySelector("#mensagem-visita");

function exibeCartoes() {
    lugares.forEach((lugar) => {
        const item = document.createElement("article");
        item.classList.add("place-card");

        const titulo = document.createElement("h2");
        titulo.textContent = lugar.nome;

        const figura = document.createElement("figure");
        const imagem = document.createElement("img");
        imagem.src = lugar.imagem;
        imagem.alt = lugar.alt;
        imagem.width = 300;
        imagem.height = 200;
        imagem.loading = "lazy";
        figura.appendChild(imagem);

        const endereco = document.createElement("address");
        endereco.textContent = lugar.endereco;

        const descricao = document.createElement("p");
        descricao.textContent = lugar.descricao;

        const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = "Saiba mais";

        item.append(titulo, figura, endereco, descricao, botao);
        listaLugares.appendChild(item);
    });

    statusLugares.textContent = `${lugares.length} pontos de interesse carregados.`;
}

function exibeMensagem() {
    const dataAtual = Date.now();
    const ultimaVisita = Number(localStorage.getItem("ultimaVisitaSobre"));

    localStorage.setItem("ultimaVisitaSobre", dataAtual);

    if (!ultimaVisita) {
        mensagemVisita.textContent = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
    } else {
        const diferenca = dataAtual - ultimaVisita;
        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

        if (dias < 1) {
            mensagemVisita.textContent = "Já voltou? Que legal!";
        } else {
            const palavra = dias === 1 ? "dia" : "dias";

            mensagemVisita.textContent =
                `Seu último acesso foi há ${dias} ${palavra}.`;
        }
    }
}

exibeCartoes();
exibeMensagem();


