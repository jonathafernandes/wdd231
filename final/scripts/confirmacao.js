const camposConfirmacao = {
    nome: document.querySelector("#confirmacao-nome"),
    email: document.querySelector("#confirmacao-email"),
    ferramenta: document.querySelector("#confirmacao-ferramenta"),
    url: document.querySelector("#confirmacao-url"),
    categoria: document.querySelector("#confirmacao-categoria"),
    motivo: document.querySelector("#confirmacao-motivo"),
    timestamp: document.querySelector("#confirmacao-timestamp")
};

function obterValor(parametros, nome) {
    const valor = parametros.get(nome)?.trim();
    return valor || "Não informado";
}

function formatarTimestamp(valor) {
    if (!valor) return "Não informado";

    const data = new Date(valor);
    if (Number.isNaN(data.getTime())) return "Não informado";

    return new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "long",
        timeStyle: "short"
    }).format(data);
}

function preencherConfirmacao() {
    const parametros = new URLSearchParams(window.location.search);
    const valores = {
        nome: obterValor(parametros, "nome"),
        email: obterValor(parametros, "email"),
        ferramenta: obterValor(parametros, "ferramenta"),
        url: obterValor(parametros, "url"),
        categoria: obterValor(parametros, "categoria"),
        motivo: obterValor(parametros, "motivo"),
        timestamp: formatarTimestamp(parametros.get("timestamp"))
    };

    Object.entries(camposConfirmacao).forEach(([nome, elemento]) => {
        if (elemento) elemento.textContent = valores[nome];
    });
}

preencherConfirmacao();
