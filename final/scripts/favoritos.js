import { buscarDadosCartoes } from "./dados.js";
import {
    CHAVE_FAVORITOS,
    configurarAcoesCartoes,
    configurarDialogoCartoes,
    criarCartoes,
    obterFavoritos,
    salvarFavoritos
} from "./componentes.js";

const favoritosGrid = document.querySelector("#favoritos-grid");
const favoritosContagem = document.querySelector("#favoritos-contagem");
const favoritosVazio = document.querySelector("#favoritos-vazio");
const botaoLimparFavoritos = document.querySelector("#limpar-favoritos");

let ferramentas = [];

function exibirFavoritos() {
    const idsFavoritos = new Set(obterFavoritos());
    const ferramentasFavoritas = ferramentas.filter((ferramenta) =>
        idsFavoritos.has(ferramenta.id)
    );
    const quantidade = ferramentasFavoritas.length;

    criarCartoes(favoritosGrid, ferramentasFavoritas);

    if (favoritosContagem) {
        favoritosContagem.textContent = quantidade === 1
            ? "1 ferramenta salva"
            : `${quantidade} ferramentas salvas`;
    }

    if (favoritosVazio) {
        favoritosVazio.hidden = quantidade > 0;
    }

    if (botaoLimparFavoritos) {
        botaoLimparFavoritos.disabled = quantidade === 0;
    }
}

async function iniciarFavoritos() {
    if (!favoritosGrid) return;

    ferramentas = await buscarDadosCartoes();

    configurarAcoesCartoes(favoritosGrid);
    configurarDialogoCartoes(favoritosGrid, ferramentas);
    exibirFavoritos();

    favoritosGrid.addEventListener("favoritos:alterados", exibirFavoritos);
}

botaoLimparFavoritos?.addEventListener("click", () => {
    salvarFavoritos([]);
    exibirFavoritos();
});

window.addEventListener("storage", (evento) => {
    if (evento.key === CHAVE_FAVORITOS) {
        exibirFavoritos();
    }
});

iniciarFavoritos();
