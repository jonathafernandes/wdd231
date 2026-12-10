const botaoMenu = document.querySelector("#menu");
const navegacao = document.querySelector("#navegacao-principal");

function atualizarEstadoMenu(aberto) {
    navegacao.classList.toggle("open", aberto);
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

if (botaoMenu && navegacao) {
    botaoMenu.addEventListener("click", () => {
        const estaAberto = botaoMenu.getAttribute("aria-expanded") === "true";
        atualizarEstadoMenu(!estaAberto);
    });

    navegacao.addEventListener("click", (evento) => {
        if (evento.target instanceof Element && evento.target.closest("a")) {
            atualizarEstadoMenu(false);
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            atualizarEstadoMenu(false);
            botaoMenu.focus();
        }
    });

    const telaDesktop = window.matchMedia("(min-width: 48rem)");
    telaDesktop.addEventListener("change", (evento) => {
        if (evento.matches) {
            atualizarEstadoMenu(false);
        }
    });
}

const anoAtual = new Date().getFullYear();

document.querySelectorAll("[data-current-year]").forEach((elemento) => {
    elemento.dateTime = String(anoAtual);
    elemento.textContent = String(anoAtual);
});

const ultimaModificacao = new Date(document.lastModified);

if (!Number.isNaN(ultimaModificacao.getTime())) {
    const ano = ultimaModificacao.getFullYear();
    const mes = String(ultimaModificacao.getMonth() + 1).padStart(2, "0");
    const dia = String(ultimaModificacao.getDate()).padStart(2, "0");
    const dataFormatada = new Intl.DateTimeFormat("pt-BR").format(ultimaModificacao);

    document.querySelectorAll("[data-last-modified]").forEach((elemento) => {
        elemento.dateTime = `${ano}-${mes}-${dia}`;
        elemento.textContent = dataFormatada;
    });
}
