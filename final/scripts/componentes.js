export const CHAVE_FAVORITOS = "caixaDevFavoritos";

export function obterFavoritos() {
    try {
        const favoritos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) ?? "[]");
        return Array.isArray(favoritos)
            ? favoritos.filter((id) => typeof id === "string")
            : [];
    } catch (erro) {
        console.error("Não foi possível ler os favoritos.", erro);
        return [];
    }
}

export function salvarFavoritos(favoritos) {
    const idsUnicos = [...new Set(favoritos)];

    try {
        localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(idsUnicos));
    } catch (erro) {
        console.error("Não foi possível salvar os favoritos.", erro);
    }

    return idsUnicos;
}

function atualizarBotaoFavorito(botao, nome, favorito) {
    botao.classList.toggle("is-favorite", favorito);
    botao.setAttribute("aria-pressed", String(favorito));
    botao.setAttribute(
        "aria-label",
        favorito
            ? `Remover ${nome} dos favoritos`
            : `Adicionar ${nome} aos favoritos`
    );
    botao.textContent = favorito ? "Favoritado" : "Favorito";
}

export function sincronizarBotoesFavoritos(container = document) {
    const favoritos = new Set(obterFavoritos());

    container.querySelectorAll("[data-cartao]").forEach((cartao) => {
        const botao = cartao.querySelector('[data-action="favorito"]');
        const nome = cartao.querySelector(".tool-card-name")?.textContent ?? "Ferramenta";

        if (botao) {
            atualizarBotaoFavorito(botao, nome, favoritos.has(cartao.dataset.id));
        }
    });
}

export function criarCartoes(container, dados) {
    if (!container) return;

    if (!dados?.length) {
        container.replaceChildren();
        return;
    }

    const favoritos = new Set(obterFavoritos());

    container.innerHTML = dados.map((item) => {
        const {
            id,
            nome,
            categoria,
            descricao,
            acesso,
            url,
            icone
        } = item;
        const favorito = favoritos.has(id);

        return `
            <article class="tool-card" data-cartao data-id="${id}" data-url="${url}">
                <div class="tool-card-header">
                    <img
                        class="tool-card-icon"
                        src="${icone}"
                        alt="Ícone de ${nome}"
                        loading="lazy"
                        width="64"
                        height="64"
                    >
                    <span class="tag">${acesso}</span>
                </div>
                <h2 class="tool-card-name">${nome}</h2>
                <p class="tool-card-description">${descricao}</p>
                <div class="tool-card-meta">
                    <span class="tag">${categoria}</span>
                </div>
                <div class="tool-card-actions">
                    <button class="button button-secondary" type="button" data-action="detalhes" aria-label="Ver detalhes de ${nome}">
                        Detalhes
                    </button>
                    <button class="button button-secondary favorite-button${favorito ? " is-favorite" : ""}" type="button" data-action="favorito" aria-pressed="${favorito}" aria-label="${favorito ? `Remover ${nome} dos favoritos` : `Adicionar ${nome} aos favoritos`}">
                        ${favorito ? "Favoritado" : "Favorito"}
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

export function configurarAcoesCartoes(container) {
    if (!container) return;

    container.addEventListener("click", (evento) => {
        if (!(evento.target instanceof Element)) return;

        const botao = evento.target.closest('[data-action="detalhes"], [data-action="favorito"]');
        if (!botao || !container.contains(botao)) return;

        const cartao = botao.closest("[data-cartao]");
        if (!cartao) return;

        if (botao.dataset.action === "detalhes") {
            const descricao = cartao?.querySelector(".tool-card-description")?.textContent;
            if (descricao) {
                container.dispatchEvent(new CustomEvent("cartao:detalhes", {
                    bubbles: true,
                    detail: {
                        id: cartao.dataset.id,
                        nome: cartao.querySelector(".tool-card-name")?.textContent,
                        descricao,
                        url: cartao.dataset.url
                    }
                }));
            }
        }

        if (botao.dataset.action === "favorito") {
            const id = cartao.dataset.id;
            const nome = cartao.querySelector(".tool-card-name")?.textContent ?? "Ferramenta";
            const favoritos = obterFavoritos();
            const jaFavorito = favoritos.includes(id);
            const novosFavoritos = jaFavorito
                ? favoritos.filter((favoritoId) => favoritoId !== id)
                : [...favoritos, id];

            salvarFavoritos(novosFavoritos);
            sincronizarBotoesFavoritos(container);

            container.dispatchEvent(new CustomEvent("favoritos:alterados", {
                bubbles: true,
                detail: {
                    id,
                    favorito: !jaFavorito,
                    favoritos: novosFavoritos
                }
            }));
        }
    });

    window.addEventListener("storage", (evento) => {
        if (evento.key === CHAVE_FAVORITOS) {
            sincronizarBotoesFavoritos(container);
        }
    });
}

export function configurarDialogoCartoes(container, ferramentas) {
    const dialogo = document.querySelector("#detalhes-ferramenta");
    const conteudo = document.querySelector("#detalhes-conteudo");
    const botaoFechar = dialogo?.querySelector("[data-fechar-modal]");

    if (!container || !dialogo || !conteudo) return;

    container.addEventListener("cartao:detalhes", (evento) => {
        const ferramenta = ferramentas.find((item) => item.id === evento.detail.id);
        if (!ferramenta) return;

        conteudo.innerHTML = `
            <img
                class="tool-card-icon"
                src="${ferramenta.icone}"
                alt="Ícone de ${ferramenta.nome}"
                width="64"
                height="64"
            >
            <h2 id="modal-titulo">${ferramenta.nome}</h2>
            <div class="tool-card-meta">
                <span class="tag">${ferramenta.categoria}</span>
                <span class="tag">${ferramenta.acesso}</span>
            </div>
            <p>${ferramenta.descricao}</p>
            <a class="button button-primary" href="${ferramenta.url}" target="_blank" rel="noopener noreferrer">
                Acessar site oficial
            </a>
        `;

        dialogo.showModal();
    });

    botaoFechar?.addEventListener("click", () => {
        dialogo.close();
    });

    dialogo.addEventListener("click", (evento) => {
        if (evento.target !== dialogo) return;

        const limites = dialogo.getBoundingClientRect();
        const clicouNoBackdrop = evento.clientX < limites.left
            || evento.clientX > limites.right
            || evento.clientY < limites.top
            || evento.clientY > limites.bottom;

        if (clicouNoBackdrop) {
            dialogo.close();
        }
    });
}
