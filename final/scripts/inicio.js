import { buscarDadosCartoes } from "./dados.js";
import { criarCartoes, configurarAcoesCartoes } from "./componentes.js";

const containerDestaques = document.querySelector("#ferramentas-destaque");
const statusDestaques = document.querySelector("#status-destaques");
const categorias = document.querySelector("#categorias");
const formularioSugestao = document.querySelector("#form-sugestao");
const campoTimestamp = document.querySelector("#timestamp");

function exibirDestaques(ferramentas) {
    const destaques = ferramentas
        .filter((ferramenta) => ferramenta.destaque)
        .slice(0, 6);

    criarCartoes(containerDestaques, destaques);

    if (statusDestaques) {
        statusDestaques.textContent = destaques.length
            ? `${destaques.length} ferramentas em destaque.`
            : "Não foi possível carregar as ferramentas em destaque.";
    }
}

function preencherCategorias(ferramentas) {
    if (!categorias) return;

    const nomesCategorias = [...new Set(
        ferramentas
            .map((ferramenta) => ferramenta.categoria)
            .filter(Boolean)
    )];

    categorias.replaceChildren();

    nomesCategorias.forEach((nomeCategoria) => {
        const categoria = document.createElement("span");

        categoria.textContent = nomeCategoria;
        categorias.append(categoria);
    });
}

async function carregarInicio() {
    const ferramentas = await buscarDadosCartoes();

    exibirDestaques(ferramentas);
    preencherCategorias(ferramentas);
}

configurarAcoesCartoes(containerDestaques);
carregarInicio();

if (formularioSugestao && campoTimestamp) {
    formularioSugestao.addEventListener("submit", () => {
        campoTimestamp.value = new Date().toISOString();
    });
}
