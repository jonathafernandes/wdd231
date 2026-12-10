export async function buscarDadosCartoes() {
    try {
        const resultado = await fetch("dados/ferramentas.json");

        if (!resultado.ok) {
            throw new Error(`Erro ao buscar dados: ${resultado.status}`);
        }

        return await resultado.json();
    } catch (erro) {
        console.error("Não foi possível carregar os dados dos cartões.", erro);
        return [];
    }
}
