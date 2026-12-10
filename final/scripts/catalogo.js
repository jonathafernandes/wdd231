import {
    configurarAcoesCartoes,
    configurarDialogoCartoes,
    criarCartoes
} from "./componentes.js";
import { buscarDadosCartoes } from "./dados.js";

const catalogoGrid = document.querySelector("#catalogo-grid");
const contagemResultados = document.querySelector("#contagem-resultados");
const statusCatalogo = document.querySelector("#status-catalogo");
const catalogoVazio = document.querySelector("#catalogo-vazio");

function atualizarEstadoCatalogo(ferramentas) {
    const quantidade = ferramentas.length;
    const mensagem = quantidade === 1
        ? "1 ferramenta disponível"
        : `${quantidade} ferramentas disponíveis`;

    if (contagemResultados) {
        contagemResultados.textContent = mensagem;
    }

    if (statusCatalogo) {
        statusCatalogo.textContent = quantidade
            ? `Catálogo carregado com ${mensagem}.`
            : "Não foi possível carregar as ferramentas.";
    }

    if (catalogoVazio) {
        catalogoVazio.hidden = quantidade > 0;
    }
}

async function iniciarCatalogo() {
    if (!catalogoGrid) return;

    const ferramentas = await buscarDadosCartoes();

    criarCartoes(catalogoGrid, ferramentas);
    atualizarEstadoCatalogo(ferramentas);
    configurarAcoesCartoes(catalogoGrid);
    configurarDialogoCartoes(catalogoGrid, ferramentas);
}

iniciarCatalogo();


